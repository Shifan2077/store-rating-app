import { z } from 'zod';

export const passwordSchema = z.string()
  .min(8, 'Password must be at least 8 characters long.')
  .max(16, 'Password must not exceed 16 characters.')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter.')
  .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character.');

export const nameSchema = z.string().trim().min(5, 'Name must be at least 5 characters long.').max(60, 'Name must not exceed 60 characters.');
export const emailSchema = z.string().trim().email('Please provide a valid email address.').transform((email) => email.toLowerCase());
export const addressSchema = z.string().trim().max(400, 'Address must not exceed 400 characters.');

export const registerSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  password: passwordSchema,
  address: addressSchema,
});

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Password is required.'),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required.'),
  newPassword: passwordSchema,
});

export const validate = (schema, data) => schema.parse(data);
