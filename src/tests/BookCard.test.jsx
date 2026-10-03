import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import cartReducer from '../store/slices/cartSlice';
import wishlistReducer from '../store/slices/wishlistSlice';
import uiReducer from '../store/slices/uiSlice';
import BookCard from '../components/books/BookCard';

const createMockStore = () =>
  configureStore({
    reducer: {
      cart: cartReducer,
      wishlist: wishlistReducer,
      ui: uiReducer,
    },
  });

describe('BookCard Component', () => {
  const mockBook = {
    id: 'test-101',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    category: 'fiction',
    price: 15.99,
    originalPrice: 19.99,
    rating: 4.8,
    reviewsCount: 150,
    stock: 8,
    coverImage: 'https://example.com/cover.jpg',
    badge: 'Classic',
  };

  it('renders book details accurately', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <BrowserRouter>
          <BookCard book={mockBook} />
        </BrowserRouter>
      </Provider>
    );

    expect(screen.getByText('The Great Gatsby')).toBeInTheDocument();
    expect(screen.getByText(/F\. Scott Fitzgerald/)).toBeInTheDocument();
    expect(screen.getByText('$15.99')).toBeInTheDocument();
    expect(screen.getByText('$19.99')).toBeInTheDocument();
    expect(screen.getByText('Classic')).toBeInTheDocument();
  });

  it('allows adding to cart', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <BrowserRouter>
          <BookCard book={mockBook} />
        </BrowserRouter>
      </Provider>
    );

    const addBtn = screen.getByRole('button', { name: /Add The Great Gatsby to cart/i });
    fireEvent.click(addBtn);

    const state = store.getState();
    expect(state.cart.items).toHaveLength(1);
    expect(state.cart.items[0].id).toBe('test-101');
  });
});
