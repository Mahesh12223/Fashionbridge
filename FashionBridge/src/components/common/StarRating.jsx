import React from 'react';
import { Star } from 'lucide-react';

export const StarRating = ({ rating = 5, maxRating = 5, size = 16, interactive = false, onRatingChange }) => {
  const stars = [];

  for (let i = 1; i <= maxRating; i++) {
    const isFilled = i <= Math.round(rating);
    stars.push(
      <button
        key={i}
        type={interactive ? 'button' : undefined}
        onClick={interactive && onRatingChange ? () => onRatingChange(i) : undefined}
        style={{
          cursor: interactive ? 'pointer' : 'default',
          padding: 0,
          background: 'none',
          border: 'none',
          display: 'inline-flex'
        }}
      >
        <Star
          size={size}
          fill={isFilled ? '#f59e0b' : 'none'}
          color={isFilled ? '#f59e0b' : '#d1d5db'}
          strokeWidth={1.5}
        />
      </button>
    );
  }

  return <div style={{ display: 'inline-flex', gap: '2px', alignItems: 'center' }}>{stars}</div>;
};

export default StarRating;
