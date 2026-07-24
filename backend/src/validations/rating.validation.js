import { z } from 'zod';

const ratingValueSchema = z.number({ invalid_type_error: 'Rating must be a number.' })
  .int('Rating must be a whole number.')
  .min(1, 'Rating must be between 1 and 5.')
  .max(5, 'Rating must be between 1 and 5.');

const pageSchema = (defaultValue, max) => z.preprocess(
  (value) => value === undefined || value === '' ? defaultValue : Number(value),
  z.number().int().min(1).max(max),
);

export const storesQuerySchema = z.object({
  search: z.string().trim().max(400).optional().transform((value) => value || undefined),
  sort: z.enum(['name', 'rating']).default('name'),
  order: z.enum(['asc', 'desc']).default('asc'),
  page: pageSchema(1, 100000),
  limit: pageSchema(10, 100),
});

export const createRatingSchema = z.object({
  storeId: z.string().cuid('storeId must be a valid store ID.'),
  rating: ratingValueSchema,
});

export const updateRatingSchema = z.object({
  rating: ratingValueSchema,
});

export const storeIdParamSchema = z.object({
  storeId: z.string().cuid('storeId must be a valid store ID.'),
});
