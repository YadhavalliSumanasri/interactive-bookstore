import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../../store/slices/cartSlice';
import { toggleWishlist, selectIsInWishlist } from '../../store/slices/wishlistSlice';
import { openQuickView, openSampleReader, openMiniCart, addToast } from '../../store/slices/uiSlice';
import BookCover from './BookCover';
import Badge from '../common/Badge';
import Rating from '../common/Rating';
import { formatCurrency, calculateDiscount } from '../../utils/formatters';
import './BookCard.css';

export default function BookCard({ book, viewMode = 'grid' }) {
  const dispatch = useDispatch();
  const isWishlisted = useSelector((state) => selectIsInWishlist(state, book.id));
  const [isAdding, setIsAdding] = useState(false);

  const discount = calculateDiscount(book.price, book.originalPrice);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsAdding(true);
    dispatch(addToCart({ book, quantity: 1 }));
    dispatch(
      addToast({
        message: `Added "${book.title}" to cart`,
        type: 'success',
      })
    );
    setTimeout(() => {
      setIsAdding(false);
      dispatch(openMiniCart());
    }, 350);
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(openQuickView(book));
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleWishlist(book));
    dispatch(
      addToast({
        message: isWishlisted
          ? `Removed "${book.title}" from wishlist`
          : `Saved "${book.title}" to wishlist!`,
        type: isWishlisted ? 'info' : 'success',
      })
    );
  };

  return (
    <article
      className={`book-card book-card-${viewMode}`}
      aria-labelledby={`book-title-${book.id}`}
    >
      <div className="book-card-inner">
        {/* Cover Container */}
        <div className="book-cover-container">
          <Link to={`/books/${book.id}`} className="book-cover-link" aria-label={`View details for ${book.title}`}>
            <BookCover book={book} size={viewMode === 'list' ? 'sm' : 'md'} />
          </Link>

          {/* Badges Overlay (kept strictly inside cover, never covering title area) */}
          <div className="book-badges-overlay">
            {discount > 0 && (
              <Badge variant="sale" size="sm">
                {discount}% OFF
              </Badge>
            )}
            {book.badge && (
              <Badge
                variant={
                  book.badge === 'Low Stock'
                    ? 'stock'
                    : book.badge === 'New'
                    ? 'new'
                    : 'default'
                }
                size="sm"
              >
                {book.badge}
              </Badge>
            )}
          </div>

          {/* Quick Action Overlay (Desktop Hover & Keyboard Focus) */}
          <div className="book-quick-overlay">
            <button
              type="button"
              className="quick-action-btn quick-view-btn"
              onClick={handleQuickView}
              title="Quick preview"
              aria-label="Quick Preview"
            >
              👁 Quick Look
            </button>
            <button
              type="button"
              className="quick-action-btn read-sample-btn"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                dispatch(openSampleReader(book));
              }}
              title="Read free sample pages"
              aria-label="Read Sample"
            >
              📖 Look Inside
            </button>
          </div>

          {/* Single Quick view icon button always visible on touch devices */}
          <button
            type="button"
            className="quick-action-touch-btn"
            onClick={handleQuickView}
            title="Quick view"
            aria-label={`Quick view ${book.title}`}
          >
            👁
          </button>

          {/* Wishlist Button */}
          <button
            type="button"
            className={`book-wishlist-trigger ${isWishlisted ? 'is-active' : ''}`}
            onClick={handleToggleWishlist}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            title="Wishlist"
          >
            {isWishlisted ? '♥' : '♡'}
          </button>
        </div>

        {/* Book Content / Info */}
        <div className="book-info-container">
          <span className="book-category-tag">{book.category}</span>
          <h3 id={`book-title-${book.id}`} className="book-title">
            <Link to={`/books/${book.id}`}>{book.title}</Link>
          </h3>
          <p className="book-author">by {book.author}</p>

          <div className="book-rating-row">
            <Rating value={book.rating} reviewsCount={book.reviewsCount} size="sm" />
          </div>

          {viewMode === 'list' && (
            <p className="book-list-description">{book.description}</p>
          )}

          <div className="book-bottom-row">
            <div className="book-pricing-box">
              <span className="book-current-price">{formatCurrency(book.price)}</span>
              {book.originalPrice > book.price && (
                <span className="book-strike-price">
                  {formatCurrency(book.originalPrice)}
                </span>
              )}
            </div>

            <button
              type="button"
              className={`book-add-cart-btn ${isAdding ? 'adding' : ''}`}
              onClick={handleAddToCart}
              disabled={book.stock <= 0 || isAdding}
              aria-label={`Add ${book.title} to cart`}
            >
              {book.stock <= 0 ? 'Out of Stock' : isAdding ? '✓ Added' : 'Add +'}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
