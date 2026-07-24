import React from 'react';
import ReactDOM from 'react-dom/client';
import toast from 'react-hot-toast';
import App from './App.jsx';
import { Provider } from 'react-redux';
import { configureUnauthorizedHandler } from './api/axios.js';
import { store } from './app/store.js';
import { loadUser, logout } from './features/auth/authSlice.js';
import { clearStoredAuth, getStoredAuth } from './features/auth/authStorage.js';
import './styles.css';

store.dispatch(loadUser(getStoredAuth()));
configureUnauthorizedHandler(() => {
  clearStoredAuth();
  store.dispatch(logout());
  toast.error('Your session has expired. Please sign in again.');
  window.setTimeout(() => window.location.assign('/login'), 250);
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>,
);
