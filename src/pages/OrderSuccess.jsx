import React, { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { selectCurrentOrder, selectOrderById, cancelOrder, selectCanCancel } from '../store/slices/orderSlice';
import { addToast } from '../store/slices/uiSlice';
import Button from '../components/common/Button';
import BookCover from '../components/books/BookCover';
import OrderStatusBadge from '../components/orders/OrderStatusBadge';
import CancelOrderModal from '../components/orders/CancelOrderModal';
import { formatCurrency } from '../utils/formatters';
import confetti from 'canvas-confetti';
import './OrderSuccess.css';

export default function OrderSuccess() {
  const dispatch = useDispatch();
  const initialCurrentOrder = useSelector(selectCurrentOrder);
  const liveOrder = useSelector((state) =>
    initialCurrentOrder ? selectOrderById(state, initialCurrentOrder.id) : null
  );

  const order = liveOrder || initialCurrentOrder;
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);

  // Trigger celebration confetti on mount
  useEffect(() => {
    if (order && order.status !== 'cancelled') {
      try {
        confetti({
          particleCount: 90,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#1b3b36', '#d97706', '#8b5a2b', '#10b981'],
        });
      } catch (e) {
        // Fallback gracefully
      }
    }
  }, [order?.id]);

  if (!order) {
    return <Navigate to="/books" replace />;
  }

  const canCancel = selectCanCancel(order);

  const handleConfirmCancel = ({ orderId, reason }) => {
    dispatch(cancelOrder({ orderId, reason }));
    dispatch(
      addToast({
        message: `Order #${orderId} cancelled. Refund will be processed in 5-7 days.`,
        type: 'success',
      })
    );
    setIsCancelModalOpen(false);
  };

  return (
    <div className="order-success-page container animate-fade-in">
      <div className={`order-success-card ${order.status === 'cancelled' ? 'is-cancelled' : ''}`}>
        <div className="success-badge-icon">
          {order.status === 'cancelled' ? '✕' : '✓'}
        </div>
        <span className="success-eyebrow">
          {order.status === 'cancelled' ? 'Order Cancelled' : 'Order Confirmed'}
        </span>
        <h1 className="success-title">
          {order.status === 'cancelled' ? 'This Order Was Cancelled' : 'Thank You for Your Order!'}
        </h1>
        <div className="order-number-banner" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
          <span>Order Reference: <strong>#{order.id}</strong></span>
          <OrderStatusBadge status={order.status} />
        </div>

        <p className="success-message">
          {order.status === 'cancelled'
            ? `Your order #${order.id} has been cancelled (${order.cancelReason || 'Customer requested'}). The items were restored to the library collection.`
            : `We have received your order and our archivists are preparing your books for dispatch. A confirmation notice has been sent to ${order.shippingAddress?.email || 'your email'}.`}
        </p>

        {/* Cancellation banner / link */}
        {canCancel && (
          <div
            className="cancel-order-strip"
            style={{
              margin: 'var(--space-4) 0',
              padding: '12px 16px',
              backgroundColor: 'rgba(217, 119, 6, 0.08)',
              border: '1px solid rgba(217, 119, 6, 0.25)',
              borderRadius: 'var(--radius-md)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
            }}
          >
            <div style={{ textAlign: 'left' }}>
              <span style={{ fontWeight: 600, color: 'var(--color-text-main)', fontSize: 'var(--font-size-sm)' }}>
                Need to make changes?
              </span>
              <p style={{ margin: '2px 0 0 0', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>
                You can cancel until the order is processed.
              </p>
            </div>
            <button
              type="button"
              className="cancel-order-link-btn"
              onClick={() => setIsCancelModalOpen(true)}
              style={{
                background: 'none',
                border: '1px solid var(--color-error)',
                color: 'var(--color-error)',
                padding: '6px 14px',
                borderRadius: 'var(--radius-full)',
                fontSize: 'var(--font-size-xs)',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Cancel order
            </button>
          </div>
        )}

        {/* Estimated Delivery Strip */}
        {order.status !== 'cancelled' && (
          <div className="delivery-estimate-strip">
            <div className="estimate-icon">📅</div>
            <div className="estimate-info">
              <span className="estimate-label">Estimated Delivery Date</span>
              <span className="estimate-date">{order.estimatedDelivery}</span>
            </div>
            <span className="estimate-status-pill">Processing Express</span>
          </div>
        )}

        {/* Summary Grid */}
        <div className="success-details-grid">
          {/* Shipping Address */}
          <div className="success-details-col">
            <h4 className="details-col-title">Destination Address</h4>
            <p><strong>{order.shippingAddress?.fullName}</strong></p>
            <p>{order.shippingAddress?.address}</p>
            <p>
              {order.shippingAddress?.city}, {order.shippingAddress?.state}{' '}
              {order.shippingAddress?.zipCode}
            </p>
            <p>{order.shippingAddress?.country}</p>
          </div>

          {/* Payment Method */}
          <div className="success-details-col">
            <h4 className="details-col-title">Payment Info</h4>
            <p>Method: <strong>Cash on Delivery (COD)</strong></p>
            <p>Status: <span className={order.status === 'cancelled' ? 'text-danger' : 'text-success'}>
              {order.status === 'cancelled' ? 'Cancelled' : 'Pay Upon Delivery'}
            </span></p>
          </div>
        </div>

        {/* Items Ordered List */}
        <div className="ordered-items-box">
          <h4 className="details-col-title">Volumes in this Package ({order.items?.length})</h4>
          <div className="ordered-items-list">
            {order.items?.map((item) => (
              <div key={item.bookId || item.id} className="ordered-item-row">
                <BookCover book={item} size="sm" className="ordered-item-img" />
                <div className="ordered-item-details">
                  <span className="ordered-item-title">{item.title}</span>
                  <span className="ordered-item-author">by {item.author}</span>
                  <span className="ordered-item-qty">Qty: {item.qty || item.quantity}</span>
                </div>
                <span className="ordered-item-price">
                  {formatCurrency(item.price * (item.qty || item.quantity))}
                </span>
              </div>
            ))}
          </div>

          <div className="ordered-total-bar">
            <span>Total Amount</span>
            <span className="ordered-grand-total">
              {formatCurrency(order.totals?.total ?? order.summary?.total)}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="success-actions-row">
          <Link to="/books">
            <Button variant="primary" size="lg">
              Continue Shopping →
            </Button>
          </Link>
          <Link to="/orders">
            <Button variant="outline" size="lg">
              View Order History
            </Button>
          </Link>
        </div>
      </div>

      <CancelOrderModal
        isOpen={isCancelModalOpen}
        onClose={() => setIsCancelModalOpen(false)}
        order={order}
        onConfirmCancel={handleConfirmCancel}
      />
    </div>
  );
}
