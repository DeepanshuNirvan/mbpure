import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Trash2, Plus, Minus } from 'lucide-react'
import { useCart } from '../../hooks/useCart'

const formatPrice = (p) => `₹${p?.toLocaleString('en-IN')}`

export default function CartItem({ item }) {
  const { removeItem, updateQuantity } = useCart()

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20, height: 0 }}
      transition={{ duration: 0.3 }}
      className="flex gap-4 p-4 rounded-2xl"
      style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border-light)' }}
    >
      {/* Image */}
      <Link to={`/products/${item.slug}`} className="flex-shrink-0">
        <div className="w-20 h-20 rounded-xl overflow-hidden">
          <img
            src={item.image || `https://picsum.photos/seed/${item._id}/200/200`}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        </div>
      </Link>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <Link to={`/products/${item.slug}`}>
          <h4 className="font-jost font-semibold text-sm leading-snug mb-1 hover:text-[var(--color-accent)] transition-colors"
            style={{ color: 'var(--color-text)' }}>
            {item.name}
          </h4>
        </Link>
        {item.unit && (
          <p className="text-xs font-jost mb-2" style={{ color: 'var(--color-text-muted)' }}>
            {item.unit}
          </p>
        )}

        <div className="flex items-center justify-between">
          {/* Quantity */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => updateQuantity(item._id, item.quantity - 1)}
              className="w-7 h-7 rounded-full flex items-center justify-center transition-all hover:scale-110"
              style={{ background: 'var(--color-bg-alt)', border: '1px solid var(--color-border)' }}
            >
              <Minus size={12} style={{ color: 'var(--color-text)' }} />
            </button>
            <span className="text-sm font-jost font-semibold w-6 text-center"
              style={{ color: 'var(--color-text)' }}>
              {item.quantity}
            </span>
            <button
              onClick={() => updateQuantity(item._id, item.quantity + 1)}
              className="w-7 h-7 rounded-full flex items-center justify-center transition-all hover:scale-110"
              style={{ background: 'var(--color-accent)' }}
            >
              <Plus size={12} className="text-white" />
            </button>
          </div>

          {/* Price */}
          <div className="text-right">
            <p className="font-bodoni font-bold text-sm" style={{ color: 'var(--color-primary)' }}>
              {formatPrice(item.price * item.quantity)}
            </p>
            {item.quantity > 1 && (
              <p className="text-[11px] font-jost" style={{ color: 'var(--color-text-muted)' }}>
                {formatPrice(item.price)} each
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Remove */}
      <button
        onClick={() => removeItem({ _id: item._id })}
        className="flex-shrink-0 p-1.5 rounded-lg transition-colors hover:bg-red-50"
      >
        <Trash2 size={15} style={{ color: 'var(--color-text-light)' }}
          className="hover:text-red-500 transition-colors" />
      </button>
    </motion.div>
  )
}
