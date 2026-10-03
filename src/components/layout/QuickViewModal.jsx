import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Modal from '../common/Modal';
import Button from '../common/Button';
import Badge from '../common/Badge';
import Rating from '../common/Rating';
import BookCover from '../books/BookCover';
import { selectQuickViewBook, closeQuickView, openMiniCart, openSampleReader, addToast } from '../../store/slices/uiSlice';
import { addToCart } from '../../store/slices/cartSlice';
import { toggleWishlist, selectIsInWishlist } from '../../store/slices/wishlistSlice';
import { formatCurrency, calculateDiscount } from '../../utils/formatters';
import './QuickViewModal.css';

export default function QuickViewModal() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const book = useSelector(selectQuickViewBook);
  const isWishlisted = useSelector((state) =>
    book ? selectIsInWishlist(state, book.id) : false
  );

  const [quantity, setQuantity] = useState(1);
  const [addedAnimation, setAddedAnimation] = useState(false);

  if (!book) return null;

  const discount = calculateDiscount(book.price, book.originalPrice);

  const handleAddToCart = () => {
    dispatch(addToCart({ book, quantity }));
    setAddedAnimation(true);
    dispatch(
      addToast({
        message: `Added ${quantity} × "${book.title}" to cart!`,
        type: 'success',
      })
    );
    setTimeout(() => {
      setAddedAnimation(false);
      dispatch(closeQuickView());
      dispatch(openMiniCart());
    }, 450);
  };

  const handleGoToDetails = () => {
    dispatch(closeQuickView());
    navigate(`/books/${book.id}`);
  };

  return (
    <Modal
      isOpen={!!book}
      onClose={() => dispatch(closeQuickView())}
      title="Quick Book Preview"
      size="lg"
    >
      <div className="quickview-grid">
        <div className="quickview-cover-box">
          <BookCover book={book} size="md" className="quickview-cover" />
          {discount > 0 && (
            <Badge variant="sale" className="quickview-discount-badge">
              {discount}% OFF
            </Badge>
          )}
          <button
            type="button"
            className="quickview-sample-btn"
            onClick={() => dispatch(openSampleReader(book))}
            title="Read 2-3 sample pages"
          >
            📖 Look Inside (Pages 1–3)
          </button>
        </div>

        <div className="quickview-info">
          <span className="quickview-category">{book.category}</span>
          <h2 className="quickview-title">{book.title}</h2>
          <p className="quickview-author">by <strong>{book.author}</strong></p>

          <div className="quickview-rating-row">
            <Rating value={book.rating} reviewsCount={book.reviewsCount} />
            <span className="quickview-stock-tag">
              {book.stock > 0 ? `In Stock (${book.stock} left)` : 'Out of Stock'}
            </span>
          </div>

          <div className="quickview-price-row">
            <span className="quickview-current-price">{formatCurrency(book.price)}</span>
            {book.originalPrice > book.price && (
              <span className="quickview-original-price">
                {formatCurrency(book.originalPrice)}
              </span>
            )}
          </div>

          <p className="quickview-description">{book.description}</p>

          <div className="quickview-specs-preview">
            <span><strong>Pages:</strong> {book.pages}</span>
            <span>•</span>
            <span><strong>Year:</strong> {book.publishedYear}</span>
            <span>•</span>
            <span><strong>Publisher:</strong> {book.publisher}</span>
          </div>

          {/* Stepper and Actions */}
          <div className="quickview-actions">
            <div className="quickview-stepper">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                -
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(book.stock, q + 1))}
                disabled={quantity >= book.stock}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <Button
              variant="primary"
              size="md"
              fullWidth
              onClick={handleAddToCart}
              disabled={book.stock <= 0}
              className={addedAnimation ? 'btn-pop' : ''}
            >
              {addedAnimation ? '✓ Added!' : 'Add to Cart'}
            </Button>

            <button
              type="button"
              className={`quickview-wishlist-btn ${isWishlisted ? 'active' : ''}`}
              onClick={() => dispatch(toggleWishlist(book))}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              title="Save to Wishlist"
            >
              {isWishlisted ? '♥' : '♡'}
            </button>
          </div>

          <button
            type="button"
            className="quickview-full-link"
            onClick={handleGoToDetails}
          >
            View Complete Details & Reviews →
          </button>
        </div>
      </div>
    </Modal>
  );
}
