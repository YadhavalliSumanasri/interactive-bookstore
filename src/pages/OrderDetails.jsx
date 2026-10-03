import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
  selectOrderById,
  cancelOrder,
  cancelOrderItem,
  selectCanCancel,
} from '../store/slices/orderSlice';
import { addToCart } from '../store/slices/cartSlice';
import { addToast } from '../store/slices/uiSlice';
import Breadcrumbs from '../components/common/Breadcrumbs';
import Button from '../components/common/Button';
import BookCover from '../components/books/BookCover';
import OrderStatusBadge from '../components/orders/OrderStatusBadge';
import CancelOrderModal from '../components/orders/CancelOrderModal';
import { formatCurrency, formatDate } from '../utils/formatters';
import './OrderDetails.css';

export default function OrderDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const order = useSelector((state) => selectOrderById(state, id));

  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [itemToCancel, setItemToCancel] = useState(null);

  if (!order) {
    return (
      <div className="order-details-page container animate-fade-in">
        <Breadcrumbs items={[{ label: 'Orders', to: '/orders' }, { label: 'Not Found' }]} />
        <div className="order-not-found-card">
          <h2>Order Not Found</h2>
          <p>We could not find any order with reference #{id}.</p>
          <Link to="/orders">
            <Button variant="primary" size="md">
              ← Return to Orders
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const isCancellable = selectCanCancel(order);
  const isShippedOrDelivered = order.status === 'shipped' || order.status === 'delivered';
  const isCancelled = order.status === 'cancelled';

  const handleOpenCancelOrder = () => {
    setItemToCancel(null);
    setCancelModalOpen(true);
  };

  const handleOpenCancelItem = (item) => {
    setItemToCancel(item);
    setCancelModalOpen(true);
  };

  const handleConfirmCancel = ({ orderId, reason, itemToCancel: item }) => {
    if (item) {
      dispatch(cancelOrderItem({ orderId, bookId: item.bookId || item.id, reason }));
      dispatch(
        addToast({
          message: `Item "${item.title}" cancelled from order #${orderId}`,
          type: 'info',
        })
      );
    } else {
      dispatch(cancelOrder({ orderId, reason }));
      dispatch(
        addToast({
          message: `Order #${orderId} cancelled. Refund will be processed in 5-7 days.`,
          type: 'success',
        })
      );
    }
    setCancelModalOpen(false);
  };

  const handleReorder = () => {
    if (!order.items || order.items.length === 0) return;

    order.items.forEach((item) => {
      dispatch(
        addToCart({
          book: {
            id: item.bookId || item.id,
            title: item.title,
            author: item.author,
            price: item.price,
            stock: 99,
            coverUrl: item.coverUrl,
            coverImage: item.coverUrl || item.coverImage,
            category: item.category,
          },
          quantity: item.qty || item.quantity || 1,
        })
      );
    });

    dispatch(
      addToast({
        message: `Added items from Order #${order.id} back to your cart`,
        type: 'success',
      })
    );

    navigate('/cart');
  };

  // Stepper timeline configuration
  const STANDARD_STEPS = [
    { key: 'placed', label: 'Placed' },
    { key: 'processing', label: 'Processing' },
    { key: 'shipped', label: 'Shipped' },
    { key: 'delivered', label: 'Delivered' },
  ];

  const getStepIndex = (status) => {
    switch (status) {
      case 'placed':
        return 0;
      case 'processing':
        return 1;
      case 'shipped':
        return 2;
      case 'delivered':
        return 3;
      default:
        return 0;
    }
  };

  const currentStepIdx = getStepIndex(order.status);

  return (
    <div className="order-details-page container animate-fade-in">
      <Breadcrumbs
        items={[
          { label: 'Account' },
          { label: 'Orders', to: '/orders' },
          { label: `#${order.id}` },
        ]}
      />

      {/* Header */}
      <div className="order-details-header">
        <div>
          <div className="order-header-badges">
            <h1 className="order-details-title">Order #{order.id}</h1>
            <OrderStatusBadge status={order.status} />
          </div>
          <p className="order-placed-timestamp">
            Placed on {formatDate(order.placedAt || order.createdAt)} •{' '}
            {order.items?.length || 0} item(s)
          </p>
        </div>

        <div className="order-header-actions">
          {isCancellable && (
            <button
              type="button"
              className="details-cancel-btn"
              onClick={handleOpenCancelOrder}
              aria-label={`Cancel order ${order.id}`}
            >
              Cancel order
            </button>
          )}

          {isShippedOrDelivered && (
            <button
              type="button"
              className="details-cancel-btn is-disabled"
              disabled
              title="This order has already shipped and can't be cancelled."
              aria-label="This order has already shipped and can't be cancelled."
            >
              Cancel order
            </button>
          )}

          <button
            type="button"
            className="details-reorder-btn"
            onClick={handleReorder}
            aria-label="Reorder items from this order"
          >
            🔄 Reorder
          </button>
        </div>
      </div>

      {/* Status Timeline / Stepper */}
      <div className="order-stepper-card">
        <h3 className="stepper-title">Order Tracking Timeline</h3>

        {isCancelled ? (
          <div className="cancelled-stepper-view">
            <div className="stepper-node completed">
              <span className="node-icon">✓</span>
              <span className="node-label">Placed</span>
              <span className="node-date">{formatDate(order.placedAt || order.createdAt)}</span>
            </div>
            <div className="stepper-line cancelled" />
            <div className="stepper-node cancelled">
              <span className="node-icon">✕</span>
              <span className="node-label">Cancelled</span>
              <span className="node-date">{formatDate(order.cancelledAt)}</span>
            </div>
            <p className="cancellation-reason-callout">
              <strong>Cancellation Reason:</strong> {order.cancelReason || 'Customer requested'}
            </p>
          </div>
        ) : (
          <div className="order-stepper-track">
            {STANDARD_STEPS.map((step, idx) => {
              const isPast = currentStepIdx > idx;
              const isCurrent = currentStepIdx === idx;
              const isPending = currentStepIdx < idx;

              return (
                <React.Fragment key={step.key}>
                  <div
                    className={`stepper-node ${isPast ? 'completed' : ''} ${
                      isCurrent ? 'active' : ''
                    } ${isPending ? 'pending' : ''}`}
                  >
                    <span className="node-icon">{isPast ? '✓' : idx + 1}</span>
                    <span className="node-label">{step.label}</span>
                  </div>
                  {idx < STANDARD_STEPS.length - 1 && (
                    <div className={`stepper-line ${currentStepIdx > idx ? 'completed' : ''}`} />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        )}
      </div>

      {/* Main Grid: Items and Summary */}
      <div className="order-details-grid">
        <div className="details-main-col">
          {/* Items List */}
          <div className="details-section-card">
            <h3 className="section-card-title">Volumes in this Package ({order.items?.length})</h3>

            <div className="details-items-list">
              {order.items?.map((item) => (
                <div key={item.bookId || item.id} className="details-item-row">
                  <div className="details-item-cover">
                    <BookCover book={item} size="sm" />
                  </div>
                  <div className="details-item-info">
                    <Link to={`/books/${item.bookId || item.id}`} className="details-item-title">
                      {item.title}
                    </Link>
                    <span className="details-item-author">by {item.author}</span>
                    <span className="details-item-qty">
                      Qty: {item.qty || item.quantity} × {formatCurrency(item.price)}
                    </span>
                  </div>

                  <div className="details-item-end">
                    <span className="details-item-subtotal">
                      {formatCurrency(item.price * (item.qty || item.quantity))}
                    </span>

                    {/* Optional: Cancel Single Item when order is cancellable and multiple items exist */}
                    {isCancellable && order.items.length > 1 && (
                      <button
                        type="button"
                        className="cancel-item-btn"
                        onClick={() => handleOpenCancelItem(item)}
                        title="Cancel this item"
                        aria-label={`Cancel item ${item.title}`}
                      >
                        Cancel item
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Status History Audit Log */}
          {order.statusHistory && order.statusHistory.length > 0 && (
            <div className="details-section-card">
              <h3 className="section-card-title">Status History</h3>
              <div className="history-entries-list">
                {order.statusHistory.map((hist, idx) => (
                  <div key={idx} className="history-entry-row">
                    <span className="entry-dot" />
                    <div className="entry-info">
                      <span className="entry-status">{hist.status.toUpperCase()}</span>
                      <span className="entry-note">{hist.note}</span>
                    </div>
                    <span className="entry-time">{formatDate(hist.timestamp)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar Info */}
        <div className="details-sidebar-col">
          {/* Shipping Address */}
          <div className="details-section-card">
            <h3 className="section-card-title">Shipping Address</h3>
            <div className="address-details-body">
              <p><strong>{order.shippingAddress?.fullName || order.shipping?.fullName}</strong></p>
              <p>{order.shippingAddress?.address || order.shipping?.address}</p>
              <p>
                {order.shippingAddress?.city || order.shipping?.city},{' '}
                {order.shippingAddress?.state || order.shipping?.state}{' '}
                {order.shippingAddress?.zipCode || order.shipping?.zipCode}
              </p>
              <p>{order.shippingAddress?.country || order.shipping?.country}</p>
              <p className="contact-line">
                📞 {order.shippingAddress?.phone || order.shipping?.phone || 'Not provided'}
              </p>
            </div>
          </div>

          {/* Payment Method */}
          <div className="details-section-card">
            <h3 className="section-card-title">Payment</h3>
            <p><strong>Cash on Delivery (COD)</strong></p>
            <p className="payment-note-text">
              {isCancelled
                ? 'Order was cancelled. No payment collected.'
                : 'Payment will be collected in cash or UPI upon delivery.'}
            </p>
          </div>

          {/* Totals Summary */}
          <div className="details-section-card">
            <h3 className="section-card-title">Payment Summary</h3>
            <div className="order-totals-rows">
              <div className="total-row">
                <span>Subtotal</span>
                <span>
                  {formatCurrency(order.totals?.subtotal ?? order.summary?.subtotal)}
                </span>
              </div>
              {(order.totals?.discount > 0 || order.summary?.discount > 0) && (
                <div className="total-row discount-row">
                  <span>Discount</span>
                  <span>
                    -{formatCurrency(order.totals?.discount ?? order.summary?.discount)}
                  </span>
                </div>
              )}
              <div className="total-row">
                <span>Shipping</span>
                <span>
                  {(order.totals?.shipping === 0 || order.summary?.shipping === 0)
                    ? formatCurrency(0)
                    : formatCurrency(order.totals?.shipping ?? order.summary?.shipping)}
                </span>
              </div>
              <div className="total-row">
                <span>Estimated Tax (8%)</span>
                <span>{formatCurrency(order.totals?.tax ?? order.summary?.tax)}</span>
              </div>
              <div className="totals-divider" />
              <div className="total-row grand-total-row">
                <strong>Total Amount</strong>
                <strong>
                  {formatCurrency(order.totals?.total ?? order.summary?.total)}
                </strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reusable Cancel Order Confirmation Modal */}
      <CancelOrderModal
        isOpen={cancelModalOpen}
        onClose={() => setCancelModalOpen(false)}
        order={order}
        onConfirmCancel={handleConfirmCancel}
        itemToCancel={itemToCancel}
      />
    </div>
  );
}
