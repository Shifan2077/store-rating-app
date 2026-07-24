import api from './axios.js';

export const loginRequest = (credentials) => api.post('/auth/login', credentials);
export const registerRequest = (userData) => api.post('/auth/register', userData);
