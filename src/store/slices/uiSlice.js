import { createSlice } from '@reduxjs/toolkit';

const THEME_STORAGE_KEY = 'athenaeum_theme_v1';

const getInitialTheme = () => {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved) return saved;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  } catch (e) {
    return 'light';
  }
};

const initialState = {
  theme: getInitialTheme(),
  isMiniCartOpen: false,
  isMobileFilterOpen: false,
  isMobileMenuOpen: false,
  quickViewBook: null,
  sampleReaderBook: null,
  toasts: [],
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      localStorage.setItem(THEME_STORAGE_KEY, state.theme);
      document.documentElement.setAttribute('data-theme', state.theme);
    },
    setTheme: (state, action) => {
      state.theme = action.payload;
      localStorage.setItem(THEME_STORAGE_KEY, state.theme);
      document.documentElement.setAttribute('data-theme', state.theme);
    },
    openMiniCart: (state) => {
      state.isMiniCartOpen = true;
    },
    closeMiniCart: (state) => {
      state.isMiniCartOpen = false;
    },
    toggleMiniCart: (state) => {
      state.isMiniCartOpen = !state.isMiniCartOpen;
    },
    openMobileFilter: (state) => {
      state.isMobileFilterOpen = true;
    },
    closeMobileFilter: (state) => {
      state.isMobileFilterOpen = false;
    },
    toggleMobileMenu: (state) => {
      state.isMobileMenuOpen = !state.isMobileMenuOpen;
    },
    closeMobileMenu: (state) => {
      state.isMobileMenuOpen = false;
    },
    openQuickView: (state, action) => {
      state.quickViewBook = action.payload;
    },
    closeQuickView: (state) => {
      state.quickViewBook = null;
    },
    openSampleReader: (state, action) => {
      state.sampleReaderBook = action.payload;
    },
    closeSampleReader: (state) => {
      state.sampleReaderBook = null;
    },
    addToast: (state, action) => {
      const toast = {
        id: `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        message: action.payload.message,
        type: action.payload.type || 'info', // 'success', 'error', 'info', 'warning'
        duration: action.payload.duration || 4000,
        action: action.payload.action || null, // e.g. { label: 'Undo', onClick }
      };
      state.toasts.push(toast);
    },
    removeToast: (state, action) => {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload);
    },
    clearAllToasts: (state) => {
      state.toasts = [];
    },
  },
});

export const {
  toggleTheme,
  setTheme,
  openMiniCart,
  closeMiniCart,
  toggleMiniCart,
  openMobileFilter,
  closeMobileFilter,
  toggleMobileMenu,
  closeMobileMenu,
  openQuickView,
  closeQuickView,
  openSampleReader,
  closeSampleReader,
  addToast,
  removeToast,
  clearAllToasts,
} = uiSlice.actions;

export const selectTheme = (state) => state.ui.theme;
export const selectIsMiniCartOpen = (state) => state.ui.isMiniCartOpen;
export const selectIsMobileFilterOpen = (state) => state.ui.isMobileFilterOpen;
export const selectIsMobileMenuOpen = (state) => state.ui.isMobileMenuOpen;
export const selectQuickViewBook = (state) => state.ui.quickViewBook;
export const selectSampleReaderBook = (state) => state.ui.sampleReaderBook;
export const selectToasts = (state) => state.ui.toasts;

export default uiSlice.reducer;
