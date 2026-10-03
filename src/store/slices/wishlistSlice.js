import { createSlice } from '@reduxjs/toolkit';

const WISHLIST_STORAGE_KEY = 'athenaeum_wishlist_v1';

const loadWishlistFromStorage = () => {
  try {
    const serialized = localStorage.getItem(WISHLIST_STORAGE_KEY);
    return serialized ? JSON.parse(serialized) : [];
  } catch (err) {
    return [];
  }
};

const initialState = {
  items: loadWishlistFromStorage(),
};

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    toggleWishlist: (state, action) => {
      const book = action.payload;
      const index = state.items.findIndex((item) => item.id === book.id);
      if (index > -1) {
        state.items.splice(index, 1);
      } else {
        state.items.push(book);
      }
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(state.items));
    },
    removeFromWishlist: (state, action) => {
      const bookId = action.payload;
      state.items = state.items.filter((item) => item.id !== bookId);
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(state.items));
    },
    clearWishlist: (state) => {
      state.items = [];
      localStorage.removeItem(WISHLIST_STORAGE_KEY);
    },
  },
});

export const { toggleWishlist, removeFromWishlist, clearWishlist } = wishlistSlice.actions;

export const selectWishlistItems = (state) => state.wishlist.items;
export const selectWishlistCount = (state) => state.wishlist.items.length;
export const selectIsInWishlist = (state, bookId) =>
  state.wishlist.items.some((item) => item.id === bookId);

export default wishlistSlice.reducer;
