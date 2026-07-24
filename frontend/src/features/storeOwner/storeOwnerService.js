import * as storeOwnerAPI from './storeOwnerAPI.js';
import { getApiErrorMessage } from '../../api/apiError.js';

const unwrap = async (request) => (await request).data.data;

export const getDashboard = () => unwrap(storeOwnerAPI.getDashboardRequest());
export const getRatings = (params) => unwrap(storeOwnerAPI.getRatingsRequest(params));

export const getErrorMessage = getApiErrorMessage;
