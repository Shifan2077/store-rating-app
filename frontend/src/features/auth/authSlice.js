import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  token: null,
  user: null,
  isLoading: true,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.isLoading = false;
    },
    logout: (state) => {
      state.token = null;
      state.user = null;
      state.isLoading = false;
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    loadUser: (state, action) => {
      state.token = action.payload?.token || null;
      state.user = action.payload?.user || null;
      state.isLoading = false;
    },
  },
});

export const { loginSuccess, logout, setLoading, loadUser } = authSlice.actions;
export default authSlice.reducer;
