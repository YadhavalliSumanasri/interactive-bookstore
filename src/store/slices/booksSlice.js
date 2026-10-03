import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { BOOKS } from '../../data/books';

// Simulated async fetch to demonstrate realistic API behavior
export const fetchBooks = createAsyncThunk('books/fetchBooks', async (_, { rejectWithValue }) => {
  try {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 350));
    return BOOKS;
  } catch (err) {
    return rejectWithValue('Failed to load books');
  }
});

const initialState = {
  items: BOOKS,
  status: 'succeeded', // initialized with mock data
  error: null,
  selectedBook: null,
};

const booksSlice = createSlice({
  name: 'books',
  initialState,
  reducers: {
    setSelectedBook: (state, action) => {
      state.selectedBook = action.payload;
    },
    addReview: (state, action) => {
      const { bookId, review } = action.payload;
      const book = state.items.find((b) => b.id === bookId);
      if (book) {
        if (!book.reviews) book.reviews = [];
        book.reviews.unshift(review);
        book.reviewsCount += 1;
        // Recalculate average rating
        const totalRating = book.reviews.reduce((acc, r) => acc + r.rating, 0);
        book.rating = parseFloat((totalRating / book.reviews.length).toFixed(1));
      }
    },
    restoreStock: (state, action) => {
      const items = action.payload?.items || (Array.isArray(action.payload) ? action.payload : [action.payload]);
      if (Array.isArray(items)) {
        items.forEach((item) => {
          if (!item) return;
          const bookId = item.bookId || item.id;
          const book = state.items.find((b) => b.id === bookId);
          if (book) {
            const qty = item.qty || item.quantity || 1;
            book.stock += qty;
          }
        });
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase('orders/cancelOrder', (state, action) => {
        const { items } = action.payload || {};
        if (Array.isArray(items)) {
          items.forEach((item) => {
            const bookId = item.bookId || item.id;
            const book = state.items.find((b) => b.id === bookId);
            if (book) {
              const qty = item.qty || item.quantity || 1;
              book.stock += qty;
            }
          });
        }
      })
    builder
      .addCase(fetchBooks.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchBooks.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchBooks.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});

export const { setSelectedBook, addReview, restoreStock } = booksSlice.actions;

// Selectors
export const selectAllBooks = (state) => state.books.items;
export const selectBooksStatus = (state) => state.books.status;
export const selectBooksError = (state) => state.books.error;
export const selectBookById = (state, bookId) =>
  state.books.items.find((b) => b.id === bookId);
export const selectFeaturedBooks = (state) =>
  state.books.items.filter((b) => b.featured);
export const selectBestsellers = (state) =>
  state.books.items.filter((b) => b.bestseller);
export const selectNewArrivals = (state) =>
  state.books.items.filter((b) => b.newArrival);

export default booksSlice.reducer;
