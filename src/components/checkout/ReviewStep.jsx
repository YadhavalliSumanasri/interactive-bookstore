import React from 'react';
import { useSelector } from 'react-redux';
import { selectCartItems, selectCartSummary } from '../../store/slices/cartSlice';
import Button from '../common/Button';
import BookCover from '../books/BookCover';
import { formatCurrency } from '../../utils/formatters';

export default function ReviewStep({
  shippingData,
  paymentData,
  isPlacingOrder,
  onPlaceOrder,
  onBack,
}) {
  const cartItems = useSelector(selectCartItems);
  const summary = useSelector(selectCartSummary);

  return (
    <div className="checkout-step-form">
      <h3 className="step-section-title">Review & Confirm Your Order</h3>
      <p className="step-section-desc">
        Please review your delivery destination and items before placing your order.
      </p>

      {/* Shipping details review card */}
      <div className="review-box">
        <div className="review-box-header">
          <h4>Delivery Address</h4>
        </div>
        <div className="review-box-body">
          <p><strong>{shippingData.fullName}</strong></p>
          <p>{shippingData.address}</p>
          <p>{shippingData.city}, {shippingData.state} {shippingData.zipCode}</p>
          <p>{shippingData.country}</p>
          <p>📞 {shippingData.phone} | ✉️ {shippingData.email}</p>
        </div>
      </div>

      {/* Payment details review card */}
      <div className="review-box">
        <div className="review-box-header">
          <h4>Payment Method</h4>
        </div>
        <div className="review-box-body">
          <p>💵 <strong>Cash on Delivery (COD)</strong> — Pay in cash or UPI/card when your order arrives</p>
        </div>
      </div>

      {/* Items List Review */}
      <div className="review-box">
        <div className="review-box-header">
          <h4>Items in Order ({cartItems.reduce((acc, i) => acc + i.quantity, 0)})</h4>
        </div>
        <div className="review-items-list">
          {cartItems.map((item) => (
            <div key={item.id} className="review-item-row">
              <BookCover book={item} size="sm" className="review-item-thumb" />
              <div className="review-item-info">
                <span className="review-item-title">{item.title}</span>
                <span className="review-item-meta">
                  Qty: {item.quantity} × {formatCurrency(item.price)}
                </span>
              </div>
              <span className="review-item-subtotal">
                {formatCurrency(item.price * item.quantity)}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="step-actions-row">
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={onBack}
          disabled={isPlacingOrder}
        >
          ← Back to Payment
        </Button>
        <Button
          type="button"
          variant="amber"
          size="lg"
          isLoading={isPlacingOrder}
          onClick={onPlaceOrder}
        >
          Place Order ({formatCurrency(summary.total)})
        </Button>
      </div>
    </div>
  );
}
