import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import * as userService from './userService.js';

const withApiError = (service) => async (payload, { rejectWithValue }) => {
  try { return await service(payload); } catch (error) { return rejectWithValue(error.response?.data || { message: error.message }); }
};

export const fetchUserStores = createAsyncThunk('user/fetchStores', withApiError(userService.getStores));
export const rateStore = createAsyncThunk('user/rateStore', withApiError(userService.saveRating));

const userSlice = createSlice({
  name: 'user',
  initialState: { stores: null, storesLoading: false, ratingStoreId: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserStores.pending, (state) => { state.storesLoading = true; })
      .addCase(fetchUserStores.fulfilled, (state, action) => { state.storesLoading = false; state.stores = action.payload; })
      .addCase(fetchUserStores.rejected, (state) => { state.storesLoading = false; })
      .addCase(rateStore.pending, (state, action) => { state.ratingStoreId = action.meta.arg.storeId; })
      .addCase(rateStore.fulfilled, (state) => { state.ratingStoreId = null; })
      .addCase(rateStore.rejected, (state) => { state.ratingStoreId = null; });
  },
});

export default userSlice.reducer;
