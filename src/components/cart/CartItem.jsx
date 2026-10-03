import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  updateQuantity,
  removeFromCart,
  saveForLater,
  restoreCartItems,
  selectCartItems,
} from '../../store/slices/cartSlice';
import { addToast } from '../../store/slices/uiSlice';
import BookCover from '../books/BookCover';
import { formatCurrency } from '../../utils/formatters';
import './CartItem.css';

export default function CartItem({ item }) {
  const dispatch = useDispatch();
  const allCartItems = useSelector(selectCartItems);

  const handleQuantityChange = (newQty) => {
    dispatch(updateQuantity({ id: item.id, quantity: newQty }));
  };

  const handleRemove = () => {
    const previous = [...allCartItems];
    dispatch(removeFromCart(item.id));
    dispatch(
      addToast({
        message: `Removed "${item.title}" from your bag`,
        type: 'info',
        action: {
          label: 'Undo',
          onClick: () => dispatch(restoreCartItems(previous)),
        },
      })
    );
  };

  const handleSaveForLater = () => {
    dispatch(saveForLater(item.id));
    dispatch(
      addToast({
        message: `Moved "${item.title}" to Saved for Later`,
        type: 'info',
      })
    );
  };

  return (
    <div className="cart-item-card">
      <Link to={`/books/${item.id}`} className="cart-item-cover-link" aria-label={item.title}>
        <BookCover book={item} size="sm" className="cart-item-cover" />
      </Link>

      <div className="cart-item-details">
        <div className="cart-item-header">
          <div>
            <span className="cart-item-category">{item.category}</span>
            <h4 className="cart-item-title">
              <Link to={`/books/${item.id}`}>{item.title}</Link>
            </h4>
            <span className="cart-item-author">by {item.author}</span>
          </div>
          <span className="cart-item-unit-price">{formatCurrency(item.price)} each</span>
        </div>

        <div className="cart-item-footer">
          <div className="cart-stepper-box">
            <button
              type="button"
              className="stepper-btn"
              onClick={() => handleQuantityChange(item.quantity - 1)}
              aria-label="Decrease quantity"
            >
              -
            </button>
            <span className="stepper-count">{item.quantity}</span>
            <button
              type="button"
              className="stepper-btn"
              onClick={() => handleQuantityChange(item.quantity + 1)}
              disabled={item.quantity >= item.stock}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          <div className="cart-item-actions">
            <button
              type="button"
              className="cart-action-link"
              onClick={handleSaveForLater}
            >
              Save for later
            </button>
            <span className="action-divider">•</span>
            <button
              type="button"
              className="cart-action-link link-danger"
              onClick={handleRemove}
            >
              Remove
            </button>
          </div>

          <div className="cart-item-total">
            {formatCurrency(item.price * item.quantity)}
          </div>
        </div>
      </div>
    </div>
  );
}
