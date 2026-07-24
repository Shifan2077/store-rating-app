import { getApiErrorMessage } from '../../api/apiError.js';

export const getRolePath = (role) => ({
  ADMIN: '/admin',
  USER: '/user',
  STORE_OWNER: '/store-owner',
}[role] || '/unauthorized');

export const getApiError = getApiErrorMessage;
