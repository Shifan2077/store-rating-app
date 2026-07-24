import * as adminService from '../services/admin.service.js';
import { createStoreSchema, createUserSchema, storesQuerySchema, usersQuerySchema } from '../validations/admin.validation.js';
import { validate } from '../validations/auth.validation.js';

export const dashboard = async (_req, res, next) => {
  try { res.status(200).json({ success: true, message: 'Dashboard statistics retrieved.', data: await adminService.getDashboard() }); } catch (error) { next(error); }
};

export const createUser = async (req, res, next) => {
  try { res.status(201).json({ success: true, message: 'User created successfully.', data: await adminService.createUser(validate(createUserSchema, req.body)) }); } catch (error) { next(error); }
};

export const listUsers = async (req, res, next) => {
  try { res.status(200).json({ success: true, message: 'Users retrieved successfully.', data: await adminService.getUsers(validate(usersQuerySchema, req.query)) }); } catch (error) { next(error); }
};

export const getUser = async (req, res, next) => {
  try { res.status(200).json({ success: true, message: 'User retrieved successfully.', data: await adminService.getUserById(req.params.id) }); } catch (error) { next(error); }
};

export const createStore = async (req, res, next) => {
  try { res.status(201).json({ success: true, message: 'Store created successfully.', data: await adminService.createStore(validate(createStoreSchema, req.body)) }); } catch (error) { next(error); }
};

export const listStores = async (req, res, next) => {
  try { res.status(200).json({ success: true, message: 'Stores retrieved successfully.', data: await adminService.getStores(validate(storesQuerySchema, req.query)) }); } catch (error) { next(error); }
};
