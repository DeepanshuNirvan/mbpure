import React, { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle, Package, MapPin, ShoppingBag, ArrowRight } from 'lucide-react'
import SEOHead from '../components/common/SEOHead'
import Button from '../components/common/Button'
import confetti from './confettiHelper'

export default function OrderSuccessPage() {
  const [searchParams] = useSearchParams()
  const orderId = searchParams.get('orderId') || 'MBPURE001'

  useEffect(() => {
    // Simple CSS-based celebration
    const timer = setTimeout(() => {}, 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <SEOHead title="Order Placed Successfully!" url="/order-success" />
      <div className="pt-20 pb-16 min-h-screen flex items-center justify-center px-4"
        style={{ background: 'var(--color-bg)' }}>
        <div className="max-w-lg w-full text-center">
          {/* Success Animation */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
            className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ background: 'rgba(26, 74, 46, 0.1)' }}
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.4 }}
            >
              <CheckCircle size={48} style={{ color: 'var(--color-primary)' }} />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h1 className="font-bodoni text-3xl md:text-4xl font-semibold mb-2"
              style={{ color: 'var(--color-text)' }}>
              Order Placed!
            </h1>
            <p className="font-jost mb-6" style={{ color: 'var(--color-text-muted)' }}>
              Thank you for your order. We'll confirm it shortly.
            </p>
          </motion.div>

          {/* Order ID Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="p-6 rounded-2xl mb-8"
            style={{
              background: 'var(--color-bg-card)',
              border: '1px solid var(--color-border)',
              boxShadow: '0 8px 32px var(--color-shadow)',
            }}
          >
            <div className="flex items-center justify-between mb-4 pb-4 border-b"
              style={{ borderColor: 'var(--color-border-light)' }}>
              <div>
                <p className="text-xs font-jost" style={{ color: 'var(--color-text-muted)' }}>Order Number</p>
                <p className="font-bodoni font-bold text-xl" style={{ color: 'var(--color-accent)' }}>
                  #{orderId}
                </p>
              </div>
              <div className="px-3 py-1.5 rounded-full text-xs font-jost font-semibold"
                style={{ background: 'rgba(26, 74, 46, 0.1)', color: 'var(--color-primary)' }}>
                Confirmed
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center">
              {[
                { icon: Package, label: 'Processing', desc: 'Your order is being prepared' },
                { icon: MapPin, label: 'Shipping', desc: 'Will be shipped soon' },
                { icon: CheckCircle, label: 'Delivery', desc: '3-7 business days' },
              ].map(({ icon: Icon, label, desc }) => (
                <div key={label}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-2"
                    style={{ background: 'rgba(212, 175, 55, 0.1)' }}>
                    <Icon size={18} style={{ color: 'var(--color-accent)' }} />
                  </div>
                  <p className="text-xs font-jost font-semibold" style={{ color: 'var(--color-text)' }}>{label}</p>
                  <p className="text-[10px] font-jost" style={{ color: 'var(--color-text-muted)' }}>{desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-3 justify-center"
          >
            <Link to={`/track-order?order=${orderId}`}>
              <Button variant="secondary" icon={<Package size={16} />}>
                Track Order
              </Button>
            </Link>
            <Link to="/products">
              <Button icon={<ShoppingBag size={16} />} iconRight={<ArrowRight size={16} />}>
                Continue Shopping
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </>
  )
}
