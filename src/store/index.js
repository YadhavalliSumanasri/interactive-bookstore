import { configureStore } from '@reduxjs/toolkit';
import booksReducer from './slices/booksSlice';
import cartReducer from './slices/cartSlice';
import filterReducer from './slices/filterSlice';
import orderReducer from './slices/orderSlice';
import authReducer from './slices/authSlice';
import wishlistReducer from './slices/wishlistSlice';
import uiReducer from './slices/uiSlice';

import { restoreStock } from './slices/booksSlice';

// Middleware to automatically restore book inventory upon order or item cancellation
const stockRestorationMiddleware = (storeAPI) => (next) => (action) => {
  if (action.type === 'orders/cancelOrder') {
    const state = storeAPI.getState();
    const orderId = action.payload?.orderId;
    const order = state.orders?.orders?.find((o) => o.id === orderId);
    if (order && (order.status === 'placed' || order.status === 'processing')) {
      if (order.items && order.items.length > 0) {
        storeAPI.dispatch(restoreStock({ items: order.items }));
      }
    }
  } else if (action.type === 'orders/cancelOrderItem') {
    const state = storeAPI.getState();
    const { orderId, bookId } = action.payload || {};
    const order = state.orders?.orders?.find((o) => o.id === orderId);
    if (order && (order.status === 'placed' || order.status === 'processing')) {
      const item = order.items?.find((i) => (i.bookId || i.id) === bookId);
      if (item) {
        storeAPI.dispatch(restoreStock({ items: [item] }));
      }
    }
  }
  return next(action);
};

export const store = configureStore({
  reducer: {
    books: booksReducer,
    cart: cartReducer,
    filters: filterReducer,
    orders: orderReducer,
    auth: authReducer,
    wishlist: wishlistReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore specific action paths or non-serializable actions if any
        ignoredActions: ['ui/addToast'],
        ignoredActionPaths: ['payload.action.onClick'],
      },
    }).concat(stockRestorationMiddleware),
});

export default store;
