import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import * as adminService from './adminService.js';

const withApiError = (service) => async (payload, { rejectWithValue }) => {
  try {
    return await service(payload);
  } catch (error) {
    return rejectWithValue(error.response?.data || { message: error.message });
  }
};

export const fetchDashboard = createAsyncThunk('admin/fetchDashboard', withApiError(adminService.getDashboard));
export const fetchUsers = createAsyncThunk('admin/fetchUsers', withApiError(adminService.getUsers));
export const fetchStores = createAsyncThunk('admin/fetchStores', withApiError(adminService.getStores));
export const fetchStoreOwners = createAsyncThunk('admin/fetchStoreOwners', withApiError(adminService.getStoreOwners));
export const addUser = createAsyncThunk('admin/addUser', withApiError(adminService.createUser));
export const addStore = createAsyncThunk('admin/addStore', withApiError(adminService.createStore));

const initialState = {
  dashboard: null,
  users: null,
  stores: null,
  storeOwners: [],
  dashboardLoading: false,
  usersLoading: false,
  storesLoading: false,
  storeOwnersLoading: false,
};

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboard.pending, (state) => { state.dashboardLoading = true; })
      .addCase(fetchDashboard.fulfilled, (state, action) => { state.dashboardLoading = false; state.dashboard = action.payload; })
      .addCase(fetchDashboard.rejected, (state) => { state.dashboardLoading = false; })
      .addCase(fetchUsers.pending, (state) => { state.usersLoading = true; })
      .addCase(fetchUsers.fulfilled, (state, action) => { state.usersLoading = false; state.users = action.payload; })
      .addCase(fetchUsers.rejected, (state) => { state.usersLoading = false; })
      .addCase(fetchStores.pending, (state) => { state.storesLoading = true; })
      .addCase(fetchStores.fulfilled, (state, action) => { state.storesLoading = false; state.stores = action.payload; })
      .addCase(fetchStores.rejected, (state) => { state.storesLoading = false; })
      .addCase(fetchStoreOwners.pending, (state) => { state.storeOwnersLoading = true; })
      .addCase(fetchStoreOwners.fulfilled, (state, action) => { state.storeOwnersLoading = false; state.storeOwners = action.payload.items; })
      .addCase(fetchStoreOwners.rejected, (state) => { state.storeOwnersLoading = false; })
      .addCase(addUser.fulfilled, (_state, _action) => {})
      .addCase(addStore.fulfilled, (_state, _action) => {});
  },
});

export default adminSlice.reducer;
