import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  selectCartSummary,
  selectAppliedPromo,
  applyPromo,
  removePromo,
} from '../../store/slices/cartSlice';
import { addToast } from '../../store/slices/uiSlice';
import { formatCurrency } from '../../utils/formatters';
import { PROMO_CODES } from '../../data/books';
import './OrderSummaryCard.css';

export default function OrderSummaryCard({ showPromoInput = true, children }) {
  const dispatch = useDispatch();
  const summary = useSelector(selectCartSummary);
  const appliedPromo = useSelector(selectAppliedPromo);

  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');

  const handleApplyPromo = (e) => {
    e.preventDefault();
    setPromoError('');
    const code = promoInput.trim().toUpperCase();

    if (!code) {
      setPromoError('Please enter a coupon code');
      return;
    }

    if (!PROMO_CODES[code]) {
      setPromoError('Invalid coupon code. Try WELCOME10 or BOOKWORM20');
      return;
    }

    dispatch(applyPromo(code));
    dispatch(
      addToast({
        message: `Promo code "${code}" applied successfully!`,
        type: 'success',
      })
    );
    setPromoInput('');
  };

  const handleRemovePromo = () => {
    dispatch(removePromo());
    dispatch(addToast({ message: 'Promo code removed', type: 'info' }));
  };

  return (
    <div className="order-summary-card">
      <h3 className="order-summary-title">Order Summary</h3>

      <div className="summary-rows">
        <div className="summary-row">
          <span className="summary-label">Subtotal</span>
          <span className="summary-val">{formatCurrency(summary.subtotal)}</span>
        </div>

        {summary.discount > 0 && (
          <div className="summary-row discount-row">
            <span className="summary-label">Discount ({appliedPromo?.code})</span>
            <span className="summary-val">-{formatCurrency(summary.discount)}</span>
          </div>
        )}

        <div className="summary-row">
          <span className="summary-label">
            Shipping {summary.isFreeShipping && <span className="free-tag">FREE</span>}
          </span>
          <span className="summary-val">
            {summary.isFreeShipping ? '$0.00' : formatCurrency(summary.shipping)}
          </span>
        </div>

        <div className="summary-row">
          <span className="summary-label">Estimated Tax (8%)</span>
          <span className="summary-val">{formatCurrency(summary.tax)}</span>
        </div>

        <div className="summary-divider" />

        <div className="summary-row total-row">
          <span className="total-label">Total Amount</span>
          <span className="total-val">{formatCurrency(summary.total)}</span>
        </div>
      </div>

      {/* Promo Code Input */}
      {showPromoInput && (
        <div className="summary-promo-section">
          {appliedPromo ? (
            <div className="applied-promo-chip">
              <span className="promo-badge-text">🏷️ {appliedPromo.code} Applied</span>
              <button
                type="button"
                className="remove-promo-btn"
                onClick={handleRemovePromo}
                aria-label="Remove promo"
              >
                ✕
              </button>
            </div>
          ) : (
            <form onSubmit={handleApplyPromo} className="promo-form">
              <div className="promo-input-row">
                <input
                  type="text"
                  placeholder="Promo Code (e.g. WELCOME10)"
                  value={promoInput}
                  onChange={(e) => {
                    setPromoInput(e.target.value);
                    setPromoError('');
                  }}
                  className="promo-input"
                  aria-label="Enter promo code"
                />
                <button type="submit" className="promo-submit-btn">
                  Apply
                </button>
              </div>
              {promoError && <p className="promo-error-msg">{promoError}</p>}
            </form>
          )}
        </div>
      )}

      {children && <div className="summary-extra-actions">{children}</div>}

      <div className="summary-guarantee-box">
        <span>🔒 256-Bit SSL Encrypted Checkout</span>
        <span>📖 Guaranteed Satisfaction or 100% Refund</span>
      </div>
    </div>
  );
}
