import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
  selectWishlistItems,
  removeFromWishlist,
  clearWishlist,
} from '../store/slices/wishlistSlice';
import { addToCart } from '../store/slices/cartSlice';
import { openMiniCart, addToast } from '../store/slices/uiSlice';
import Breadcrumbs from '../components/common/Breadcrumbs';
import Button from '../components/common/Button';
import Rating from '../components/common/Rating';
import BookCover from '../components/books/BookCover';
import { formatCurrency } from '../utils/formatters';
import './Wishlist.css';

export default function Wishlist() {
  const dispatch = useDispatch();
  const wishlistItems = useSelector(selectWishlistItems);

  const handleAddToCart = (book) => {
    dispatch(addToCart({ book, quantity: 1 }));
    dispatch(
      addToast({
        message: `Added "${book.title}" to reading bag!`,
        type: 'success',
      })
    );
    dispatch(openMiniCart());
  };

  const handleRemove = (book) => {
    dispatch(removeFromWishlist(book.id));
    dispatch(
      addToast({
        message: `Removed "${book.title}" from saved wishlist`,
        type: 'info',
      })
    );
  };

  return (
    <div className="wishlist-page container animate-fade-in">
      <Breadcrumbs items={[{ label: 'Saved Wishlist' }]} />

      <div className="wishlist-top-row">
        <div>
          <h1 className="wishlist-title">Saved Wishlist ({wishlistItems.length})</h1>
          <p className="wishlist-subtitle">
            Volumes and manuscripts you have earmarked for future reading.
          </p>
        </div>
        {wishlistItems.length > 0 && (
          <button
            type="button"
            className="clear-wishlist-btn"
            onClick={() => dispatch(clearWishlist())}
          >
            Clear All
          </button>
        )}
      </div>

      {wishlistItems.length === 0 ? (
        <div className="wishlist-empty-card">
          <div className="empty-heart-icon">♡📚</div>
          <h2>Your Wishlist is Empty</h2>
          <p>Tap the heart icon on any book cover to save it for future discovery and reading.</p>
          <Link to="/books">
            <Button variant="primary" size="lg">
              Explore Literary Works →
            </Button>
          </Link>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlistItems.map((book) => (
            <div key={book.id} className="wishlist-book-card">
              <div className="wishlist-cover-box">
                <Link to={`/books/${book.id}`} aria-label={book.title}>
                  <BookCover book={book} size="md" />
                </Link>
                <button
                  type="button"
                  className="wishlist-remove-float"
                  onClick={() => handleRemove(book)}
                  title="Remove from wishlist"
                  aria-label="Remove"
                >
                  ✕
                </button>
              </div>

              <div className="wishlist-content">
                <span className="wishlist-book-cat">{book.category}</span>
                <h3 className="wishlist-book-title">
                  <Link to={`/books/${book.id}`}>{book.title}</Link>
                </h3>
                <span className="wishlist-book-author">by {book.author}</span>

                <div className="wishlist-rating-row">
                  <Rating value={book.rating} reviewsCount={book.reviewsCount} size="sm" />
                </div>

                <div className="wishlist-bottom-row">
                  <span className="wishlist-price">{formatCurrency(book.price)}</span>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleAddToCart(book)}
                    disabled={book.stock <= 0}
                  >
                    {book.stock <= 0 ? 'Out of Stock' : 'Add to Bag'}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
