import { createSlice } from '@reduxjs/toolkit';
import { PROMO_CODES } from '../../data/books';

const CART_STORAGE_KEY = 'athenaeum_cart_v1';
const SAVED_STORAGE_KEY = 'athenaeum_saved_v1';

const loadCartFromStorage = () => {
  try {
    const serialized = localStorage.getItem(CART_STORAGE_KEY);
    return serialized ? JSON.parse(serialized) : [];
  } catch (err) {
    return [];
  }
};

const loadSavedFromStorage = () => {
  try {
    const serialized = localStorage.getItem(SAVED_STORAGE_KEY);
    return serialized ? JSON.parse(serialized) : [];
  } catch (err) {
    return [];
  }
};

const initialState = {
  items: loadCartFromStorage(),
  savedForLater: loadSavedFromStorage(),
  appliedPromo: null,
  promoDiscount: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { book, quantity = 1 } = action.payload;
      const existingIndex = state.items.findIndex((item) => item.id === book.id);

      if (existingIndex > -1) {
        const item = state.items[existingIndex];
        const newQty = item.quantity + quantity;
        item.quantity = Math.min(newQty, book.stock);
      } else {
        state.items.push({
          ...book,
          quantity: Math.min(quantity, book.stock),
        });
      }
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.items));
    },

    removeFromCart: (state, action) => {
      const bookId = action.payload;
      state.items = state.items.filter((item) => item.id !== bookId);
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.items));
    },

    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (item) {
        if (quantity <= 0) {
          state.items = state.items.filter((i) => i.id !== id);
        } else {
          item.quantity = Math.min(quantity, item.stock || 99);
        }
      }
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.items));
    },

    clearCart: (state) => {
      state.items = [];
      state.appliedPromo = null;
      state.promoDiscount = 0;
      localStorage.removeItem(CART_STORAGE_KEY);
    },

    restoreCartItems: (state, action) => {
      state.items = action.payload;
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.items));
    },

    applyPromo: (state, action) => {
      const code = action.payload.trim().toUpperCase();
      if (PROMO_CODES[code]) {
        state.appliedPromo = {
          code,
          ...PROMO_CODES[code],
        };
      }
    },

    removePromo: (state) => {
      state.appliedPromo = null;
      state.promoDiscount = 0;
    },

    saveForLater: (state, action) => {
      const bookId = action.payload;
      const itemToSave = state.items.find((i) => i.id === bookId);
      if (itemToSave) {
        state.items = state.items.filter((i) => i.id !== bookId);
        // Avoid duplicate in savedForLater
        if (!state.savedForLater.some((i) => i.id === bookId)) {
          state.savedForLater.push(itemToSave);
        }
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.items));
        localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(state.savedForLater));
      }
    },

    moveToCart: (state, action) => {
      const bookId = action.payload;
      const itemToMove = state.savedForLater.find((i) => i.id === bookId);
      if (itemToMove) {
        state.savedForLater = state.savedForLater.filter((i) => i.id !== bookId);
        const existingInCart = state.items.find((i) => i.id === bookId);
        if (existingInCart) {
          existingInCart.quantity = Math.min(existingInCart.quantity + 1, existingInCart.stock);
        } else {
          state.items.push({ ...itemToMove, quantity: 1 });
        }
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.items));
        localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(state.savedForLater));
      }
    },

    removeFromSaved: (state, action) => {
      const bookId = action.payload;
      state.savedForLater = state.savedForLater.filter((i) => i.id !== bookId);
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(state.savedForLater));
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  restoreCartItems,
  applyPromo,
  removePromo,
  saveForLater,
  moveToCart,
  removeFromSaved,
} = cartSlice.actions;

// Selectors
export const selectCartItems = (state) => state.cart.items;
export const selectSavedItems = (state) => state.cart.savedForLater;
export const selectAppliedPromo = (state) => state.cart.appliedPromo;

export const selectCartTotalCount = (state) =>
  state.cart.items.reduce((acc, item) => acc + item.quantity, 0);

export const selectCartSubtotal = (state) =>
  state.cart.items.reduce((acc, item) => acc + item.price * item.quantity, 0);

export const selectCartSummary = (state) => {
  const subtotal = selectCartSubtotal(state);
  const promo = state.cart.appliedPromo;

  let discount = 0;
  if (promo && promo.discountPercent) {
    discount = (subtotal * promo.discountPercent) / 100;
  }

  const freeShippingThreshold = 50;
  const isFreeShipping =
    subtotal >= freeShippingThreshold || (promo && promo.freeShipping) || subtotal === 0;

  const shipping = isFreeShipping ? 0 : 4.99;
  const taxableAmount = Math.max(0, subtotal - discount);
  const tax = taxableAmount * 0.08; // 8% tax
  const total = taxableAmount + tax + shipping;

  return {
    subtotal,
    discount,
    shipping,
    isFreeShipping,
    freeShippingThreshold,
    amountUntilFreeShipping: Math.max(0, freeShippingThreshold - subtotal),
    tax,
    total: subtotal > 0 ? total : 0,
  };
};

export default cartSlice.reducer;
