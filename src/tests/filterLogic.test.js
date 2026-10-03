import { describe, it, expect } from 'vitest';
import { selectFilteredBooks } from '../store/slices/filterSlice';

describe('Filter and Search Selectors', () => {
  const sampleBooks = [
    { id: '1', title: 'The Pragmatic Programmer', author: 'David Thomas', category: 'technology', price: 42, rating: 4.8, stock: 5, featured: true },
    { id: '2', title: 'Dune', author: 'Frank Herbert', category: 'sci-fi', price: 29.99, rating: 4.9, stock: 10, featured: true },
    { id: '3', title: 'Clean Code', author: 'Robert C. Martin', category: 'technology', price: 38.5, rating: 4.5, stock: 2, featured: false },
    { id: '4', title: 'Meditations', author: 'Marcus Aurelius', category: 'philosophy', price: 15.5, rating: 4.7, stock: 0, featured: false },
  ];

  it('filters books by title search query', () => {
    const mockState = {
      books: { items: sampleBooks },
      filters: {
        searchQuery: 'dune',
        category: 'all',
        priceRange: [0, 60],
        minRating: 0,
        inStockOnly: false,
        sortBy: 'featured',
      },
    };

    const results = selectFilteredBooks(mockState);
    expect(results).toHaveLength(1);
    expect(results[0].title).toBe('Dune');
  });

  it('filters books by author search query', () => {
    const mockState = {
      books: { items: sampleBooks },
      filters: {
        searchQuery: 'Aurelius',
        category: 'all',
        priceRange: [0, 60],
        minRating: 0,
        inStockOnly: false,
        sortBy: 'featured',
      },
    };

    const results = selectFilteredBooks(mockState);
    expect(results).toHaveLength(1);
    expect(results[0].author).toBe('Marcus Aurelius');
  });

  it('filters books by category', () => {
    const mockState = {
      books: { items: sampleBooks },
      filters: {
        searchQuery: '',
        category: 'technology',
        priceRange: [0, 60],
        minRating: 0,
        inStockOnly: false,
        sortBy: 'featured',
      },
    };

    const results = selectFilteredBooks(mockState);
    expect(results).toHaveLength(2);
    expect(results.every((b) => b.category === 'technology')).toBe(true);
  });

  it('filters books by in-stock availability', () => {
    const mockState = {
      books: { items: sampleBooks },
      filters: {
        searchQuery: '',
        category: 'all',
        priceRange: [0, 60],
        minRating: 0,
        inStockOnly: true,
        sortBy: 'featured',
      },
    };

    const results = selectFilteredBooks(mockState);
    expect(results).toHaveLength(3);
    expect(results.some((b) => b.id === '4')).toBe(false); // Meditations had stock 0
  });

  it('sorts books by price ascending', () => {
    const mockState = {
      books: { items: sampleBooks },
      filters: {
        searchQuery: '',
        category: 'all',
        priceRange: [0, 60],
        minRating: 0,
        inStockOnly: false,
        sortBy: 'price-asc',
      },
    };

    const results = selectFilteredBooks(mockState);
    expect(results[0].price).toBe(15.5); // Meditations lowest
    expect(results[results.length - 1].price).toBe(42); // Pragmatic Programmer highest
  });
});
