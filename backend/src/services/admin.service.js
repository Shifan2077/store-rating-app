import bcrypt from 'bcrypt';
import prisma from '../config/prisma.js';

const safeUserSelect = {
  id: true,
  name: true,
  email: true,
  address: true,
  role: true,
  createdAt: true,
  updatedAt: true,
};

const serviceError = (message, statusCode) => Object.assign(new Error(message), { statusCode });

const paginate = (items, totalItems, page, limit) => ({
  items,
  totalItems,
  currentPage: page,
  totalPages: Math.ceil(totalItems / limit),
});

const averageRating = (ratings) => {
  if (ratings.length === 0) return null;
  return Number((ratings.reduce((sum, item) => sum + item.rating, 0) / ratings.length).toFixed(2));
};

const storeSelect = {
  id: true,
  name: true,
  email: true,
  address: true,
  ownerId: true,
  createdAt: true,
  updatedAt: true,
  owner: { select: { id: true, name: true, email: true } },
  ratings: { select: { rating: true } },
};

const formatStore = ({ ratings, owner, ...store }) => ({
  ...store,
  averageRating: averageRating(ratings),
  owner: owner ? { id: owner.id, name: owner.name, email: owner.email } : null,
});

export const getDashboard = async () => {
  const [totalUsers, totalStores, totalRatings] = await prisma.$transaction([
    prisma.user.count(),
    prisma.store.count(),
    prisma.rating.count(),
  ]);
  return { totalUsers, totalStores, totalRatings };
};

export const createUser = async ({ name, email, password, address, role }) => {
  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) throw serviceError('An account with this email already exists.', 409);

  return prisma.user.create({
    data: { name, email, password: await bcrypt.hash(password, 12), address, role },
    select: safeUserSelect,
  });
};

export const getUsers = async ({ search, sort, order, page, limit }) => {
  const role = search?.toUpperCase();
  const where = search ? {
    OR: [
      { name: { contains: search, mode: 'insensitive' } },
      { email: { contains: search, mode: 'insensitive' } },
      { address: { contains: search, mode: 'insensitive' } },
      ...(role && ['ADMIN', 'USER', 'STORE_OWNER'].includes(role) ? [{ role }] : []),
    ],
  } : {};
  const [items, totalItems] = await prisma.$transaction([
    prisma.user.findMany({ where, select: safeUserSelect, orderBy: { [sort]: order }, skip: (page - 1) * limit, take: limit }),
    prisma.user.count({ where }),
  ]);
  return paginate(items, totalItems, page, limit);
};

export const getUserById = async (id) => {
  const user = await prisma.user.findUnique({
    where: { id },
    select: {
      ...safeUserSelect,
      store: { select: storeSelect },
    },
  });
  if (!user) throw serviceError('User not found.', 404);

  const { store, ...safeUser } = user;
  if (user.role !== 'STORE_OWNER') return safeUser;
  const formattedStore = store ? formatStore(store) : null;
  return { ...safeUser, averageRating: formattedStore?.averageRating ?? null, store: formattedStore };
};

export const createStore = async ({ name, email, address, ownerId }) => {
  const [owner, existingStore, existingEmail] = await prisma.$transaction([
    prisma.user.findUnique({ where: { id: ownerId }, select: { id: true, role: true } }),
    prisma.store.findUnique({ where: { ownerId }, select: { id: true } }),
    prisma.store.findUnique({ where: { email }, select: { id: true } }),
  ]);
  if (!owner) throw serviceError('Store owner not found.', 404);
  if (owner.role !== 'STORE_OWNER') throw serviceError('The selected user must have the STORE_OWNER role.', 400);
  if (existingStore) throw serviceError('This store owner already owns a store.', 409);
  if (existingEmail) throw serviceError('A store with this email already exists.', 409);

  const store = await prisma.store.create({
    data: { name, email, address, ownerId },
    select: storeSelect,
  });
  return formatStore(store);
};

export const getStores = async ({ search, sort, order, page, limit }) => {
  const where = search ? {
    OR: [
      { name: { contains: search, mode: 'insensitive' } },
      { email: { contains: search, mode: 'insensitive' } },
      { address: { contains: search, mode: 'insensitive' } },
      { owner: { name: { contains: search, mode: 'insensitive' } } },
    ],
  } : {};
  const totalItems = await prisma.store.count({ where });

  if (sort === 'rating') {
    const stores = await prisma.store.findMany({ where, select: storeSelect });
    const items = stores.map(formatStore).sort((a, b) => {
      const comparison = (a.averageRating ?? -1) - (b.averageRating ?? -1);
      return order === 'asc' ? comparison : -comparison;
    }).slice((page - 1) * limit, page * limit);
    return paginate(items, totalItems, page, limit);
  }

  const stores = await prisma.store.findMany({
    where,
    select: storeSelect,
    orderBy: { [sort]: order },
    skip: (page - 1) * limit,
    take: limit,
  });
  return paginate(stores.map(formatStore), totalItems, page, limit);
};
