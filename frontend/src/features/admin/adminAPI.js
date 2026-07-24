import api from '../../api/axios.js';

export const getDashboardRequest = () => api.get('/admin/dashboard');
export const getUsersRequest = (params) => api.get('/admin/users', { params });
export const createUserRequest = (payload) => api.post('/admin/users', payload);
export const getStoresRequest = (params) => api.get('/admin/stores', { params });
export const createStoreRequest = (payload) => api.post('/admin/stores', payload);
