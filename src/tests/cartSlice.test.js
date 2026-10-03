import { describe, it, expect, beforeEach } from 'vitest';
import cartReducer, {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  applyPromo,
} from '../store/slices/cartSlice';

describe('cartSlice reducer', () => {
  const initialTestState = {
    items: [],
    savedForLater: [],
    appliedPromo: null,
    promoDiscount: 0,
  };

  const sampleBook = {
    id: 'book-1',
    title: 'The Shadow of the Wind',
    price: 18.99,
    stock: 5,
  };

  beforeEach(() => {
    localStorage.clear();
  });

  it('should add a book to the cart', () => {
    const nextState = cartReducer(initialTestState, addToCart({ book: sampleBook, quantity: 1 }));
    expect(nextState.items).toHaveLength(1);
    expect(nextState.items[0].id).toBe('book-1');
    expect(nextState.items[0].quantity).toBe(1);
  });

  it('should increment quantity if book already in cart without exceeding stock limit', () => {
    const stateWithOne = cartReducer(
      initialTestState,
      addToCart({ book: sampleBook, quantity: 3 })
    );
    // Add 4 more (total 7, but stock is 5)
    const stateWithMore = cartReducer(
      stateWithOne,
      addToCart({ book: sampleBook, quantity: 4 })
    );

    expect(stateWithMore.items).toHaveLength(1);
    expect(stateWithMore.items[0].quantity).toBe(5); // capped at stock (5)
  });

  it('should update quantity of an existing item', () => {
    const stateWithItem = {
      ...initialTestState,
      items: [{ ...sampleBook, quantity: 2 }],
    };

    const nextState = cartReducer(
      stateWithItem,
      updateQuantity({ id: 'book-1', quantity: 4 })
    );
    expect(nextState.items[0].quantity).toBe(4);
  });

  it('should remove item from cart', () => {
    const stateWithItem = {
      ...initialTestState,
      items: [{ ...sampleBook, quantity: 2 }],
    };

    const nextState = cartReducer(stateWithItem, removeFromCart('book-1'));
    expect(nextState.items).toHaveLength(0);
  });

  it('should clear all items from cart', () => {
    const stateWithItems = {
      ...initialTestState,
      items: [
        { ...sampleBook, quantity: 1 },
        { id: 'book-2', title: 'Dune', price: 29.99, stock: 10, quantity: 2 },
      ],
    };

    const nextState = cartReducer(stateWithItems, clearCart());
    expect(nextState.items).toHaveLength(0);
    expect(nextState.appliedPromo).toBeNull();
  });

  it('should apply a valid promo code', () => {
    const nextState = cartReducer(initialTestState, applyPromo('WELCOME10'));
    expect(nextState.appliedPromo).not.toBeNull();
    expect(nextState.appliedPromo.code).toBe('WELCOME10');
    expect(nextState.appliedPromo.discountPercent).toBe(10);
  });
});
