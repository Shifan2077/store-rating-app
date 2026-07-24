import * as userAPI from './userAPI.js';
import { getApiErrorMessage } from '../../api/apiError.js';

const unwrap = async (request) => (await request).data.data;

export const getStores = (params) => unwrap(userAPI.getStoresRequest(params));
export const saveRating = ({ storeId, rating, currentUserRating }) => currentUserRating === null
  ? unwrap(userAPI.createRatingRequest({ storeId, rating }))
  : unwrap(userAPI.updateRatingRequest({ storeId, rating }));

export const getErrorMessage = getApiErrorMessage;
