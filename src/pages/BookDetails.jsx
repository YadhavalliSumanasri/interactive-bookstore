import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { selectBookById, selectAllBooks, addReview } from '../store/slices/booksSlice';
import { addToCart } from '../store/slices/cartSlice';
import { toggleWishlist, selectIsInWishlist } from '../store/slices/wishlistSlice';
import { openMiniCart, openSampleReader, addToast } from '../store/slices/uiSlice';
import Breadcrumbs from '../components/common/Breadcrumbs';
import Rating from '../components/common/Rating';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import BookCover from '../components/books/BookCover';
import BookCarousel from '../components/books/BookCarousel';
import { formatCurrency, calculateDiscount } from '../utils/formatters';
import './BookDetails.css';

export default function BookDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const book = useSelector((state) => selectBookById(state, id));
  const allBooks = useSelector(selectAllBooks);
  const isWishlisted = useSelector((state) => selectIsInWishlist(state, id));

  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description'); // 'description' | 'details' | 'reviews'
  const [isExpanded, setIsExpanded] = useState(false);
  const [addedAnimate, setAddedAnimate] = useState(false);

  // New review form state
  const [reviewerName, setReviewerName] = useState('');
  const [reviewerRating, setReviewerRating] = useState(5);
  const [reviewerComment, setReviewerComment] = useState('');

  if (!book) {
    return (
      <div className="book-not-found container" role="status">
        <span className="not-found-icon">📚🔎</span>
        <h2>Volume Not Found</h2>
        <p>The manuscript or book edition you are seeking could not be found in our archives.</p>
        <Link to="/books">
          <Button variant="primary" size="md">
            Browse All Books
          </Button>
        </Link>
      </div>
    );
  }

  const discount = calculateDiscount(book.price, book.originalPrice);

  // Similar books in same category
  const similarBooks = allBooks
    .filter((b) => b.category === book.category && b.id !== book.id)
    .slice(0, 6);

  const handleAddToCart = () => {
    dispatch(addToCart({ book, quantity }));
    setAddedAnimate(true);
    dispatch(
      addToast({
        message: `Added ${quantity} × "${book.title}" to your reading bag!`,
        type: 'success',
      })
    );
    setTimeout(() => {
      setAddedAnimate(false);
      dispatch(openMiniCart());
    }, 400);
  };

  const handleBuyNow = () => {
    dispatch(addToCart({ book, quantity }));
    navigate('/checkout');
  };

  const handleToggleWishlist = () => {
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

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewerComment.trim()) {
      dispatch(addToast({ message: 'Please provide both your name and thoughts', type: 'error' }));
      return;
    }

    const review = {
      id: Date.now(),
      user: reviewerName.trim(),
      rating: reviewerRating,
      date: new Date().toISOString().split('T')[0],
      comment: reviewerComment.trim(),
    };

    dispatch(addReview({ bookId: book.id, review }));
    dispatch(addToast({ message: 'Thank you for your book review!', type: 'success' }));
    setReviewerName('');
    setReviewerComment('');
  };

  return (
    <div className="book-details-page container animate-fade-in">
      <Breadcrumbs
        items={[
          { label: 'Books', to: '/books' },
          { label: book.category, to: `/books?category=${book.category}` },
          { label: book.title },
        ]}
      />

      {/* Main Two-Column Layout */}
      <section className="details-hero-grid">
        {/* Left Column: Cover with Zoom Effect */}
        <div className="details-cover-column">
          <div className="details-cover-frame">
            <BookCover book={book} size="lg" className="details-main-img" />
            {discount > 0 && (
              <Badge variant="sale" size="md" className="details-discount-tag">
                {discount}% OFF
              </Badge>
            )}
            <button
              type="button"
              className={`details-wishlist-float ${isWishlisted ? 'is-active' : ''}`}
              onClick={handleToggleWishlist}
              title="Save to Wishlist"
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              {isWishlisted ? '♥' : '♡'}
            </button>
          </div>
          <button
            type="button"
            className="details-look-inside-trigger"
            onClick={() => dispatch(openSampleReader(book))}
          >
            📖 Look Inside (Read Sample Pages 1–3)
          </button>
        </div>

        {/* Right Column: Information & Sticky Purchase Panel */}
        <div className="details-info-column">
          <span className="details-category-pill">{book.category}</span>
          <h1 className="details-title">{book.title}</h1>
          <p className="details-author-line">
            Written by <strong>{book.author}</strong>
          </p>

          <div className="details-rating-banner">
            <Rating value={book.rating} reviewsCount={book.reviewsCount} size="md" />
            <span className="stock-status-badge in-stock">
              {book.stock > 0 ? `✓ In Stock (${book.stock} copies ready to dispatch)` : 'Out of Stock'}
            </span>
          </div>

          <div className="details-price-container">
            <span className="details-current-price">{formatCurrency(book.price)}</span>
            {book.originalPrice > book.price && (
              <span className="details-strike-price">
                {formatCurrency(book.originalPrice)}
              </span>
            )}
            {discount > 0 && (
              <span className="details-savings-text">
                Save {formatCurrency(book.originalPrice - book.price)} ({discount}%)
              </span>
            )}
          </div>

          {/* Short Synopsis with Read More Toggle */}
          <div className="details-synopsis">
            <p className="synopsis-paragraph">
              {isExpanded ? book.detailedDescription : book.description}
            </p>
            {book.detailedDescription && (
              <button
                type="button"
                className="synopsis-toggle-btn"
                onClick={() => setIsExpanded(!isExpanded)}
              >
                {isExpanded ? 'Show less ▲' : 'Read more synopsis ▼'}
              </button>
            )}
          </div>

          {/* Purchase Actions Box */}
          <div className="purchase-controls-box">
            <div className="quantity-select-row">
              <label htmlFor="quantity-stepper" className="quantity-label">
                Quantity:
              </label>
              <div className="quantity-stepper-widget" id="quantity-stepper">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="stepper-display">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(book.stock, q + 1))}
                  disabled={quantity >= book.stock}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
              <span className="max-stock-hint">Max {book.stock} units</span>
            </div>

            <div className="purchase-buttons-row">
              <Button
                variant="primary"
                size="lg"
                fullWidth
                disabled={book.stock <= 0}
                onClick={handleAddToCart}
                className={addedAnimate ? 'btn-pop' : ''}
              >
                {addedAnimate ? '✓ Added to Bag!' : 'Add to Reading Bag'}
              </Button>
              <Button
                variant="amber"
                size="lg"
                fullWidth
                disabled={book.stock <= 0}
                onClick={handleBuyNow}
              >
                Buy Now
              </Button>
            </div>
            <button
              type="button"
              className="details-sample-read-btn"
              onClick={() => dispatch(openSampleReader(book))}
            >
              📖 Preview First 3 Pages Free
            </button>
          </div>

          {/* Quick Trust Highlights */}
          <div className="details-perks-list">
            <div className="perk-item">
              <span>🚚</span>
              <span>Free standard delivery on orders over $50</span>
            </div>
            <div className="perk-item">
              <span>🛡️</span>
              <span>Authenticity & pristine print condition guaranteed</span>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Section: Description / Details / Reviews */}
      <section className="details-tabs-section">
        <div className="tabs-header-bar" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'description'}
            className={`tab-btn ${activeTab === 'description' ? 'active' : ''}`}
            onClick={() => setActiveTab('description')}
          >
            Editorial Description
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'details'}
            className={`tab-btn ${activeTab === 'details' ? 'active' : ''}`}
            onClick={() => setActiveTab('details')}
          >
            Volume Specifications
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'reviews'}
            className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
            onClick={() => setActiveTab('reviews')}
          >
            Reader Reviews ({book.reviews?.length || 0})
          </button>
        </div>

        <div className="tabs-content-body">
          {activeTab === 'description' && (
            <div className="tab-pane">
              <p className="tab-pane-text">{book.detailedDescription || book.description}</p>
              <p className="tab-pane-text">
                Published with high archival ink quality and acid-free binding paper, engineered
                for longevity in personal and institutional libraries.
              </p>
            </div>
          )}

          {activeTab === 'details' && (
            <div className="tab-pane">
              <table className="specs-table">
                <tbody>
                  <tr>
                    <th>Title</th>
                    <td>{book.title}</td>
                  </tr>
                  <tr>
                    <th>Author</th>
                    <td>{book.author}</td>
                  </tr>
                  <tr>
                    <th>Publisher</th>
                    <td>{book.publisher}</td>
                  </tr>
                  <tr>
                    <th>Publication Year</th>
                    <td>{book.publishedYear}</td>
                  </tr>
                  <tr>
                    <th>Format / Pages</th>
                    <td>Hardcover / {book.pages} pages</td>
                  </tr>
                  <tr>
                    <th>ISBN-13</th>
                    <td>{book.isbn}</td>
                  </tr>
                  <tr>
                    <th>Language</th>
                    <td>{book.language}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="tab-pane reviews-pane">
              <div className="reviews-summary-card">
                <div className="summary-score-box">
                  <span className="big-score">{book.rating}</span>
                  <Rating value={book.rating} showLabel={false} size="lg" />
                  <span className="reviews-total-tag">
                    Based on {book.reviewsCount} reader reviews
                  </span>
                </div>
              </div>

              {/* Add a Review Form */}
              <form onSubmit={handleReviewSubmit} className="add-review-form">
                <h4 className="form-subheading">Share Your Reflection</h4>
                <div className="form-grid-2">
                  <input
                    type="text"
                    placeholder="Your Name (e.g. Marcus Aurelius)"
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    className="input-field"
                    required
                  />
                  <div className="interactive-rating-field">
                    <span>Your Rating:</span>
                    <Rating
                      value={reviewerRating}
                      interactive
                      onChange={(r) => setReviewerRating(r)}
                      size="md"
                    />
                  </div>
                </div>
                <textarea
                  rows="3"
                  placeholder="What did you think of the author's argument, prose, or characters?"
                  value={reviewerComment}
                  onChange={(e) => setReviewerComment(e.target.value)}
                  className="input-field"
                  required
                />
                <Button type="submit" variant="primary" size="md">
                  Submit Review
                </Button>
              </form>

              {/* Existing Reviews List */}
              <div className="reviews-list">
                {book.reviews && book.reviews.length > 0 ? (
                  book.reviews.map((rev) => (
                    <div key={rev.id} className="review-card">
                      <div className="review-card-header">
                        <div className="review-author-info">
                          <span className="reviewer-avatar">
                            {rev.user ? rev.user[0].toUpperCase() : 'U'}
                          </span>
                          <div>
                            <strong>{rev.user}</strong>
                            <span className="review-date">{rev.date}</span>
                          </div>
                        </div>
                        <Rating value={rev.rating} showLabel={false} size="sm" />
                      </div>
                      <p className="review-text">{rev.comment}</p>
                    </div>
                  ))
                ) : (
                  <p className="no-reviews-text">Be the first to review this work!</p>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* "You May Also Like" Carousel */}
      {similarBooks.length > 0 && (
        <BookCarousel
          subtitle="Related Manuscripts"
          title="You May Also Like"
          books={similarBooks}
        />
      )}

      {/* Sticky Mobile Purchase Bar */}
      <div className="mobile-sticky-purchase-bar">
        <div className="mobile-price-summary">
          <span className="mobile-price-label">Price</span>
          <span className="mobile-price-amount">{formatCurrency(book.price)}</span>
        </div>
        <Button
          variant="primary"
          size="md"
          onClick={handleAddToCart}
          disabled={book.stock <= 0}
        >
          {book.stock <= 0 ? 'Out of Stock' : 'Add to Bag'}
        </Button>
      </div>
    </div>
  );
}
