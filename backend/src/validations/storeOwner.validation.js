import { z } from 'zod';

const pageValue = (defaultValue, max) => z.preprocess(
  (value) => value === undefined || value === '' ? defaultValue : Number(value),
  z.number().int().min(1).max(max),
);

export const ratingsQuerySchema = z.object({
  search: z.string().trim().max(320).optional().transform((value) => value || undefined),
  sort: z.enum(['name', 'email', 'rating', 'createdAt']).default('createdAt'),
  order: z.enum(['asc', 'desc']).default('desc'),
  page: pageValue(1, 100000),
  limit: pageValue(10, 100),
});
