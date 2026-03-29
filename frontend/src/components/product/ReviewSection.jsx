import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Star, ThumbsUp } from 'lucide-react'
import { format } from 'date-fns'
import Button from '../common/Button'
import toast from 'react-hot-toast'

const demoReviews = [
  {
    _id: '1', name: 'Priya S.', rating: 5,
    comment: 'Absolutely love the quality! The aroma is amazing and freshness is unbeatable.',
    createdAt: new Date().toISOString(), helpful: 12,
  },
  {
    _id: '2', name: 'Ravi K.', rating: 4,
    comment: 'Great product. Packaging was excellent and delivery was fast. Will order again!',
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(), helpful: 8,
  },
]

export default function ReviewSection({ productId }) {
  const [reviews] = useState(demoReviews)
  const [showForm, setShowForm] = useState(false)
  const [newReview, setNewReview] = useState({ rating: 5, name: '', comment: '' })
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    await new Promise(r => setTimeout(r, 1000))
    toast.success('Review submitted for approval!')
    setShowForm(false)
    setSubmitting(false)
    setNewReview({ rating: 5, name: '', comment: '' })
  }

  const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length

  return (
    <div>
      {/* Summary */}
      <div className="flex items-center gap-6 mb-6 p-5 rounded-2xl"
        style={{ background: 'var(--color-bg-alt)', border: '1px solid var(--color-border-light)' }}>
        <div className="text-center">
          <div className="font-bodoni font-bold text-4xl" style={{ color: 'var(--color-accent)' }}>
            {avgRating.toFixed(1)}
          </div>
          <div className="flex gap-0.5 justify-center mt-1">
            {[1,2,3,4,5].map(i => (
              <Star key={i} size={14} fill={i <= Math.round(avgRating) ? 'var(--color-accent)' : 'none'}
                style={{ color: 'var(--color-accent)' }} />
            ))}
          </div>
          <p className="text-xs font-jost mt-1" style={{ color: 'var(--color-text-muted)' }}>
            {reviews.length} reviews
          </p>
        </div>
        <div className="flex-1 space-y-1.5">
          {[5,4,3,2,1].map(star => {
            const count = reviews.filter(r => r.rating === star).length
            const pct = (count / reviews.length) * 100
            return (
              <div key={star} className="flex items-center gap-2">
                <span className="text-xs font-jost w-3" style={{ color: 'var(--color-text-muted)' }}>{star}</span>
                <Star size={10} fill="var(--color-accent)" style={{ color: 'var(--color-accent)', flexShrink: 0 }} />
                <div className="flex-1 h-1.5 rounded-full" style={{ background: 'var(--color-border)' }}>
                  <div className="h-full rounded-full" style={{ width: `${pct}%`, background: 'var(--color-accent)' }} />
                </div>
                <span className="text-xs font-jost w-4" style={{ color: 'var(--color-text-muted)' }}>{count}</span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-4 mb-6">
        {reviews.map((review) => (
          <div key={review._id} className="p-4 rounded-xl"
            style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border-light)' }}>
            <div className="flex items-start justify-between mb-2">
              <div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                    style={{ background: 'var(--color-primary)' }}>
                    {review.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-jost font-semibold" style={{ color: 'var(--color-text)' }}>
                      {review.name}
                    </p>
                    <p className="text-[11px] font-jost" style={{ color: 'var(--color-text-muted)' }}>
                      {format(new Date(review.createdAt), 'MMM d, yyyy')}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex gap-0.5">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} size={12} fill={i <= review.rating ? 'var(--color-accent)' : 'none'}
                    style={{ color: 'var(--color-accent)' }} />
                ))}
              </div>
            </div>
            <p className="text-sm font-jost leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
              {review.comment}
            </p>
            <button className="mt-2 flex items-center gap-1 text-xs font-jost"
              style={{ color: 'var(--color-text-light)' }}>
              <ThumbsUp size={11} />
              Helpful ({review.helpful})
            </button>
          </div>
        ))}
      </div>

      {/* Add Review */}
      {!showForm ? (
        <Button variant="secondary" onClick={() => setShowForm(true)}>
          Write a Review
        </Button>
      ) : (
        <motion.form
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSubmit}
          className="p-5 rounded-2xl space-y-4"
          style={{ background: 'var(--color-bg-alt)', border: '1px solid var(--color-border)' }}
        >
          <h4 className="font-bodoni font-semibold" style={{ color: 'var(--color-text)' }}>
            Write a Review
          </h4>
          <div>
            <label className="text-xs font-jost mb-1.5 block" style={{ color: 'var(--color-text-muted)' }}>
              Your Rating
            </label>
            <div className="flex gap-2">
              {[1,2,3,4,5].map(i => (
                <button key={i} type="button" onClick={() => setNewReview({...newReview, rating: i})}>
                  <Star size={20} fill={i <= newReview.rating ? 'var(--color-accent)' : 'none'}
                    style={{ color: 'var(--color-accent)' }} />
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs font-jost mb-1.5 block" style={{ color: 'var(--color-text-muted)' }}>Your Name</label>
            <input
              value={newReview.name}
              onChange={e => setNewReview({...newReview, name: e.target.value})}
              required
              className="premium-input w-full px-3 py-2.5 rounded-xl text-sm font-jost"
              placeholder="Your name"
            />
          </div>
          <div>
            <label className="text-xs font-jost mb-1.5 block" style={{ color: 'var(--color-text-muted)' }}>Your Review</label>
            <textarea
              value={newReview.comment}
              onChange={e => setNewReview({...newReview, comment: e.target.value})}
              required
              rows={3}
              className="premium-input w-full px-3 py-2.5 rounded-xl text-sm font-jost resize-none"
              placeholder="Share your experience..."
            />
          </div>
          <div className="flex gap-3">
            <Button type="submit" loading={submitting}>Submit Review</Button>
            <Button variant="ghost" type="button" onClick={() => setShowForm(false)}>Cancel</Button>
          </div>
        </motion.form>
      )}
    </div>
  )
}
