import prisma from '../config/prisma.js';

const paginate = (items, totalItems, page, limit) => ({
  items,
  totalItems,
  currentPage: page,
  totalPages: Math.ceil(totalItems / limit),
});

const getRatingData = async (storeIds, userId) => {
  if (storeIds.length === 0) return { averages: new Map(), userRatings: new Map() };

  const [averages, userRatings] = await prisma.$transaction([
    prisma.rating.groupBy({
      by: ['storeId'],
      where: { storeId: { in: storeIds } },
      _avg: { rating: true },
    }),
    prisma.rating.findMany({
      where: { userId, storeId: { in: storeIds } },
      select: { storeId: true, rating: true },
    }),
  ]);

  return {
    averages: new Map(averages.map((item) => [item.storeId, Number(item._avg.rating?.toFixed(2))])),
    userRatings: new Map(userRatings.map((item) => [item.storeId, item.rating])),
  };
};

const formatStores = (stores, ratingData) => stores.map((store) => ({
  id: store.id,
  name: store.name,
  email: store.email,
  address: store.address,
  averageRating: ratingData.averages.get(store.id) ?? null,
  currentUserRating: ratingData.userRatings.get(store.id) ?? null,
}));

export const getStoresForUser = async (userId, { search, sort, order, page, limit }) => {
  const where = search ? {
    OR: [
      { name: { contains: search, mode: 'insensitive' } },
      { address: { contains: search, mode: 'insensitive' } },
    ],
  } : {};
  const totalItems = await prisma.store.count({ where });

  if (sort === 'rating') {
    const stores = await prisma.store.findMany({ where, select: { id: true, name: true, email: true, address: true } });
    const ratingData = await getRatingData(stores.map((store) => store.id), userId);
    const items = formatStores(stores, ratingData).sort((a, b) => {
      const comparison = (a.averageRating ?? -1) - (b.averageRating ?? -1);
      return order === 'asc' ? comparison : -comparison;
    }).slice((page - 1) * limit, page * limit);
    return paginate(items, totalItems, page, limit);
  }

  const stores = await prisma.store.findMany({
    where,
    select: { id: true, name: true, email: true, address: true },
    orderBy: { name: order },
    skip: (page - 1) * limit,
    take: limit,
  });
  const ratingData = await getRatingData(stores.map((store) => store.id), userId);
  return paginate(formatStores(stores, ratingData), totalItems, page, limit);
};
