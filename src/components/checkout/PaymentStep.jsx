import React, { useState } from 'react';
import Button from '../common/Button';

export default function PaymentStep({ data, onNext, onBack }) {
  const [method] = useState('cod');

  const handleSubmit = (e) => {
    e.preventDefault();
    onNext({
      paymentMethod: 'cod',
    });
  };

  return (
    <form onSubmit={handleSubmit} className="checkout-step-form">
      <h3 className="step-section-title">Payment Method</h3>
      <p className="step-section-desc">Select how you would like to pay for your books.</p>

      <div className="payment-options-grid">
        <label className="payment-option-card selected">
          <input
            type="radio"
            name="paymentMethod"
            value="cod"
            checked={true}
            readOnly
          />
          <div className="option-content">
            <span className="option-icon">💵</span>
            <div className="option-text">
              <strong>Cash on Delivery (COD)</strong>
              <span>Pay in cash or UPI/card when your order arrives</span>
            </div>
          </div>
        </label>
      </div>

      <div className="payment-note-box" style={{ marginTop: 'var(--space-4)', padding: 'var(--space-4)', background: 'var(--color-bg-card)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
        <p style={{ margin: 0, color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)', lineHeight: 1.6 }}>
          ✨ <strong>Cash on Delivery Available:</strong> You can inspect the books upon courier arrival before paying. No advance deposit or card details required.
        </p>
      </div>

      <div className="step-actions-row">
        <Button type="button" variant="outline" size="lg" onClick={onBack}>
          ← Back to Shipping
        </Button>
        <Button type="submit" variant="primary" size="lg">
          Review Order →
        </Button>
      </div>
    </form>
  );
}
