import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShieldCheck, Truck, Tag } from 'lucide-react'
import { useCart } from '../../hooks/useCart'
import Button from '../common/Button'

const formatPrice = (p) => `₹${p?.toLocaleString('en-IN')}`

export default function CartSummary({ showCheckoutBtn = true }) {
  const { subtotal, shippingCost, total, shippingThreshold, freeShippingRemaining } = useCart()

  return (
    <div className="rounded-2xl p-6"
      style={{
        background: 'var(--color-bg-card)',
        border: '1px solid var(--color-border)',
        boxShadow: '0 8px 32px var(--color-shadow)',
      }}>
      <h3 className="font-bodoni font-semibold text-lg mb-6" style={{ color: 'var(--color-text)' }}>
        Order Summary
      </h3>

      {/* Free shipping progress */}
      {freeShippingRemaining > 0 && (
        <div className="mb-6 p-3 rounded-xl" style={{ background: 'rgba(212, 175, 55, 0.08)', border: '1px solid rgba(212, 175, 55, 0.2)' }}>
          <div className="flex items-center gap-2 mb-2">
            <Truck size={14} style={{ color: 'var(--color-accent)' }} />
            <p className="text-xs font-jost" style={{ color: 'var(--color-text-muted)' }}>
              Add <span style={{ color: 'var(--color-accent)', fontWeight: 600 }}>{formatPrice(freeShippingRemaining)}</span> more for FREE shipping!
            </p>
          </div>
          <div className="h-1.5 rounded-full" style={{ background: 'var(--color-border)' }}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(100, (subtotal / shippingThreshold) * 100)}%` }}
              className="h-full rounded-full"
              style={{ background: 'var(--color-accent)' }}
            />
          </div>
        </div>
      )}

      {freeShippingRemaining === 0 && (
        <div className="mb-6 p-3 rounded-xl flex items-center gap-2"
          style={{ background: 'rgba(26, 74, 46, 0.1)', border: '1px solid rgba(26, 74, 46, 0.2)' }}>
          <Truck size={14} style={{ color: 'var(--color-primary)' }} />
          <p className="text-xs font-jost font-medium" style={{ color: 'var(--color-primary)' }}>
            You've unlocked FREE shipping!
          </p>
        </div>
      )}

      {/* Totals */}
      <div className="space-y-3 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-sm font-jost" style={{ color: 'var(--color-text-muted)' }}>Subtotal</span>
          <span className="text-sm font-jost font-semibold" style={{ color: 'var(--color-text)' }}>
            {formatPrice(subtotal)}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm font-jost" style={{ color: 'var(--color-text-muted)' }}>Shipping</span>
          <span className="text-sm font-jost font-semibold"
            style={{ color: shippingCost === 0 ? 'var(--color-primary)' : 'var(--color-text)' }}>
            {shippingCost === 0 ? 'FREE' : formatPrice(shippingCost)}
          </span>
        </div>
        <div className="h-px" style={{ background: 'var(--color-border)' }} />
        <div className="flex justify-between items-center">
          <span className="font-jost font-semibold" style={{ color: 'var(--color-text)' }}>Total</span>
          <span className="font-bodoni font-bold text-xl" style={{ color: 'var(--color-primary)' }}>
            {formatPrice(total)}
          </span>
        </div>
      </div>

      {showCheckoutBtn && (
        <Link to="/checkout">
          <Button fullWidth size="lg" className="mb-4">
            Proceed to Checkout
          </Button>
        </Link>
      )}

      {/* Trust badges */}
      <div className="flex items-center justify-center gap-4 pt-2">
        <div className="flex items-center gap-1.5 text-xs font-jost" style={{ color: 'var(--color-text-muted)' }}>
          <ShieldCheck size={13} style={{ color: 'var(--color-accent)' }} />
          Secure Checkout
        </div>
        <div className="flex items-center gap-1.5 text-xs font-jost" style={{ color: 'var(--color-text-muted)' }}>
          <Tag size={13} style={{ color: 'var(--color-accent)' }} />
          Best Price
        </div>
      </div>
    </div>
  )
}
