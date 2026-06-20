import { createSlice } from '@reduxjs/toolkit';

const getSafeStorage = (key, fallback) => {
  try {
    const item = localStorage.getItem(key);
    if (!item || item === 'undefined' || item === 'null') return fallback;
    return JSON.parse(item);
  } catch (e) {
    return fallback;
  }
};

const initialState = {
  restaurantId: localStorage.getItem('cartRestaurantId') !== 'null' ? localStorage.getItem('cartRestaurantId') : null,
  restaurantName: localStorage.getItem('cartRestaurantName') !== 'null' ? localStorage.getItem('cartRestaurantName') : null,
  items: getSafeStorage('cartItems', []),
  subtotal: parseFloat(localStorage.getItem('cartSubtotal')) || 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { item, restaurantId, restaurantName } = action.payload;

      if (state.restaurantId && state.restaurantId !== restaurantId) {
        return;
      }

      state.restaurantId = restaurantId;
      state.restaurantName = restaurantName;

      const existingItem = state.items.find(i => i.id === item.id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...item, quantity: 1 });
      }

      state.subtotal = calculateSubtotal(state.items);
      saveToStorage(state);
    },
    removeFromCart: (state, action) => {
      const itemId = action.payload;
      const existingItem = state.items.find(i => i.id === itemId);
      
      if (existingItem) {
        if (existingItem.quantity > 1) {
          existingItem.quantity -= 1;
        } else {
          state.items = state.items.filter(i => i.id !== itemId);
        }
      }

      if (state.items.length === 0) {
        state.restaurantId = null;
        state.restaurantName = null;
      }

      state.subtotal = calculateSubtotal(state.items);
      saveToStorage(state);
    },
    clearCart: (state) => {
      state.items = [];
      state.restaurantId = null;
      state.restaurantName = null;
      state.subtotal = 0;
      localStorage.removeItem('cartItems');
      localStorage.removeItem('cartRestaurantId');
      localStorage.removeItem('cartRestaurantName');
      localStorage.removeItem('cartSubtotal');
    },
  },
});

const calculateSubtotal = (items) => {
  return items.reduce((total, item) => total + (item.price * item.quantity), 0);
};

const saveToStorage = (state) => {
  localStorage.setItem('cartItems', JSON.stringify(state.items));
  localStorage.setItem('cartRestaurantId', state.restaurantId);
  localStorage.setItem('cartRestaurantName', state.restaurantName);
  localStorage.setItem('cartSubtotal', state.subtotal.toString());
};

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
