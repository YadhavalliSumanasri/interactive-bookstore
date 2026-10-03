import { createSlice } from '@reduxjs/toolkit';

export const ORDERS_STORAGE_KEY = 'athenaeum_orders_v1';

// Helper to load persisted orders safely
export const loadOrdersFromStorage = () => {
  try {
    const serialized = localStorage.getItem(ORDERS_STORAGE_KEY);
    return serialized ? JSON.parse(serialized) : [];
  } catch (err) {
    return [];
  }
};

// Check if a placed order is older than 2 minutes and auto-progress it to processing
export const checkAndProgressOrder = (order) => {
  if (!order) return false;
  if (order.status === 'placed') {
    const placedTime = new Date(order.placedAt || order.createdAt || Date.now()).getTime();
    const twoMinutesMs = 2 * 60 * 1000;
    if (Date.now() - placedTime >= twoMinutesMs) {
      order.status = 'processing';
      order.updatedAt = new Date().toISOString();
      if (!order.statusHistory) {
        order.statusHistory = [
          { status: 'placed', timestamp: order.placedAt || order.createdAt, note: 'Order placed successfully' },
        ];
      }
      order.statusHistory.push({
        status: 'processing',
        timestamp: new Date().toISOString(),
        note: 'Order progressed to processing by warehouse team',
      });
      return true;
    }
  }
  return false;
};

const initialOrders = loadOrdersFromStorage();
// Check progression on load
initialOrders.forEach((o) => checkAndProgressOrder(o));

const initialState = {
  orders: initialOrders,
  currentOrder: null,
};

export const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    placeOrder: (state, action) => {
      const payload = action.payload || {};
      const orderId = payload.id || `ATH-${Math.floor(100000 + Math.random() * 900000)}`;
      const nowIso = new Date().toISOString();

      const items = (payload.items || []).map((item) => ({
        bookId: item.bookId || item.id,
        id: item.id || item.bookId,
        title: item.title,
        author: item.author || '',
        price: item.price || 0,
        qty: item.qty || item.quantity || 1,
        quantity: item.quantity || item.qty || 1,
        coverUrl: item.coverUrl || item.coverImage,
        coverImage: item.coverUrl || item.coverImage,
        category: item.category || 'all',
        isbn: item.isbn || '',
      }));

      const subtotal =
        payload.totals?.subtotal ??
        payload.summary?.subtotal ??
        items.reduce((acc, i) => acc + i.price * i.qty, 0);

      const shipping =
        payload.totals?.shipping ??
        payload.summary?.shipping ??
        (subtotal > 50 || subtotal === 0 ? 0 : 5.0);

      const discount = payload.totals?.discount ?? payload.summary?.discount ?? 0;
      const tax =
        payload.totals?.tax ??
        payload.summary?.tax ??
        parseFloat((subtotal * 0.08).toFixed(2));

      const total =
        payload.totals?.total ??
        payload.summary?.total ??
        Math.max(0, parseFloat((subtotal + shipping + tax - discount).toFixed(2)));

      const totals = { subtotal, shipping, discount, tax, total };

      const newOrder = {
        id: orderId,
        userId: payload.userId || payload.user?.id || 'usr-1',
        items,
        totals,
        summary: { ...totals },
        shipping: payload.shipping || payload.shippingAddress || {},
        shippingAddress: payload.shippingAddress || payload.shipping || {},
        payment: payload.payment || { method: 'cod' },
        status: 'placed',
        placedAt: nowIso,
        createdAt: nowIso,
        updatedAt: nowIso,
        estimatedDelivery: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toLocaleDateString(
          'en-US',
          { weekday: 'short', month: 'short', day: 'numeric' }
        ),
        cancelledAt: null,
        cancelReason: null,
        statusHistory: [
          {
            status: 'placed',
            timestamp: nowIso,
            note: 'Order placed successfully',
          },
        ],
      };

      state.currentOrder = newOrder;
      state.orders.unshift(newOrder);

      try {
        localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(state.orders));
      } catch (err) {}
    },

    cancelOrder: (state, action) => {
      const { orderId, reason } = action.payload || {};
      const order = state.orders.find((o) => o.id === orderId);

      // Rule: Cancellation is strictly allowed only when status is 'placed' or 'processing'
      if (!order || (order.status !== 'placed' && order.status !== 'processing')) {
        return;
      }

      const cancelledAt = new Date().toISOString();
      const cancelReason = reason || 'Cancelled by customer';

      order.status = 'cancelled';
      order.cancelledAt = cancelledAt;
      order.cancelReason = cancelReason;
      order.updatedAt = cancelledAt;

      if (!order.statusHistory) order.statusHistory = [];
      order.statusHistory.push({
        status: 'cancelled',
        timestamp: cancelledAt,
        note: `Order cancelled. Reason: ${cancelReason}`,
      });

      if (state.currentOrder && state.currentOrder.id === orderId) {
        state.currentOrder = { ...order };
      }

      try {
        localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(state.orders));
      } catch (err) {}
    },

    cancelOrderItem: (state, action) => {
      const { orderId, bookId, reason } = action.payload || {};
      const order = state.orders.find((o) => o.id === orderId);

      if (!order || (order.status !== 'placed' && order.status !== 'processing')) {
        return;
      }

      const itemIdx = order.items.findIndex((i) => (i.bookId || i.id) === bookId);
      if (itemIdx === -1) return;

      const [removedItem] = order.items.splice(itemIdx, 1);
      const subtotal = order.items.reduce(
        (acc, i) => acc + i.price * (i.qty || i.quantity || 1),
        0
      );
      const tax = parseFloat((subtotal * 0.08).toFixed(2));
      const shipping = subtotal > 50 || subtotal === 0 ? 0 : 5.0;
      const discount = order.totals?.discount || 0;
      const total = Math.max(0, parseFloat((subtotal + tax + shipping - discount).toFixed(2)));

      order.totals = { subtotal, shipping, discount, tax, total };
      order.summary = { ...order.totals };
      order.updatedAt = new Date().toISOString();

      if (order.items.length === 0) {
        order.status = 'cancelled';
        order.cancelledAt = new Date().toISOString();
        order.cancelReason = reason || 'All items in order were cancelled';
        order.statusHistory.push({
          status: 'cancelled',
          timestamp: order.cancelledAt,
          note: `All items cancelled: ${removedItem.title}`,
        });
      } else {
        order.statusHistory.push({
          status: order.status,
          timestamp: new Date().toISOString(),
          note: `Cancelled item "${removedItem.title}" (${reason || 'Customer request'})`,
        });
      }

      if (state.currentOrder && state.currentOrder.id === orderId) {
        state.currentOrder = { ...order };
      }

      try {
        localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(state.orders));
      } catch (err) {}
    },

    updateOrderStatus: (state, action) => {
      const { orderId, status, note } = action.payload || {};
      const order = state.orders.find((o) => o.id === orderId);
      if (!order) return;

      order.status = status;
      order.updatedAt = new Date().toISOString();
      if (!order.statusHistory) order.statusHistory = [];
      order.statusHistory.push({
        status,
        timestamp: new Date().toISOString(),
        note: note || `Status updated to ${status}`,
      });

      if (state.currentOrder && state.currentOrder.id === orderId) {
        state.currentOrder = { ...order };
      }

      try {
        localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(state.orders));
      } catch (err) {}
    },

    clearCurrentOrder: (state) => {
      state.currentOrder = null;
    },

    checkProgression: (state) => {
      let changed = false;
      state.orders.forEach((o) => {
        if (checkAndProgressOrder(o)) changed = true;
      });
      if (changed) {
        try {
          localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(state.orders));
        } catch (err) {}
      }
    },
  },
});

export const {
  placeOrder,
  cancelOrder,
  cancelOrderItem,
  updateOrderStatus,
  clearCurrentOrder,
  checkProgression,
} = ordersSlice.actions;

// Backwards compatibility alias
export const createOrder = placeOrder;

// Selectors
export const selectAllOrders = (state) => {
  const orders = state.orders?.orders || [];
  orders.forEach((o) => checkAndProgressOrder(o));
  return orders;
};

export const selectOrdersByUser = (state, userId) => {
  const orders = selectAllOrders(state);
  return userId ? orders.filter((o) => o.userId === userId) : orders;
};

export const selectOrderById = (state, orderId) => {
  const order = state.orders?.orders?.find((o) => o.id === orderId);
  if (order) checkAndProgressOrder(order);
  return order;
};

export const selectCanCancel = (order) => {
  if (!order) return false;
  return order.status === 'placed' || order.status === 'processing';
};

export const selectCurrentOrder = (state) => state.orders?.currentOrder;

export default ordersSlice.reducer;
