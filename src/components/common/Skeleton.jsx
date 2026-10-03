import React from 'react';
import './Skeleton.css';

export function Skeleton({
  variant = 'text', // 'text' | 'rect' | 'circle'
  width,
  height,
  borderRadius,
  className = '',
}) {
  return (
    <div
      className={`skeleton-pulse skeleton-${variant} ${className}`}
      style={{
        width: width || (variant === 'circle' ? '40px' : '100%'),
        height: height || (variant === 'text' ? '1rem' : '100%'),
        borderRadius: borderRadius || (variant === 'circle' ? '50%' : 'var(--radius-md)'),
      }}
      aria-hidden="true"
    />
  );
}

/**
 * Skeleton Loader matching the BookCard grid layout
 */
export function BookCardSkeleton() {
  return (
    <div className="book-card-skeleton">
      <div className="skeleton-cover-box">
        <Skeleton variant="rect" height="260px" borderRadius="var(--radius-lg)" />
      </div>
      <div className="skeleton-details">
        <Skeleton width="40%" height="12px" />
        <Skeleton width="85%" height="20px" />
        <Skeleton width="60%" height="14px" />
        <div className="skeleton-bottom-row">
          <Skeleton width="30%" height="22px" />
          <Skeleton width="35%" height="34px" borderRadius="var(--radius-md)" />
        </div>
      </div>
    </div>
  );
}

export default Skeleton;
