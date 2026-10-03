import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
  selectCartItems,
  selectSavedItems,
  selectCartSummary,
  clearCart,
  moveToCart,
  removeFromSaved,
} from '../store/slices/cartSlice';
import { addToast } from '../store/slices/uiSlice';
import CartItem from '../components/cart/CartItem';
import OrderSummaryCard from '../components/checkout/OrderSummaryCard';
import Breadcrumbs from '../components/common/Breadcrumbs';
import Button from '../components/common/Button';
import BookCover from '../components/books/BookCover';
import { formatCurrency } from '../utils/formatters';
import './Cart.css';

export default function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector(selectCartItems);
  const savedItems = useSelector(selectSavedItems);
  const summary = useSelector(selectCartSummary);

  const handleClearCart = () => {
    if (window.confirm('Are you sure you want to empty your entire bag?')) {
      dispatch(clearCart());
      dispatch(addToast({ message: 'Shopping bag cleared', type: 'info' }));
    }
  };

  const handleProceedToCheckout = () => {
    navigate('/checkout');
  };

  const freeShippingPct = Math.min(
    100,
    Math.round((summary.subtotal / summary.freeShippingThreshold) * 100)
  );

  return (
    <div className="cart-page container animate-fade-in">
      <Breadcrumbs items={[{ label: 'Reading Bag' }]} />

      <div className="cart-title-row">
        <h1 className="cart-page-title">
          Your Reading Bag ({cartItems.reduce((acc, i) => acc + i.quantity, 0)})
        </h1>
        {cartItems.length > 0 && (
          <button
            type="button"
            className="clear-bag-btn"
            onClick={handleClearCart}
          >
            Empty Entire Bag
          </button>
        )}
      </div>

      {cartItems.length === 0 ? (
        <div className="cart-empty-state">
          <div className="empty-bag-illustration">🛍️📚</div>
          <h2>Your bag is currently empty</h2>
          <p>
            You haven't added any books yet. Explore our timeless collections and fill your shelves
            with knowledge.
          </p>
          <Link to="/books">
            <Button variant="primary" size="lg">
              Explore Literary Catalog →
            </Button>
          </Link>
        </div>
      ) : (
        <div className="cart-layout-grid">
          {/* Main Items Column */}
          <div className="cart-items-column">
            {/* Free Shipping Progress Box */}
            <div className="cart-shipping-incentive">
              <div className="shipping-incentive-header">
                {summary.isFreeShipping ? (
                  <span>🎉 <strong>Free Express Shipping</strong> unlocked!</span>
                ) : (
                  <span>
                    Add <strong>{formatCurrency(summary.amountUntilFreeShipping)}</strong> more to receive <strong>Free Express Shipping</strong>!
                  </span>
                )}
                <span>{freeShippingPct}%</span>
              </div>
              <div className="shipping-progress-track">
                <div
                  className="shipping-progress-bar"
                  style={{ width: `${freeShippingPct}%` }}
                />
              </div>
            </div>

            {/* List of items */}
            <div className="cart-items-stack">
              {cartItems.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>

            <div className="cart-continue-strip">
              <Link to="/books" className="continue-shopping-link">
                ← Continue Browsing Books
              </Link>
            </div>
          </div>

          {/* Sticky Summary Column */}
          <div className="cart-summary-column">
            <OrderSummaryCard>
              <Button
                variant="amber"
                size="lg"
                fullWidth
                onClick={handleProceedToCheckout}
              >
                Proceed to Checkout →
              </Button>
            </OrderSummaryCard>
          </div>
        </div>
      )}

      {/* Saved for Later Section */}
      {savedItems.length > 0 && (
        <section className="saved-for-later-section">
          <h2 className="saved-section-title">Saved for Later ({savedItems.length})</h2>
          <div className="saved-items-grid">
            {savedItems.map((item) => (
              <div key={item.id} className="saved-item-card">
                <div className="saved-item-cover-wrap" style={{ width: '60px', minWidth: '60px', height: '90px' }}>
                  <BookCover book={item} size="sm" />
                </div>
                <div className="saved-item-info">
                  <h4 className="saved-item-title">{item.title}</h4>
                  <span className="saved-item-author">by {item.author}</span>
                  <span className="saved-item-price">{formatCurrency(item.price)}</span>
                  <div className="saved-item-actions">
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => {
                        dispatch(moveToCart(item.id));
                        dispatch(addToast({ message: `Moved "${item.title}" to bag`, type: 'success' }));
                      }}
                    >
                      Move to Bag
                    </Button>
                    <button
                      type="button"
                      className="saved-remove-btn"
                      onClick={() => dispatch(removeFromSaved(item.id))}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
