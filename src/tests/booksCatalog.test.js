import { describe, it, expect } from 'vitest';
import { BOOKS } from '../data/books';

describe('Books Catalog & Sample Pages Suite', () => {
  it('contains at least 50 books in the library', () => {
    expect(BOOKS.length).toBeGreaterThanOrEqual(50);
  });

  it('includes Crime & Thriller books with sample pages', () => {
    const crimeBooks = BOOKS.filter((b) => b.category === 'crime-thriller');
    expect(crimeBooks.length).toBeGreaterThanOrEqual(10);

    crimeBooks.forEach((book) => {
      expect(book.samplePages).toBeDefined();
      expect(book.samplePages.length).toBeGreaterThanOrEqual(2);
      book.samplePages.forEach((page) => {
        expect(page.pageNumber).toBeGreaterThan(0);
        expect(page.chapter).toBeTruthy();
        expect(page.content.length).toBeGreaterThan(50);
      });
    });
  });

  it('includes Motivation & Self-Help books with sample pages', () => {
    const motivationBooks = BOOKS.filter((b) => b.category === 'motivation-selfhelp');
    expect(motivationBooks.length).toBeGreaterThanOrEqual(10);

    motivationBooks.forEach((book) => {
      expect(book.samplePages).toBeDefined();
      expect(book.samplePages.length).toBeGreaterThanOrEqual(2);
      book.samplePages.forEach((page) => {
        expect(page.pageNumber).toBeGreaterThan(0);
        expect(page.chapter).toBeTruthy();
        expect(page.content.length).toBeGreaterThan(50);
      });
    });
  });

  it('guarantees unique IDs across all books', () => {
    const ids = BOOKS.map((b) => b.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(BOOKS.length);
  });
});
