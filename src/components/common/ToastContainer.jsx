import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectToasts, removeToast } from '../../store/slices/uiSlice';
import './ToastContainer.css';

function ToastItem({ toast }) {
  const dispatch = useDispatch();
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const timer = setTimeout(() => {
      dispatch(removeToast(toast.id));
    }, toast.duration || 4000);

    return () => clearTimeout(timer);
  }, [dispatch, toast.id, toast.duration, isPaused]);

  const handleAction = () => {
    if (toast.action && toast.action.onClick) {
      toast.action.onClick();
    }
    dispatch(removeToast(toast.id));
  };

  const getIcon = () => {
    switch (toast.type) {
      case 'success':
        return '✓';
      case 'error':
        return '✕';
      case 'warning':
        return '⚠️';
      case 'info':
      default:
        return 'ℹ';
    }
  };

  return (
    <div
      className={`toast-item toast-${toast.type || 'info'}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      role="alert"
    >
      <div className="toast-icon-wrapper">{getIcon()}</div>
      <div className="toast-message-body">{toast.message}</div>
      {toast.action && (
        <button
          type="button"
          className="toast-action-btn"
          onClick={handleAction}
        >
          {toast.action.label}
        </button>
      )}
      <button
        type="button"
        className="toast-close-btn"
        onClick={() => dispatch(removeToast(toast.id))}
        aria-label="Dismiss notification"
      >
        ✕
      </button>
    </div>
  );
}

export default function ToastContainer() {
  const toasts = useSelector(selectToasts);

  if (!toasts || toasts.length === 0) return null;

  return (
    <aside
      className="toast-container"
      aria-label="Notifications"
      aria-live="polite"
    >
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} />
      ))}
    </aside>
  );
}
