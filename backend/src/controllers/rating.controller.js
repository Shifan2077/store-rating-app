import { submitRating, updateRating } from '../services/rating.service.js';
import { createRatingSchema, storeIdParamSchema, updateRatingSchema } from '../validations/rating.validation.js';
import { validate } from '../validations/auth.validation.js';

export const createRating = async (req, res, next) => {
  try {
    const data = await submitRating(req.user.userId, validate(createRatingSchema, req.body));
    res.status(201).json({ success: true, message: 'Rating submitted successfully.', data });
  } catch (error) { next(error); }
};

export const editRating = async (req, res, next) => {
  try {
    const { storeId } = validate(storeIdParamSchema, req.params);
    const { rating } = validate(updateRatingSchema, req.body);
    const data = await updateRating(req.user.userId, storeId, rating);
    res.status(200).json({ success: true, message: 'Rating updated successfully.', data });
  } catch (error) { next(error); }
};
