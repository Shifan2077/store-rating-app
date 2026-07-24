import * as storeOwnerService from '../services/storeOwner.service.js';
import { ratingsQuerySchema } from '../validations/storeOwner.validation.js';
import { validate } from '../validations/auth.validation.js';

export const dashboard = async (req, res, next) => {
  try {
    const data = await storeOwnerService.getDashboard(req.user.userId);
    res.status(200).json({ success: true, message: 'Store dashboard retrieved successfully.', data });
  } catch (error) { next(error); }
};

export const listRatings = async (req, res, next) => {
  try {
    const query = validate(ratingsQuerySchema, req.query);
    const data = await storeOwnerService.getRatings(req.user.userId, query);
    res.status(200).json({ success: true, message: 'Store ratings retrieved successfully.', data });
  } catch (error) { next(error); }
};
