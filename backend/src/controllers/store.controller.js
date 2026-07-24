import { getStoresForUser } from '../services/store.service.js';
import { storesQuerySchema } from '../validations/rating.validation.js';
import { validate } from '../validations/auth.validation.js';

export const listStores = async (req, res, next) => {
  try {
    const query = validate(storesQuerySchema, req.query);
    const data = await getStoresForUser(req.user.userId, query);
    res.status(200).json({ success: true, message: 'Stores retrieved successfully.', data });
  } catch (error) { next(error); }
};
