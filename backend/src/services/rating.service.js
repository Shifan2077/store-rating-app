import prisma from '../config/prisma.js';

const serviceError = (message, statusCode) => Object.assign(new Error(message), { statusCode });

const getAverageRating = async (storeId) => {
  const result = await prisma.rating.aggregate({ where: { storeId }, _avg: { rating: true } });
  return Number(result._avg.rating?.toFixed(2)) || null;
};

const assertStoreExists = async (storeId) => {
  const store = await prisma.store.findUnique({ where: { id: storeId }, select: { id: true } });
  if (!store) throw serviceError('Store not found.', 404);
};

export const submitRating = async (userId, { storeId, rating }) => {
  await assertStoreExists(storeId);
  const existingRating = await prisma.rating.findUnique({ where: { userId_storeId: { userId, storeId } } });
  if (existingRating) throw serviceError('You have already rated this store. Use the update endpoint instead.', 409);

  const createdRating = await prisma.rating.create({ data: { userId, storeId, rating } });
  return { storeId, rating: createdRating.rating, averageRating: await getAverageRating(storeId) };
};

export const updateRating = async (userId, storeId, rating) => {
  await assertStoreExists(storeId);
  const existingRating = await prisma.rating.findUnique({ where: { userId_storeId: { userId, storeId } } });
  if (!existingRating) throw serviceError('No rating exists for this store. Submit a rating first.', 404);

  const updatedRating = await prisma.rating.update({
    where: { userId_storeId: { userId, storeId } },
    data: { rating },
  });
  return { storeId, rating: updatedRating.rating, averageRating: await getAverageRating(storeId) };
};
