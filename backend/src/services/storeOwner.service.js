import prisma from '../config/prisma.js';

const serviceError = (message, statusCode) => Object.assign(new Error(message), { statusCode });

const getOwnerStore = async (ownerId) => {
  const store = await prisma.store.findUnique({
    where: { ownerId },
    select: { id: true, name: true, email: true, address: true },
  });
  if (!store) throw serviceError('Store not found.', 404);
  return store;
};

const getStoreRatingSummary = async (storeId) => {
  const summary = await prisma.rating.aggregate({
    where: { storeId },
    _avg: { rating: true },
    _count: { rating: true },
  });
  return {
    averageRating: summary._avg.rating === null ? null : Number(summary._avg.rating.toFixed(2)),
    totalRatings: summary._count.rating,
  };
};

export const getDashboard = async (ownerId) => {
  const store = await getOwnerStore(ownerId);
  const { averageRating, totalRatings } = await getStoreRatingSummary(store.id);
  return {
    storeName: store.name,
    storeEmail: store.email,
    storeAddress: store.address,
    averageRating,
    totalRatings,
  };
};

export const getRatings = async (ownerId, { search, sort, order, page, limit }) => {
  const store = await getOwnerStore(ownerId);
  const where = {
    storeId: store.id,
    ...(search ? {
      OR: [
        { user: { is: { name: { contains: search, mode: 'insensitive' } } } },
        { user: { is: { email: { contains: search, mode: 'insensitive' } } } },
      ],
    } : {}),
  };
  const orderBy = ['name', 'email'].includes(sort)
    ? { user: { [sort]: order } }
    : { [sort]: order };
  const [ratings, totalItems] = await prisma.$transaction([
    prisma.rating.findMany({
      where,
      select: {
        rating: true,
        createdAt: true,
        user: { select: { name: true, email: true } },
      },
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.rating.count({ where }),
  ]);

  return {
    items: ratings.map((item) => ({
      userName: item.user.name,
      userEmail: item.user.email,
      rating: item.rating,
      ratingDate: item.createdAt,
    })),
    totalItems,
    currentPage: page,
    totalPages: Math.ceil(totalItems / limit),
  };
};
