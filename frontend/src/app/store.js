import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice.js';
import adminReducer from '../features/admin/adminSlice.js';
import userReducer from '../features/user/userSlice.js';
import storeOwnerReducer from '../features/storeOwner/storeOwnerSlice.js';

export const store = configureStore({
  reducer: { auth: authReducer, admin: adminReducer, user: userReducer, storeOwner: storeOwnerReducer },
});
