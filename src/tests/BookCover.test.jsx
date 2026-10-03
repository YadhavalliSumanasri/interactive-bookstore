import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import BookCover from '../components/books/BookCover';

describe('BookCover Component', () => {
  const sampleBook = {
    id: 'crime-1',
    title: 'The Silent Patient',
    author: 'Alex Michaelides',
    category: 'crime-thriller',
    isbn: '9781250301697',
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9781250301697-L.jpg?default=false',
  };

  it('renders the image for a valid URL with correct alt text', () => {
    render(<BookCover book={sampleBook} size="md" />);

    const img = screen.getByTestId('book-cover-img');
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute(
      'alt',
      'The Silent Patient by Alex Michaelides book cover'
    );
  });

  it('falls back to the generated cover on error', () => {
    render(<BookCover book={sampleBook} size="md" />);

    const img = screen.getByTestId('book-cover-img');
    fireEvent.error(img);

    expect(screen.queryByTestId('book-cover-img')).not.toBeInTheDocument();
    const fallback = screen.getByTestId('book-cover-fallback');
    expect(fallback).toBeInTheDocument();
    expect(screen.getByText('The Silent Patient')).toBeInTheDocument();
    expect(screen.getByText(/Alex Michaelides/i)).toBeInTheDocument();
  });

  it('falls back to generated cover on a tiny 1x1 image (naturalWidth < 50)', () => {
    render(<BookCover book={sampleBook} size="md" />);

    const img = screen.getByTestId('book-cover-img');
    // Simulate Open Library 1x1 image load
    Object.defineProperty(img, 'naturalWidth', { value: 1, configurable: true });
    Object.defineProperty(img, 'naturalHeight', { value: 1, configurable: true });

    fireEvent.load(img);

    expect(screen.queryByTestId('book-cover-img')).not.toBeInTheDocument();
    const fallback = screen.getByTestId('book-cover-fallback');
    expect(fallback).toBeInTheDocument();
    expect(screen.getByText('The Silent Patient')).toBeInTheDocument();
    expect(screen.getByText(/Alex Michaelides/i)).toBeInTheDocument();
  });

  it('shows the correct title and author text in the fallback', () => {
    const bookWithoutCover = {
      title: 'Deep Work: Rules for Focused Success',
      author: 'Cal Newport',
      category: 'motivation-selfhelp',
    };

    render(<BookCover book={bookWithoutCover} size="md" />);

    const fallback = screen.getByTestId('book-cover-fallback');
    expect(fallback).toBeInTheDocument();
    expect(screen.getByText('Deep Work: Rules for Focused Success')).toBeInTheDocument();
    expect(screen.getByText(/Cal Newport/i)).toBeInTheDocument();
  });
});
