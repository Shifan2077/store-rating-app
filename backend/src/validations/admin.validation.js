import { z } from 'zod';
import { addressSchema, emailSchema, nameSchema, passwordSchema } from './auth.validation.js';

const positiveInteger = (defaultValue, max) => z.preprocess(
  (value) => value === undefined || value === '' ? defaultValue : Number(value),
  z.number().int().min(1).max(max),
);

const searchSchema = z.string().trim().max(400).optional().transform((value) => value || undefined);
const orderSchema = z.enum(['asc', 'desc']).default('asc');

export const createUserSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  password: passwordSchema,
  address: addressSchema,
  role: z.enum(['ADMIN', 'USER', 'STORE_OWNER']),
});

export const createStoreSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  address: addressSchema,
  ownerId: z.string().cuid('ownerId must be a valid user ID.'),
});

export const usersQuerySchema = z.object({
  search: searchSchema,
  sort: z.enum(['name', 'email', 'createdAt', 'role']).default('createdAt'),
  order: orderSchema,
  page: positiveInteger(1, 100000),
  limit: positiveInteger(10, 100),
});

export const storesQuerySchema = z.object({
  search: searchSchema,
  sort: z.enum(['name', 'email', 'createdAt', 'rating']).default('createdAt'),
  order: orderSchema,
  page: positiveInteger(1, 100000),
  limit: positiveInteger(10, 100),
});
