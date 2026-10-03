import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  selectSampleReaderBook,
  closeSampleReader,
  openMiniCart,
  addToast,
} from '../../store/slices/uiSlice';
import { addToCart } from '../../store/slices/cartSlice';
import Button from '../common/Button';
import './SampleReaderModal.css';

export default function SampleReaderModal() {
  const dispatch = useDispatch();
  const book = useSelector(selectSampleReaderBook);

  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [paperTheme, setPaperTheme] = useState('parchment'); // 'parchment' | 'white' | 'night'
  const [fontSize, setFontSize] = useState('normal'); // 'small' | 'normal' | 'large'

  // Reset page index when book changes
  useEffect(() => {
    setCurrentPageIndex(0);
  }, [book]);

  // Keyboard navigation for page turning
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!book) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        handleNextPage();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        handlePrevPage();
      } else if (e.key === 'Escape') {
        dispatch(closeSampleReader());
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  if (!book) return null;

  // Fallback sample pages if book has none
  const pages = book.samplePages && book.samplePages.length > 0
    ? book.samplePages
    : [
        {
          pageNumber: 1,
          chapter: 'Chapter 1: Opening Reflections',
          content: `${book.description}\n\n${book.detailedDescription || ''}`,
        },
        {
          pageNumber: 2,
          chapter: 'Chapter 2: The Core Thesis',
          content: `Knowledge is an ongoing conversation across centuries. In "${book.title}", ${book.author} crafts an enduring exploration that continues to inspire readers around the world. Order the full volume today to explore every chapter in exquisite print.`,
        },
      ];

  const currentPage = pages[currentPageIndex] || pages[0];
  const totalPages = pages.length;

  const handleNextPage = () => {
    if (currentPageIndex < totalPages - 1) {
      setCurrentPageIndex((prev) => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPageIndex > 0) {
      setCurrentPageIndex((prev) => prev - 1);
    }
  };

  const handleAddToCart = () => {
    dispatch(addToCart({ book, quantity: 1 }));
    dispatch(
      addToast({
        message: `Added "${book.title}" to reading bag!`,
        type: 'success',
      })
    );
    dispatch(closeSampleReader());
    dispatch(openMiniCart());
  };

  return (
    <div
      className="reader-overlay"
      onClick={() => dispatch(closeSampleReader())}
      role="dialog"
      aria-modal="true"
      aria-labelledby="reader-book-title"
    >
      <div
        className={`reader-container theme-${paperTheme} font-${fontSize}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Reader Top Controls Toolbar */}
        <header className="reader-toolbar">
          <div className="reader-meta-group">
            <span className="reader-badge">Sample Excerpt</span>
            <span id="reader-book-title" className="reader-title-label">
              {book.title}
            </span>
            <span className="reader-author-label">by {book.author}</span>
          </div>

          <div className="reader-options-group">
            {/* Font Size Selector */}
            <div className="font-size-controls" title="Adjust Font Size">
              <button
                type="button"
                className={`font-btn ${fontSize === 'small' ? 'active' : ''}`}
                onClick={() => setFontSize('small')}
                aria-label="Small font"
              >
                A-
              </button>
              <button
                type="button"
                className={`font-btn ${fontSize === 'normal' ? 'active' : ''}`}
                onClick={() => setFontSize('normal')}
                aria-label="Normal font"
              >
                A
              </button>
              <button
                type="button"
                className={`font-btn ${fontSize === 'large' ? 'active' : ''}`}
                onClick={() => setFontSize('large')}
                aria-label="Large font"
              >
                A+
              </button>
            </div>

            {/* Paper Theme Selector */}
            <div className="paper-theme-controls" title="Reading Background">
              <button
                type="button"
                className={`theme-btn theme-parchment-btn ${paperTheme === 'parchment' ? 'active' : ''}`}
                onClick={() => setPaperTheme('parchment')}
                aria-label="Parchment cream paper"
                title="Parchment"
              />
              <button
                type="button"
                className={`theme-btn theme-white-btn ${paperTheme === 'white' ? 'active' : ''}`}
                onClick={() => setPaperTheme('white')}
                aria-label="Clean white paper"
                title="White"
              />
              <button
                type="button"
                className={`theme-btn theme-night-btn ${paperTheme === 'night' ? 'active' : ''}`}
                onClick={() => setPaperTheme('night')}
                aria-label="Night reading mode"
                title="Night"
              />
            </div>

            {/* Close Button */}
            <button
              type="button"
              className="reader-close-btn"
              onClick={() => dispatch(closeSampleReader())}
              aria-label="Close sample reader"
            >
              ✕
            </button>
          </div>
        </header>

        {/* Reader Book Page Body */}
        <main className="reader-body">
          <div className="reader-page-paper">
            <div className="page-header-strip">
              <span className="page-header-title">{book.title}</span>
              <span className="page-header-chapter">{currentPage.chapter}</span>
            </div>

            <article className="page-text-content">
              {currentPage.content.split('\n\n').map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </article>

            <div className="page-footer-strip">
              <span className="page-footer-watermark">Athenaeum Reading Sanctuary</span>
              <span className="page-number-display">
                — Page {currentPage.pageNumber || currentPageIndex + 1} of {totalPages} —
              </span>
            </div>
          </div>
        </main>

        {/* Reader Bottom Navigation Bar */}
        <footer className="reader-footer-nav">
          <div className="reader-nav-controls">
            <button
              type="button"
              className="page-turn-btn"
              onClick={handlePrevPage}
              disabled={currentPageIndex === 0}
              aria-label="Previous sample page"
            >
              ‹ Previous Page
            </button>

            <div className="reader-progress-dots">
              {pages.map((p, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`progress-dot ${idx === currentPageIndex ? 'active' : ''}`}
                  onClick={() => setCurrentPageIndex(idx)}
                  aria-label={`Jump to page ${idx + 1}`}
                />
              ))}
            </div>

            <button
              type="button"
              className="page-turn-btn"
              onClick={handleNextPage}
              disabled={currentPageIndex === totalPages - 1}
              aria-label="Next sample page"
            >
              Next Page ›
            </button>
          </div>

          <div className="reader-order-prompt">
            <span className="reader-price-tag">
              Complete Hardcover Edition: <strong>${book.price.toFixed(2)}</strong>
            </span>
            <Button
              variant="amber"
              size="md"
              onClick={handleAddToCart}
              disabled={book.stock <= 0}
            >
              {book.stock <= 0 ? 'Out of Stock' : 'Add Full Book to Bag'}
            </Button>
          </div>
        </footer>
      </div>
    </div>
  );
}
