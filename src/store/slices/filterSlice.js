import { createSlice, createSelector } from '@reduxjs/toolkit';
import { selectAllBooks } from './booksSlice';

const initialState = {
  searchQuery: '',
  category: 'all',
  priceRange: [0, 60],
  minRating: 0,
  inStockOnly: false,
  sortBy: 'featured',
  viewMode: 'grid', // 'grid' | 'list'
  currentPage: 1,
  itemsPerPage: 8,
};

const filterSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
      state.currentPage = 1;
    },
    setCategory: (state, action) => {
      state.category = action.payload;
      state.currentPage = 1;
    },
    setPriceRange: (state, action) => {
      state.priceRange = action.payload;
      state.currentPage = 1;
    },
    setMinRating: (state, action) => {
      state.minRating = action.payload;
      state.currentPage = 1;
    },
    setInStockOnly: (state, action) => {
      state.inStockOnly = action.payload;
      state.currentPage = 1;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    setViewMode: (state, action) => {
      state.viewMode = action.payload;
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
    resetFilters: (state) => {
      state.searchQuery = '';
      state.category = 'all';
      state.priceRange = [0, 60];
      state.minRating = 0;
      state.inStockOnly = false;
      state.sortBy = 'featured';
      state.currentPage = 1;
    },
    setAllFiltersFromParams: (state, action) => {
      return {
        ...state,
        ...action.payload,
      };
    },
  },
});

export const {
  setSearchQuery,
  setCategory,
  setPriceRange,
  setMinRating,
  setInStockOnly,
  setSortBy,
  setViewMode,
  setCurrentPage,
  resetFilters,
  setAllFiltersFromParams,
} = filterSlice.actions;

// Selector for filter slice
export const selectFilterState = (state) => state.filters;

// Memoized selector for filtered and sorted books
export const selectFilteredBooks = createSelector(
  [selectAllBooks, selectFilterState],
  (books, filters) => {
    let result = [...books];

    // 1. Text Search (Debounced input passed to slice)
    if (filters.searchQuery.trim()) {
      const q = filters.searchQuery.toLowerCase().trim();
      result = result.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.category.toLowerCase().includes(q)
      );
    }

    // 2. Category Filter
    if (filters.category && filters.category !== 'all') {
      result = result.filter((b) => b.category === filters.category);
    }

    // 3. Price Range Filter
    const [minPrice, maxPrice] = filters.priceRange;
    result = result.filter((b) => b.price >= minPrice && b.price <= maxPrice);

    // 4. Rating Filter
    if (filters.minRating > 0) {
      result = result.filter((b) => b.rating >= filters.minRating);
    }

    // 5. In-Stock Filter
    if (filters.inStockOnly) {
      result = result.filter((b) => b.stock > 0);
    }

    // 6. Sorting
    switch (filters.sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating-desc':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'title-asc':
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'newest':
        result.sort((a, b) => (b.publishedYear || 0) - (a.publishedYear || 0));
        break;
      case 'featured':
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }

    return result;
  }
);

// Selector for paginated books
export const selectPaginatedBooks = createSelector(
  [selectFilteredBooks, selectFilterState],
  (filteredBooks, filters) => {
    const startIndex = (filters.currentPage - 1) * filters.itemsPerPage;
    const paginated = filteredBooks.slice(startIndex, startIndex + filters.itemsPerPage);
    const totalPages = Math.ceil(filteredBooks.length / filters.itemsPerPage) || 1;

    return {
      books: paginated,
      totalCount: filteredBooks.length,
      totalPages,
      currentPage: filters.currentPage,
    };
  }
);

export default filterSlice.reducer;
