import axios from 'axios';
import { getStoredAuth } from '../features/auth/authStorage.js';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

let unauthorizedHandler = null;

export const configureUnauthorizedHandler = (handler) => {
  unauthorizedHandler = handler;
};

api.interceptors.request.use((config) => {
  const { token } = getStoredAuth();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (
      error.response?.status === 401
      && error.config?.headers?.Authorization
      && !error.config?.url?.startsWith('/auth/')
    ) {
      unauthorizedHandler?.();
    }
    return Promise.reject(error);
  },
);

export default api;
