import React, { useState, useEffect, useRef } from 'react';
import Button from '../common/Button';
import './CancelOrderModal.css';

export const CANCEL_REASONS = [
  'Ordered by mistake',
  'Found a better price',
  'Delivery too slow',
  'Changed my mind',
  'Other',
];

export default function CancelOrderModal({
  isOpen,
  onClose,
  order,
  onConfirmCancel,
  itemToCancel = null,
  simulateRandomError = true,
}) {
  const [selectedReason, setSelectedReason] = useState('');
  const [customReason, setCustomReason] = useState('');
  const [validationError, setValidationError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [networkError, setNetworkError] = useState('');

  const modalRef = useRef(null);
  const triggerElementRef = useRef(null);
  const selectRef = useRef(null);

  // Capture trigger element on open and restore on close
  useEffect(() => {
    if (isOpen) {
      triggerElementRef.current = document.activeElement;
      setSelectedReason('');
      setCustomReason('');
      setValidationError('');
      setNetworkError('');
      setIsLoading(false);

      // Focus first interactive control
      setTimeout(() => {
        selectRef.current?.focus();
      }, 50);
    } else if (triggerElementRef.current && typeof triggerElementRef.current.focus === 'function') {
      triggerElementRef.current.focus();
    }
  }, [isOpen]);

  // Handle ESC key and Focus Trap
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (!isLoading) {
          e.preventDefault();
          onClose();
        }
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isLoading, onClose]);

  if (!isOpen || !order) return null;

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setValidationError('');
    setNetworkError('');

    if (!selectedReason) {
      setValidationError('Please select a reason for cancellation');
      return;
    }

    if (selectedReason === 'Other' && !customReason.trim()) {
      setValidationError('Please explain your reason in the text box');
      return;
    }

    const finalReason = selectedReason === 'Other' ? customReason.trim() : selectedReason;

    setIsLoading(true);

    // Simulate 800ms mock network request
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Simulate random 10% failure if enabled
    if (simulateRandomError && Math.random() < 0.1) {
      setIsLoading(false);
      setNetworkError('A temporary network error occurred. Your order was not cancelled. Please retry.');
      return;
    }

    setIsLoading(false);
    onConfirmCancel({
      orderId: order.id,
      reason: finalReason,
      itemToCancel,
    });
  };

  return (
    <div
      className="cancel-modal-overlay animate-fade-in"
      onClick={() => !isLoading && onClose()}
      role="presentation"
    >
      <div
        className="cancel-modal-container"
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cancel-modal-title"
        aria-describedby="cancel-modal-desc"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cancel-modal-header">
          <div className="cancel-header-icon" aria-hidden="true">⚠️</div>
          <div className="cancel-header-text">
            <h3 id="cancel-modal-title" className="cancel-modal-title">
              {itemToCancel
                ? `Cancel Item: ${itemToCancel.title}`
                : `Cancel Order #${order.id}`}
            </h3>
            <span className="cancel-modal-subtitle">Action cannot be undone</span>
          </div>
          <button
            type="button"
            className="cancel-modal-close"
            onClick={onClose}
            disabled={isLoading}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        <div className="cancel-modal-body">
          <p id="cancel-modal-desc" className="cancel-explanation">
            {itemToCancel
              ? `Are you sure you want to cancel "${itemToCancel.title}"? Your order total will be recalculated, and book stock will be returned to the library.`
              : `Are you sure you want to cancel this entire order? Once cancelled, the reservation on your books will be released back into stock and any refund will be processed in 5-7 business days.`}
          </p>

          {networkError && (
            <div className="cancel-error-alert" role="alert">
              <span className="error-icon">⚠️</span>
              <div className="error-text">
                <p>{networkError}</p>
                <button
                  type="button"
                  className="retry-cancel-btn"
                  onClick={handleSubmit}
                  disabled={isLoading}
                >
                  Retry Cancellation
                </button>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="cancel-reason-form">
            <label htmlFor="cancel-reason-select" className="cancel-form-label">
              Reason for Cancellation <span className="text-danger">*</span>
            </label>
            <select
              id="cancel-reason-select"
              ref={selectRef}
              value={selectedReason}
              onChange={(e) => {
                setSelectedReason(e.target.value);
                setValidationError('');
                setNetworkError('');
              }}
              className={`cancel-select-field ${validationError && !selectedReason ? 'field-error' : ''}`}
              disabled={isLoading}
              required
            >
              <option value="">Select a cancellation reason...</option>
              {CANCEL_REASONS.map((reason) => (
                <option key={reason} value={reason}>
                  {reason}
                </option>
              ))}
            </select>

            {selectedReason === 'Other' && (
              <div className="custom-reason-box animate-fade-in">
                <label htmlFor="cancel-custom-text" className="cancel-form-label">
                  Please provide details <span className="text-danger">*</span>
                </label>
                <textarea
                  id="cancel-custom-text"
                  rows={3}
                  value={customReason}
                  onChange={(e) => {
                    setCustomReason(e.target.value);
                    setValidationError('');
                  }}
                  placeholder="Tell us why you are cancelling..."
                  className={`cancel-textarea-field ${validationError && !customReason.trim() ? 'field-error' : ''}`}
                  disabled={isLoading}
                  required
                />
              </div>
            )}

            {validationError && (
              <p className="cancel-validation-msg" role="alert">
                {validationError}
              </p>
            )}

            <div className="cancel-modal-actions">
              <Button
                type="button"
                variant="primary"
                size="md"
                onClick={onClose}
                disabled={isLoading}
              >
                Keep order
              </Button>
              <button
                type="submit"
                className="btn-destructive-cancel"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="btn-spinner-row">
                    <span className="mini-spinner" /> Cancelling...
                  </span>
                ) : (
                  'Yes, cancel order'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
