import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  orderHistory: [],
  currentOrder: null,
  loading: false,
  error: null,
};

const orderSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    setOrderHistory: (state, action) => {
      state.orderHistory = action.payload;
      state.loading = false;
    },
    setCurrentOrder: (state, action) => {
      state.currentOrder = action.payload;
      state.loading = false;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const { setOrderHistory, setCurrentOrder, setLoading, setError } = orderSlice.actions;
export default orderSlice.reducer;
