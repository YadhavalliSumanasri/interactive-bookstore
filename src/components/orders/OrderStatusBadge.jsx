import React from 'react';
import './OrderStatusBadge.css';

const STATUS_CONFIG = {
  placed: {
    label: 'Placed',
    className: 'status-badge-placed',
    dotColor: '#3b82f6',
    icon: '⏳',
  },
  processing: {
    label: 'Processing',
    className: 'status-badge-processing',
    dotColor: '#d97706',
    icon: '⚙️',
  },
  shipped: {
    label: 'Shipped',
    className: 'status-badge-shipped',
    dotColor: '#8b5cf6',
    icon: '🚚',
  },
  delivered: {
    label: 'Delivered',
    className: 'status-badge-delivered',
    dotColor: '#10b981',
    icon: '✓',
  },
  cancelled: {
    label: 'Cancelled',
    className: 'status-badge-cancelled',
    dotColor: '#ef4444',
    icon: '✕',
  },
};

export default function OrderStatusBadge({ status = 'placed', className = '' }) {
  const normalized = (status || 'placed').toLowerCase();
  const config = STATUS_CONFIG[normalized] || {
    label: status,
    className: 'status-badge-default',
    dotColor: '#94a3b8',
    icon: '•',
  };

  return (
    <span
      className={`order-status-badge ${config.className} ${className}`}
      data-testid="order-status-badge"
      data-status={normalized}
    >
      <span className="status-badge-dot" style={{ backgroundColor: config.dotColor }} />
      <span className="status-badge-label">{config.label}</span>
    </span>
  );
}
