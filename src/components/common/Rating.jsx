import React from 'react';
import './Rating.css';

export default function Rating({
  value = 5,
  reviewsCount,
  showLabel = true,
  interactive = false,
  onChange,
  size = 'md', // 'sm', 'md', 'lg'
}) {
  const stars = [1, 2, 3, 4, 5];

  return (
    <div
      className={`rating-wrapper rating-${size} ${interactive ? 'is-interactive' : ''}`}
      role={interactive ? 'radiogroup' : 'img'}
      aria-label={`Rating: ${value} out of 5 stars`}
    >
      <div className="stars-container">
        {stars.map((starIndex) => {
          const isFilled = starIndex <= Math.round(value);
          return (
            <button
              key={starIndex}
              type="button"
              className={`star-btn ${isFilled ? 'filled' : 'empty'}`}
              disabled={!interactive}
              onClick={() => interactive && onChange && onChange(starIndex)}
              aria-label={`${starIndex} star${starIndex > 1 ? 's' : ''}`}
            >
              ★
            </button>
          );
        })}
      </div>
      {showLabel && (
        <span className="rating-score">
          {Number(value).toFixed(1)}
          {reviewsCount !== undefined && (
            <span className="reviews-count">({reviewsCount})</span>
          )}
        </span>
      )}
    </div>
  );
}
