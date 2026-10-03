import React from 'react';
import BookCard from './BookCard';
import { BookCardSkeleton } from '../common/Skeleton';
import Button from '../common/Button';
import './BookGrid.css';

export default function BookGrid({
  books = [],
  isLoading = false,
  viewMode = 'grid',
  onResetFilters,
}) {
  if (isLoading) {
    return (
      <div className={`book-grid-container view-${viewMode}`}>
        {Array.from({ length: 8 }).map((_, i) => (
          <BookCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="book-grid-empty" role="status">
        <div className="empty-book-icon">🔍</div>
        <h3 className="empty-title">No Books Match Your Criteria</h3>
        <p className="empty-desc">
          Try loosening your filter filters, expanding your price range, or searching for a different
          author or title.
        </p>
        {onResetFilters && (
          <Button variant="secondary" size="md" onClick={onResetFilters}>
            Reset All Filters
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className={`book-grid-container view-${viewMode}`}>
      {books.map((book) => (
        <BookCard key={book.id} book={book} viewMode={viewMode} />
      ))}
    </div>
  );
}
