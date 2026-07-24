const AUTH_STORAGE_KEY = 'store-rating-auth';

export const getStoredAuth = () => {
  try {
    const auth = JSON.parse(localStorage.getItem(AUTH_STORAGE_KEY));
    return auth?.token && auth?.user ? auth : { token: null, user: null };
  } catch {
    return { token: null, user: null };
  }
};

export const saveStoredAuth = ({ token, user }) => {
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ token, user }));
};

export const clearStoredAuth = () => localStorage.removeItem(AUTH_STORAGE_KEY);
