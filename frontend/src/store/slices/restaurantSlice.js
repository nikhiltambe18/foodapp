import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  list: [],
  currentRestaurant: null,
  menu: [],
  featured: [],
  loading: false,
  error: null,
};

const restaurantSlice = createSlice({
  name: 'restaurants',
  initialState,
  reducers: {
    setRestaurants: (state, action) => {
      state.list = action.payload;
      state.loading = false;
    },
    setCurrentRestaurant: (state, action) => {
      state.currentRestaurant = action.payload;
    },
    setMenu: (state, action) => {
      state.menu = action.payload;
      state.loading = false;
    },
    setFeatured: (state, action) => {
      state.featured = action.payload;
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

export const { setRestaurants, setCurrentRestaurant, setMenu, setFeatured, setLoading, setError } = restaurantSlice.actions;
export default restaurantSlice.reducer;
