import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Drawer from '../common/Drawer';
import Button from '../common/Button';
import {
  selectCartItems,
  selectCartSummary,
  updateQuantity,
  removeFromCart,
  restoreCartItems,
} from '../../store/slices/cartSlice';
import {
  selectIsMiniCartOpen,
  closeMiniCart,
  addToast,
} from '../../store/slices/uiSlice';
import { formatCurrency } from '../../utils/formatters';
import BookCover from '../books/BookCover';
import './MiniCartDrawer.css';

export default function MiniCartDrawer() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const isOpen = useSelector(selectIsMiniCartOpen);
  const cartItems = useSelector(selectCartItems);
  const summary = useSelector(selectCartSummary);

  const handleClose = () => {
    dispatch(closeMiniCart());
  };

  const handleNavigate = (path) => {
    handleClose();
    navigate(path);
  };

  const handleRemove = (item) => {
    const previousItems = [...cartItems];
    dispatch(removeFromCart(item.id));
    dispatch(
      addToast({
        message: `Removed "${item.title}" from your cart`,
        type: 'info',
        action: {
          label: 'Undo',
          onClick: () => dispatch(restoreCartItems(previousItems)),
        },
      })
    );
  };

  const freeShippingPct = Math.min(
    100,
    Math.round((summary.subtotal / summary.freeShippingThreshold) * 100)
  );

  return (
    <Drawer
      isOpen={isOpen}
      onClose={handleClose}
      title={`Your Reading Bag (${cartItems.reduce((acc, i) => acc + i.quantity, 0)})`}
      position="right"
      width="440px"
    >
      <div className="mini-cart-container">
        {/* Free Shipping Progress Indicator */}
        <div className="shipping-progress-banner">
          {summary.isFreeShipping ? (
            <div className="shipping-unlocked">
              🎉 <strong>Free Express Shipping</strong> unlocked!
            </div>
          ) : (
            <div className="shipping-prompt">
              Add <strong>{formatCurrency(summary.amountUntilFreeShipping)}</strong> more for <strong>Free Express Shipping</strong>!
            </div>
          )}
          <div className="progress-track" role="progressbar" aria-valuenow={freeShippingPct} aria-valuemin="0" aria-valuemax="100">
            <div className="progress-fill" style={{ width: `${freeShippingPct}%` }} />
          </div>
        </div>

        {/* Items List or Empty State */}
        {cartItems.length === 0 ? (
          <div className="mini-cart-empty">
            <div className="empty-cart-icon">🛍️</div>
            <h4>Your Bag is Empty</h4>
            <p>Discover our curated collection of extraordinary literary and scientific works.</p>
            <Button
              variant="primary"
              size="md"
              onClick={() => handleNavigate('/books')}
            >
              Explore Books
            </Button>
          </div>
        ) : (
          <div className="mini-cart-items-list">
            {cartItems.map((item) => (
              <div key={item.id} className="mini-cart-row">
                <div className="mini-cart-thumb-wrap" style={{ width: '45px', minWidth: '45px', height: '65px' }}>
                  <BookCover book={item} size="sm" />
                </div>
                <div className="mini-cart-row-details">
                  <h5 className="mini-cart-item-title">{item.title}</h5>
                  <span className="mini-cart-item-author">{item.author}</span>
                  <div className="mini-cart-row-actions">
                    <div className="mini-stepper">
                      <button
                        type="button"
                        onClick={() =>
                          dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))
                        }
                        aria-label="Decrease quantity"
                      >
                        -
                      </button>
                      <span className="stepper-val">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() =>
                          dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))
                        }
                        disabled={item.quantity >= item.stock}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    <span className="mini-cart-item-price">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                    <button
                      type="button"
                      className="mini-cart-remove-btn"
                      onClick={() => handleRemove(item)}
                      title="Remove item"
                      aria-label="Remove item"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer Checkout Buttons */}
        {cartItems.length > 0 && (
          <div className="mini-cart-footer">
            <div className="mini-cart-subtotal-row">
              <span className="subtotal-label">Subtotal</span>
              <span className="subtotal-amount">{formatCurrency(summary.subtotal)}</span>
            </div>
            <p className="mini-cart-taxes-note">Taxes and shipping calculated at checkout.</p>
            <div className="mini-cart-buttons-group">
              <Button
                variant="secondary"
                size="md"
                fullWidth
                onClick={() => handleNavigate('/cart')}
              >
                View Full Cart
              </Button>
              <Button
                variant="primary"
                size="md"
                fullWidth
                onClick={() => handleNavigate('/checkout')}
              >
                Proceed to Checkout
              </Button>
            </div>
          </div>
        )}
      </div>
    </Drawer>
  );
}
