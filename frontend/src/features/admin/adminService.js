import * as adminAPI from './adminAPI.js';
import { getApiErrorMessage } from '../../api/apiError.js';

const unwrap = async (request) => (await request).data.data;

export const getDashboard = () => unwrap(adminAPI.getDashboardRequest());
export const getUsers = (params) => unwrap(adminAPI.getUsersRequest(params));
export const createUser = (payload) => unwrap(adminAPI.createUserRequest(payload));
export const getStores = (params) => unwrap(adminAPI.getStoresRequest(params));
export const createStore = (payload) => unwrap(adminAPI.createStoreRequest(payload));
export const getStoreOwners = () => getUsers({ search: 'STORE_OWNER', sort: 'name', order: 'asc', page: 1, limit: 100 });

export const getErrorMessage = getApiErrorMessage;
