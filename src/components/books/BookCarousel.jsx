import React, { useRef } from 'react';
import BookCard from './BookCard';
import './BookCarousel.css';

export default function BookCarousel({ title, subtitle, books = [], viewAllLink }) {
  const scrollRef = useRef(null);

  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -340 : 340;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  if (!books || books.length === 0) return null;

  return (
    <section className="carousel-section">
      <div className="carousel-header">
        <div className="carousel-title-group">
          {subtitle && <span className="carousel-subtitle">{subtitle}</span>}
          <h2 className="carousel-title">{title}</h2>
        </div>
        <div className="carousel-controls">
          {viewAllLink && (
            <a href={viewAllLink} className="carousel-view-all">
              View All →
            </a>
          )}
          <button
            type="button"
            className="carousel-arrow"
            onClick={() => handleScroll('left')}
            aria-label="Scroll left"
          >
            ‹
          </button>
          <button
            type="button"
            className="carousel-arrow"
            onClick={() => handleScroll('right')}
            aria-label="Scroll right"
          >
            ›
          </button>
        </div>
      </div>

      <div className="carousel-viewport" ref={scrollRef}>
        <div className="carousel-track">
          {books.map((book) => (
            <div key={book.id} className="carousel-card-item">
              <BookCard book={book} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
