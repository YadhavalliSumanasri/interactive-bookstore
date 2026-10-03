import { describe, it, expect } from 'vitest';
import { configureStore } from '@reduxjs/toolkit';
import ordersReducer, {
  placeOrder,
  cancelOrder,
  cancelOrderItem,
  updateOrderStatus,
  selectCanCancel,
} from '../store/slices/orderSlice';
import booksReducer, { restoreStock } from '../store/slices/booksSlice';

// Helper to create store with stockRestorationMiddleware
const createTestStore = (initialOrders = [], initialBooks = []) => {
  const stockMiddleware = (storeAPI) => (next) => (action) => {
    if (action.type === 'orders/cancelOrder') {
      const state = storeAPI.getState();
      const order = state.orders?.orders?.find((o) => o.id === action.payload?.orderId);
      if (order && (order.status === 'placed' || order.status === 'processing')) {
        if (order.items && order.items.length > 0) {
          storeAPI.dispatch(restoreStock({ items: order.items }));
        }
      }
    }
    return next(action);
  };

  return configureStore({
    reducer: {
      orders: ordersReducer,
      books: booksReducer,
    },
    preloadedState: {
      orders: {
        orders: initialOrders,
        currentOrder: initialOrders[0] || null,
      },
      books: {
        items: initialBooks.length > 0 ? initialBooks : [
          { id: 'book-1', title: 'Test Book 1', stock: 10, price: 20 },
          { id: 'book-2', title: 'Test Book 2', stock: 5, price: 30 },
        ],
        status: 'succeeded',
        error: null,
      },
    },
    middleware: (gDM) => gDM().concat(stockMiddleware),
  });
};

describe('ordersSlice Suite', () => {
  it('places a new order with placed status and correct totals', () => {
    const store = createTestStore();
    store.dispatch(
      placeOrder({
        id: 'ORDER-101',
        items: [
          { id: 'book-1', title: 'Test Book 1', price: 20, quantity: 2 },
        ],
        summary: {
          subtotal: 40,
          shipping: 0,
          discount: 0,
          tax: 3.2,
          total: 43.2,
        },
      })
    );

    const state = store.getState();
    const order = state.orders.orders.find((o) => o.id === 'ORDER-101');
    expect(order).toBeDefined();
    expect(order.status).toBe('placed');
    expect(order.totals.total).toBe(43.2);
    expect(order.cancelledAt).toBeNull();
    expect(selectCanCancel(order)).toBe(true);
  });

  it('cancelOrder works for placed status and records cancellation metadata', () => {
    const initialOrder = {
      id: 'ORDER-PLACED',
      status: 'placed',
      items: [{ id: 'book-1', bookId: 'book-1', title: 'Test Book 1', price: 20, qty: 2 }],
      totals: { total: 40 },
      placedAt: new Date().toISOString(),
      cancelledAt: null,
      statusHistory: [],
    };
    const store = createTestStore([initialOrder]);

    store.dispatch(cancelOrder({ orderId: 'ORDER-PLACED', reason: 'Found a better price' }));

    const order = store.getState().orders.orders.find((o) => o.id === 'ORDER-PLACED');
    expect(order.status).toBe('cancelled');
    expect(order.cancelledAt).toBeTruthy();
    expect(order.cancelReason).toBe('Found a better price');
    expect(order.statusHistory.some((h) => h.status === 'cancelled')).toBe(true);
  });

  it('cancelOrder works for processing status', () => {
    const initialOrder = {
      id: 'ORDER-PROC',
      status: 'processing',
      items: [{ id: 'book-1', bookId: 'book-1', title: 'Test Book 1', price: 20, qty: 1 }],
      totals: { total: 20 },
      placedAt: new Date(Date.now() - 300000).toISOString(),
      cancelledAt: null,
      statusHistory: [],
    };
    const store = createTestStore([initialOrder]);

    store.dispatch(cancelOrder({ orderId: 'ORDER-PROC', reason: 'Delivery too slow' }));

    const order = store.getState().orders.orders.find((o) => o.id === 'ORDER-PROC');
    expect(order.status).toBe('cancelled');
    expect(order.cancelReason).toBe('Delivery too slow');
  });

  it('cancelOrder is rejected for shipped status', () => {
    const initialOrder = {
      id: 'ORDER-SHIPPED',
      status: 'shipped',
      items: [{ id: 'book-1', bookId: 'book-1', title: 'Test Book 1', price: 20, qty: 1 }],
      totals: { total: 20 },
      cancelledAt: null,
      statusHistory: [],
    };
    const store = createTestStore([initialOrder]);

    store.dispatch(cancelOrder({ orderId: 'ORDER-SHIPPED', reason: 'Changed my mind' }));

    const order = store.getState().orders.orders.find((o) => o.id === 'ORDER-SHIPPED');
    expect(order.status).toBe('shipped');
    expect(order.cancelledAt).toBeNull();
    expect(selectCanCancel(order)).toBe(false);
  });

  it('cancelOrder is rejected for delivered status', () => {
    const initialOrder = {
      id: 'ORDER-DELIVERED',
      status: 'delivered',
      items: [{ id: 'book-1', bookId: 'book-1', title: 'Test Book 1', price: 20, qty: 1 }],
      totals: { total: 20 },
      cancelledAt: null,
      statusHistory: [],
    };
    const store = createTestStore([initialOrder]);

    store.dispatch(cancelOrder({ orderId: 'ORDER-DELIVERED', reason: 'Ordered by mistake' }));

    const order = store.getState().orders.orders.find((o) => o.id === 'ORDER-DELIVERED');
    expect(order.status).toBe('delivered');
    expect(order.cancelledAt).toBeNull();
  });

  it('cancelOrder is rejected for already cancelled status', () => {
    const initialOrder = {
      id: 'ORDER-ALREADY-CANCELLED',
      status: 'cancelled',
      cancelReason: 'First reason',
      items: [{ id: 'book-1', bookId: 'book-1', title: 'Test Book 1', price: 20, qty: 1 }],
      totals: { total: 20 },
      cancelledAt: new Date().toISOString(),
      statusHistory: [],
    };
    const store = createTestStore([initialOrder]);

    store.dispatch(cancelOrder({ orderId: 'ORDER-ALREADY-CANCELLED', reason: 'New reason' }));

    const order = store.getState().orders.orders.find((o) => o.id === 'ORDER-ALREADY-CANCELLED');
    expect(order.status).toBe('cancelled');
    expect(order.cancelReason).toBe('First reason');
  });

  it('cancelOrder restores stock for items in the order', () => {
    const initialBooks = [
      { id: 'book-1', title: 'Test Book 1', stock: 10, price: 20 },
      { id: 'book-2', title: 'Test Book 2', stock: 5, price: 30 },
    ];
    const initialOrder = {
      id: 'ORDER-STOCK-RESTORE',
      status: 'placed',
      items: [
        { id: 'book-1', bookId: 'book-1', title: 'Test Book 1', price: 20, qty: 3 },
        { id: 'book-2', bookId: 'book-2', title: 'Test Book 2', price: 30, qty: 2 },
      ],
      totals: { total: 120 },
      cancelledAt: null,
      statusHistory: [],
    };
    const store = createTestStore([initialOrder], initialBooks);

    // Initial stock check
    expect(store.getState().books.items.find((b) => b.id === 'book-1').stock).toBe(10);
    expect(store.getState().books.items.find((b) => b.id === 'book-2').stock).toBe(5);

    // Cancel order
    store.dispatch(cancelOrder({ orderId: 'ORDER-STOCK-RESTORE', reason: 'Customer requested' }));

    // Stock should be restored: book-1 (10 + 3 = 13), book-2 (5 + 2 = 7)
    expect(store.getState().books.items.find((b) => b.id === 'book-1').stock).toBe(13);
    expect(store.getState().books.items.find((b) => b.id === 'book-2').stock).toBe(7);
  });
});
