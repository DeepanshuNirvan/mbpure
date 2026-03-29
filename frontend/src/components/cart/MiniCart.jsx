import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { X, ShoppingBag, ArrowRight } from 'lucide-react'
import { useCart } from '../../hooks/useCart'
import { AnimatePresence } from 'framer-motion'

const formatPrice = (p) => `₹${p?.toLocaleString('en-IN')}`

export default function MiniCart({ onClose }) {
  const { items, count, total, removeItem, updateQuantity } = useCart()

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/40 z-40"
      />
      <motion.div
        initial={{ x: '100%', opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: '100%', opacity: 0 }}
        transition={{ type: 'spring', damping: 28, stiffness: 300 }}
        className="fixed right-0 top-0 bottom-0 w-80 sm:w-96 z-50 flex flex-col shadow-2xl"
        style={{ background: 'var(--color-bg-card)' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b" style={{ borderColor: 'var(--color-border)' }}>
          <div className="flex items-center gap-2">
            <ShoppingBag size={18} style={{ color: 'var(--color-accent)' }} />
            <h3 className="font-bodoni font-semibold text-lg" style={{ color: 'var(--color-text)' }}>
              Your Cart
            </h3>
            {count > 0 && (
              <span className="px-2 py-0.5 rounded-full text-xs font-jost font-bold text-white"
                style={{ background: 'var(--color-accent)' }}>
                {count}
              </span>
            )}
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-[var(--color-bg-alt)] transition-colors">
            <X size={18} style={{ color: 'var(--color-text)' }} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-10">
              <ShoppingBag size={40} style={{ color: 'var(--color-border)' }} className="mb-4" />
              <p className="font-bodoni text-lg mb-1" style={{ color: 'var(--color-text)' }}>Your cart is empty</p>
              <p className="text-sm font-jost mb-6" style={{ color: 'var(--color-text-muted)' }}>
                Add some delicious products!
              </p>
              <Link to="/products" onClick={onClose}
                className="px-6 py-2.5 rounded-xl font-jost font-semibold text-sm text-white"
                style={{ background: 'var(--color-accent)' }}>
                Shop Now
              </Link>
            </div>
          ) : (
            <AnimatePresence>
              {items.map(item => (
                <motion.div
                  key={item._id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex gap-3 p-3 rounded-xl"
                  style={{ background: 'var(--color-bg)', border: '1px solid var(--color-border-light)' }}
                >
                  <img
                    src={item.image || `https://picsum.photos/seed/${item._id}/100/100`}
                    alt={item.name}
                    className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-jost font-medium leading-snug truncate mb-1"
                      style={{ color: 'var(--color-text)' }}>
                      {item.name}
                    </p>
                    <p className="text-xs font-bodoni font-bold" style={{ color: 'var(--color-primary)' }}>
                      {formatPrice(item.price)}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item._id, item.quantity - 1)}
                        className="w-5 h-5 rounded flex items-center justify-center text-xs font-bold"
                        style={{ background: 'var(--color-bg-alt)', color: 'var(--color-text)' }}>
                        -
                      </button>
                      <span className="text-xs font-jost font-semibold w-5 text-center"
                        style={{ color: 'var(--color-text)' }}>
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item._id, item.quantity + 1)}
                        className="w-5 h-5 rounded flex items-center justify-center text-xs font-bold text-white"
                        style={{ background: 'var(--color-accent)' }}>
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem({ _id: item._id })}
                    className="text-xs self-start pt-1" style={{ color: 'var(--color-text-light)' }}>
                    <X size={14} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-4 border-t" style={{ borderColor: 'var(--color-border)' }}>
            <div className="flex justify-between mb-4">
              <span className="font-jost text-sm" style={{ color: 'var(--color-text-muted)' }}>Total</span>
              <span className="font-bodoni font-bold text-lg" style={{ color: 'var(--color-primary)' }}>
                {formatPrice(total)}
              </span>
            </div>
            <div className="flex gap-2">
              <Link to="/cart" onClick={onClose}
                className="flex-1 py-3 rounded-xl text-sm font-jost font-semibold text-center border transition-colors hover:bg-[var(--color-bg-alt)]"
                style={{ borderColor: 'var(--color-border)', color: 'var(--color-text)' }}>
                View Cart
              </Link>
              <Link to="/checkout" onClick={onClose}
                className="flex-1 py-3 rounded-xl text-sm font-jost font-semibold text-center text-white flex items-center justify-center gap-1"
                style={{ background: 'linear-gradient(135deg, var(--color-accent), var(--color-accent-light))' }}>
                Checkout
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        )}
      </motion.div>
    </>
  )
}
