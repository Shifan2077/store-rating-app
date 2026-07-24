import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import * as storeOwnerService from './storeOwnerService.js';

const withApiError = (service) => async (payload, { rejectWithValue }) => {
  try { return await service(payload); } catch (error) { return rejectWithValue(error.response?.data || { message: error.message }); }
};

export const fetchStoreOwnerDashboard = createAsyncThunk('storeOwner/fetchDashboard', withApiError(storeOwnerService.getDashboard));
export const fetchStoreOwnerRatings = createAsyncThunk('storeOwner/fetchRatings', withApiError(storeOwnerService.getRatings));

const storeOwnerSlice = createSlice({
  name: 'storeOwner',
  initialState: { dashboard: null, ratings: null, dashboardLoading: false, ratingsLoading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchStoreOwnerDashboard.pending, (state) => { state.dashboardLoading = true; })
      .addCase(fetchStoreOwnerDashboard.fulfilled, (state, action) => { state.dashboardLoading = false; state.dashboard = action.payload; })
      .addCase(fetchStoreOwnerDashboard.rejected, (state) => { state.dashboardLoading = false; })
      .addCase(fetchStoreOwnerRatings.pending, (state) => { state.ratingsLoading = true; })
      .addCase(fetchStoreOwnerRatings.fulfilled, (state, action) => { state.ratingsLoading = false; state.ratings = action.payload; })
      .addCase(fetchStoreOwnerRatings.rejected, (state) => { state.ratingsLoading = false; });
  },
});

export default storeOwnerSlice.reducer;
