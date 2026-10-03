import React, { useEffect } from 'react';
import './Drawer.css';

export default function Drawer({
  isOpen,
  onClose,
  title,
  children,
  position = 'right', // 'right' | 'bottom' | 'left'
  width = '420px',
}) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="drawer-overlay" onClick={onClose} role="presentation">
      <div
        className={`drawer-panel drawer-${position}`}
        style={{ '--drawer-width': width }}
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="drawer-header">
          {title && <h3 className="drawer-title">{title}</h3>}
          <button
            type="button"
            className="drawer-close-btn"
            onClick={onClose}
            aria-label="Close panel"
          >
            ✕
          </button>
        </div>
        <div className="drawer-content">{children}</div>
      </div>
    </div>
  );
}
