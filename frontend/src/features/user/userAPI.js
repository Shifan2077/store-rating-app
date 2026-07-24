import api from '../../api/axios.js';

export const getStoresRequest = (params) => api.get('/stores', { params });
export const createRatingRequest = (payload) => api.post('/ratings', payload);
export const updateRatingRequest = ({ storeId, rating }) => api.put(`/ratings/${storeId}`, { rating });
