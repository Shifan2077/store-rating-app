import bcrypt from 'bcrypt';
import prisma from '../config/prisma.js';
import { signToken } from '../utils/jwt.js';

const userSelect = { id: true, name: true, email: true, address: true, role: true, createdAt: true, updatedAt: true };

const serviceError = (message, statusCode) => Object.assign(new Error(message), { statusCode });

export const registerUser = async ({ name, email, password, address }) => {
  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) throw serviceError('An account with this email already exists.', 409);

  const hashedPassword = await bcrypt.hash(password, 12);
  const user = await prisma.user.create({
    data: { name, email, password: hashedPassword, address, role: 'USER' },
    select: userSelect,
  });

  return { user, token: signToken(user) };
};

export const loginUser = async ({ email, password }) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw serviceError('Invalid email or password.', 401);
  }

  const { password: _password, ...safeUser } = user;
  return { user: safeUser, token: signToken(user) };
};

export const changeUserPassword = async (userId, { currentPassword, newPassword }) => {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw serviceError('User account no longer exists.', 404);
  if (!(await bcrypt.compare(currentPassword, user.password))) {
    throw serviceError('Current password is incorrect.', 401);
  }

  const password = await bcrypt.hash(newPassword, 12);
  await prisma.user.update({ where: { id: userId }, data: { password } });
};
