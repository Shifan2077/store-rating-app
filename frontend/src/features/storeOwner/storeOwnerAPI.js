import api from '../../api/axios.js';

export const getDashboardRequest = () => api.get('/store-owner/dashboard');
export const getRatingsRequest = (params) => api.get('/store-owner/ratings', { params });
