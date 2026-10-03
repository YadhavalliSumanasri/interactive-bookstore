import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { selectAllOrders, cancelOrder, selectCanCancel } from '../store/slices/orderSlice';
import { addToCart } from '../store/slices/cartSlice';
import { addToast, openMiniCart } from '../store/slices/uiSlice';
import Breadcrumbs from '../components/common/Breadcrumbs';
import Button from '../components/common/Button';
import BookCover from '../components/books/BookCover';
import OrderStatusBadge from '../components/orders/OrderStatusBadge';
import CancelOrderModal from '../components/orders/CancelOrderModal';
import { formatCurrency, formatDate } from '../utils/formatters';
import './OrderHistory.css';

export default function OrderHistory() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const orders = useSelector(selectAllOrders);

  const [activeCancelOrder, setActiveCancelOrder] = useState(null);

  const handleCancelClick = (order) => {
    setActiveCancelOrder(order);
  };

  const handleConfirmCancel = ({ orderId, reason }) => {
    dispatch(cancelOrder({ orderId, reason }));
    dispatch(
      addToast({
        message: `Order #${orderId} cancelled. Refund will be processed in 5-7 days.`,
        type: 'success',
      })
    );
    setActiveCancelOrder(null);
  };

  const handleReorder = (order) => {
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

  return (
    <div className="order-history-page container animate-fade-in">
      <Breadcrumbs items={[{ label: 'Account' }, { label: 'Order History' }]} />

      <div className="order-history-header">
        <h1 className="order-history-title">Your Order History</h1>
        <p className="order-history-subtitle">
          Review all confirmed dispatches, delivery statuses, and past book purchases.
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="history-empty-card">
          <div className="history-empty-icon">📦</div>
          <h3>No Orders Placed Yet</h3>
          <p>When you acquire books from Athenaeum, your order records will appear here.</p>
          <Link to="/books">
            <Button variant="primary" size="md">
              Start Browsing Books →
            </Button>
          </Link>
        </div>
      ) : (
        <div className="orders-stack">
          {orders.map((order) => {
            const isCancellable = selectCanCancel(order);
            const isShippedOrDelivered =
              order.status === 'shipped' || order.status === 'delivered';
            const isCancelled = order.status === 'cancelled';

            return (
              <div
                key={order.id}
                className={`order-history-card ${isCancelled ? 'is-cancelled' : ''}`}
                data-testid={`order-card-${order.id}`}
              >
                <div className="order-card-top-bar">
                  <div className="order-meta-group">
                    <span className="order-ref-number">Order #{order.id}</span>
                    <span className="order-date-placed">
                      Placed on {formatDate(order.placedAt || order.createdAt)}
                    </span>
                  </div>
                  <OrderStatusBadge status={order.status} />
                </div>

                <div className="order-card-body">
                  {/* Items Preview */}
                  <div className="order-items-grid">
                    {order.items?.map((item) => (
                      <div key={item.bookId || item.id} className="order-item-tile">
                        <div className="order-item-cover-wrap">
                          <BookCover book={item} size="sm" />
                        </div>
                        <div className="order-item-info">
                          <Link to={`/books/${item.bookId || item.id}`} className="order-item-name">
                            {item.title}
                          </Link>
                          <span className="order-item-author">by {item.author}</span>
                          <span className="order-item-calc">
                            {item.qty || item.quantity} × {formatCurrency(item.price)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Delivery & Address Info */}
                  <div className="order-card-footer">
                    <div className="order-delivery-tag">
                      {isCancelled ? (
                        <span className="text-danger">
                          Cancelled on {formatDate(order.cancelledAt)} — Reason: {order.cancelReason}
                        </span>
                      ) : (
                        <>
                          <span>Est. Delivery: <strong>{order.estimatedDelivery}</strong></span>
                          <span>Ship to: {order.shippingAddress?.fullName || order.shipping?.fullName} ({order.shippingAddress?.city || order.shipping?.city})</span>
                        </>
                      )}
                    </div>
                    <div className="order-total-box">
                      <span className="order-total-label">Total Amount</span>
                      <span className="order-total-val">
                        {formatCurrency(order.totals?.total ?? order.summary?.total)}
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons: View Details, Cancel Order, Reorder */}
                  <div className="order-card-actions-bar">
                    <Link to={`/orders/${order.id}`} className="order-btn-view">
                      View Details →
                    </Link>

                    <div className="order-btn-group">
                      {/* Cancel Order Button */}
                      {isCancellable && (
                        <button
                          type="button"
                          className="order-btn-cancel"
                          onClick={() => handleCancelClick(order)}
                          aria-label={`Cancel order ${order.id}`}
                        >
                          Cancel order
                        </button>
                      )}

                      {/* Disabled button for shipped/delivered */}
                      {isShippedOrDelivered && (
                        <button
                          type="button"
                          className="order-btn-cancel is-disabled"
                          disabled
                          title="This order has already shipped and can't be cancelled."
                          aria-label="This order has already shipped and can't be cancelled."
                        >
                          Cancel order
                        </button>
                      )}

                      {/* Reorder Button */}
                      <button
                        type="button"
                        className="order-btn-reorder"
                        onClick={() => handleReorder(order)}
                        aria-label={`Reorder items from order ${order.id}`}
                      >
                        🔄 Reorder
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Accessible Cancel Order Confirmation Modal */}
      {activeCancelOrder && (
        <CancelOrderModal
          isOpen={!!activeCancelOrder}
          onClose={() => setActiveCancelOrder(null)}
          order={activeCancelOrder}
          onConfirmCancel={handleConfirmCancel}
        />
      )}
    </div>
  );
}
