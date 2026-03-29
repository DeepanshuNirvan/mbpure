import React from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, ArrowLeft, Trash2 } from 'lucide-react'
import { useCart } from '../hooks/useCart'
import CartItem from '../components/cart/CartItem'
import CartSummary from '../components/cart/CartSummary'
import SEOHead from '../components/common/SEOHead'
import Button from '../components/common/Button'

export default function CartPage() {
  const { items, count, clearCart } = useCart()

  return (
    <>
      <SEOHead title="Your Cart" url="/cart" />
      <div className="pt-20 pb-16 min-h-screen" style={{ background: 'var(--color-bg)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-bodoni text-2xl md:text-3xl font-semibold" style={{ color: 'var(--color-text)' }}>
                Your Cart{' '}
                {count > 0 && (
                  <span className="text-sm font-jost font-normal ml-2" style={{ color: 'var(--color-text-muted)' }}>
                    ({count} {count === 1 ? 'item' : 'items'})
                  </span>
                )}
              </h1>
            </div>
            {items.length > 0 && (
              <button
                onClick={clearCart}
                className="flex items-center gap-1.5 text-sm font-jost hover:opacity-70 transition-opacity"
                style={{ color: 'var(--color-text-muted)' }}
              >
                <Trash2 size={14} />
                Clear Cart
              </button>
            )}
          </div>

          {items.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center py-24 text-center"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="mb-6"
              >
                <ShoppingBag size={60} style={{ color: 'var(--color-border)' }} />
              </motion.div>
              <h2 className="font-bodoni text-2xl font-semibold mb-2" style={{ color: 'var(--color-text)' }}>
                Your cart is empty
              </h2>
              <p className="font-jost mb-8 max-w-sm" style={{ color: 'var(--color-text-muted)' }}>
                Looks like you haven't added anything yet. Explore our premium collection!
              </p>
              <Link to="/products">
                <Button size="lg" icon={<ShoppingBag size={18} />}>
                  Start Shopping
                </Button>
              </Link>
            </motion.div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-3">
                <AnimatePresence>
                  {items.map(item => (
                    <CartItem key={item._id} item={item} />
                  ))}
                </AnimatePresence>

                <div className="pt-4">
                  <Link
                    to="/products"
                    className="inline-flex items-center gap-2 text-sm font-jost font-medium hover:gap-4 transition-all"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    <ArrowLeft size={15} />
                    Continue Shopping
                  </Link>
                </div>
              </div>

              {/* Summary */}
              <div className="lg:col-span-1">
                <CartSummary />
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
