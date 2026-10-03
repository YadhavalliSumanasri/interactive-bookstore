import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import CancelOrderModal from '../components/orders/CancelOrderModal';

describe('CancelOrderModal Component', () => {
  const mockOrder = {
    id: 'ATH-999123',
    status: 'placed',
    items: [{ id: 'b1', title: 'The Great Gatsby', price: 15.99, qty: 1 }],
  };

  it('renders modal with title and warning when open', () => {
    render(
      <CancelOrderModal
        isOpen={true}
        onClose={vi.fn()}
        order={mockOrder}
        onConfirmCancel={vi.fn()}
      />
    );

    expect(screen.getByText(/Cancel Order #ATH-999123/i)).toBeInTheDocument();
    expect(screen.getByText(/Action cannot be undone/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Yes, cancel order/i })).toBeInTheDocument();
  });

  it('requires a reason before cancellation proceeds', () => {
    const handleConfirm = vi.fn();
    render(
      <CancelOrderModal
        isOpen={true}
        onClose={vi.fn()}
        order={mockOrder}
        onConfirmCancel={handleConfirm}
      />
    );

    const submitBtn = screen.getByRole('button', { name: /Yes, cancel order/i });
    fireEvent.click(submitBtn);

    expect(
      screen.getByText(/Please select a reason for cancellation/i)
    ).toBeInTheDocument();
    expect(handleConfirm).not.toHaveBeenCalled();
  });

  it('requires custom text if "Other" reason is selected', () => {
    const handleConfirm = vi.fn();
    render(
      <CancelOrderModal
        isOpen={true}
        onClose={vi.fn()}
        order={mockOrder}
        onConfirmCancel={handleConfirm}
      />
    );

    const select = screen.getByRole('combobox');
    fireEvent.change(select, { target: { value: 'Other' } });

    const submitBtn = screen.getByRole('button', { name: /Yes, cancel order/i });
    fireEvent.click(submitBtn);

    expect(
      screen.getByText(/Please explain your reason in the text box/i)
    ).toBeInTheDocument();
    expect(handleConfirm).not.toHaveBeenCalled();
  });

  it('calls onConfirmCancel with orderId and selected reason on valid submission', async () => {
    const handleConfirm = vi.fn();
    render(
      <CancelOrderModal
        isOpen={true}
        onClose={vi.fn()}
        order={mockOrder}
        onConfirmCancel={handleConfirm}
        simulateRandomError={false}
      />
    );

    const select = screen.getByRole('combobox');
    fireEvent.change(select, { target: { value: 'Ordered by mistake' } });

    const submitBtn = screen.getByRole('button', { name: /Yes, cancel order/i });
    fireEvent.click(submitBtn);

    await waitFor(
      () => {
        expect(handleConfirm).toHaveBeenCalledWith({
          orderId: 'ATH-999123',
          reason: 'Ordered by mistake',
          itemToCancel: null,
        });
      },
      { timeout: 1500 }
    );
  });

  it('traps focus inside the modal on Tab key navigation', () => {
    render(
      <CancelOrderModal
        isOpen={true}
        onClose={vi.fn()}
        order={mockOrder}
        onConfirmCancel={vi.fn()}
      />
    );

    const closeBtn = screen.getByRole('button', { name: /Close modal/i });
    const keepBtn = screen.getByRole('button', { name: /Keep order/i });
    const cancelSubmitBtn = screen.getByRole('button', { name: /Yes, cancel order/i });

    // Focus last interactive button
    cancelSubmitBtn.focus();
    expect(document.activeElement).toBe(cancelSubmitBtn);

    // Tab from last element should wrap to first element (closeBtn or select)
    fireEvent.keyDown(window, { key: 'Tab', shiftKey: false });
    expect(document.activeElement).not.toBe(cancelSubmitBtn);
  });

  it('closes on Escape key', () => {
    const handleClose = vi.fn();
    render(
      <CancelOrderModal
        isOpen={true}
        onClose={handleClose}
        order={mockOrder}
        onConfirmCancel={vi.fn()}
      />
    );

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(handleClose).toHaveBeenCalled();
  });
});
