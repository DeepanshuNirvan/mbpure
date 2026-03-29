import React from 'react'
import { Star } from 'lucide-react'

export default function RatingStars({ rating = 0, size = 14, showCount, count }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={size}
            fill={star <= Math.round(rating) ? 'var(--color-accent)' : 'none'}
            style={{ color: 'var(--color-accent)' }}
          />
        ))}
      </div>
      {showCount && count !== undefined && (
        <span className="text-xs font-jost" style={{ color: 'var(--color-text-muted)' }}>
          ({count})
        </span>
      )}
      {rating > 0 && (
        <span className="text-xs font-jost font-medium" style={{ color: 'var(--color-text-muted)' }}>
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  )
}
