import React, { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Package, Search, CheckCircle, Truck, MapPin, Clock, XCircle } from 'lucide-react'
import { trackOrder } from '../api/orders'
import SEOHead from '../components/common/SEOHead'
import Button from '../components/common/Button'

const STATUS_STEPS = [
  { key: 'pending', label: 'Order Placed', icon: Package, desc: 'Your order has been received' },
  { key: 'confirmed', label: 'Confirmed', icon: CheckCircle, desc: 'Order confirmed and being prepared' },
  { key: 'processing', label: 'Processing', icon: Clock, desc: 'Items being packed carefully' },
  { key: 'shipped', label: 'Shipped', icon: Truck, desc: 'On the way to you' },
  { key: 'delivered', label: 'Delivered', icon: MapPin, desc: 'Delivered to your doorstep' },
]

const STATUS_ORDER = ['pending', 'confirmed', 'processing', 'shipped', 'delivered']

export default function TrackOrderPage() {
  const [searchParams] = useSearchParams()
  const [orderNumber, setOrderNumber] = useState(searchParams.get('order') || '')
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleTrack = async (e) => {
    e?.preventDefault()
    if (!orderNumber.trim()) return
    setLoading(true)
    setError('')
    setOrder(null)
    try {
      const data = await trackOrder(orderNumber.trim())
      setOrder(data.order)
    } catch (err) {
      setError('Order not found. Please check the order number and try again.')
    }
    setLoading(false)
  }

  const currentStepIndex = order ? STATUS_ORDER.indexOf(order.status) : -1

  return (
    <>
      <SEOHead title="Track Your Order" url="/track-order" />
      <div className="pt-20 pb-16 min-h-screen" style={{ background: 'var(--color-bg)' }}>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
          {/* Header */}
          <div className="text-center mb-10">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
              style={{ background: 'rgba(212, 175, 55, 0.1)', border: '1px solid rgba(212, 175, 55, 0.2)' }}
            >
              <Package size={28} style={{ color: 'var(--color-accent)' }} />
            </motion.div>
            <h1 className="font-bodoni text-3xl font-semibold mb-2" style={{ color: 'var(--color-text)' }}>
              Track Your Order
            </h1>
            <p className="font-jost" style={{ color: 'var(--color-text-muted)' }}>
              Enter your order number to see real-time updates
            </p>
          </div>

          {/* Search Form */}
          <form onSubmit={handleTrack} className="flex gap-3 mb-8">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2"
                style={{ color: 'var(--color-text-muted)' }} />
              <input
                value={orderNumber}
                onChange={(e) => setOrderNumber(e.target.value)}
                placeholder="Enter order number (e.g. MBPURE001)"
                className="premium-input w-full pl-10 pr-4 py-3 rounded-xl text-sm font-jost"
              />
            </div>
            <Button type="submit" loading={loading} icon={<Search size={15} />}>
              Track
            </Button>
          </form>

          {/* Error */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 p-4 rounded-xl mb-6"
              style={{ background: 'rgba(224, 92, 75, 0.1)', border: '1px solid rgba(224, 92, 75, 0.3)' }}
            >
              <XCircle size={18} style={{ color: '#e05c4b' }} />
              <p className="text-sm font-jost" style={{ color: '#e05c4b' }}>{error}</p>
            </motion.div>
          )}

          {/* Order Details */}
          {order && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {/* Order Header */}
              <div className="p-5 rounded-2xl mb-6"
                style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border)' }}>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-xs font-jost" style={{ color: 'var(--color-text-muted)' }}>Order #</p>
                    <p className="font-bodoni font-bold text-lg" style={{ color: 'var(--color-accent)' }}>
                      {order.orderNumber}
                    </p>
                  </div>
                  <div className="px-3 py-1.5 rounded-full text-xs font-jost font-semibold capitalize"
                    style={{ background: 'rgba(26, 74, 46, 0.1)', color: 'var(--color-primary)' }}>
                    {order.status}
                  </div>
                </div>
                <div className="text-sm font-jost" style={{ color: 'var(--color-text-muted)' }}>
                  <p>Customer: <span style={{ color: 'var(--color-text)' }}>{order.customer?.name}</span></p>
                  <p>Total: <span className="font-bold" style={{ color: 'var(--color-primary)' }}>₹{order.total?.toLocaleString('en-IN')}</span></p>
                </div>
              </div>

              {/* Progress Stepper */}
              <div className="p-6 rounded-2xl mb-6"
                style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border)' }}>
                <h3 className="font-bodoni font-semibold mb-6" style={{ color: 'var(--color-text)' }}>
                  Order Progress
                </h3>
                <div className="space-y-0">
                  {STATUS_STEPS.map((step, i) => {
                    const isDone = i <= currentStepIndex
                    const isCurrent = i === currentStepIndex
                    const Icon = step.icon

                    return (
                      <div key={step.key} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                            style={{
                              background: isDone ? 'var(--color-accent)' : 'var(--color-bg-alt)',
                              border: `2px solid ${isDone ? 'var(--color-accent)' : 'var(--color-border)'}`,
                              boxShadow: isCurrent ? '0 0 0 4px rgba(212, 175, 55, 0.2)' : 'none',
                            }}
                          >
                            <Icon size={16} style={{ color: isDone ? 'white' : 'var(--color-text-light)' }} />
                          </motion.div>
                          {i < STATUS_STEPS.length - 1 && (
                            <div className="w-0.5 flex-1 mt-1 mb-1 min-h-8 rounded-full transition-all duration-500"
                              style={{ background: isDone && i < currentStepIndex ? 'var(--color-accent)' : 'var(--color-border)' }} />
                          )}
                        </div>
                        <div className="pb-6 pt-1.5">
                          <p className="font-jost font-semibold text-sm" style={{ color: isDone ? 'var(--color-text)' : 'var(--color-text-light)' }}>
                            {step.label}
                          </p>
                          <p className="text-xs font-jost" style={{ color: 'var(--color-text-muted)' }}>
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Items */}
              {order.items?.length > 0 && (
                <div className="p-5 rounded-2xl"
                  style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border)' }}>
                  <h3 className="font-bodoni font-semibold mb-4" style={{ color: 'var(--color-text)' }}>
                    Items Ordered
                  </h3>
                  <div className="space-y-3">
                    {order.items.map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <img src={item.image || `https://picsum.photos/seed/${i}/60/60`}
                          alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                        <div className="flex-1">
                          <p className="text-sm font-jost" style={{ color: 'var(--color-text)' }}>{item.name}</p>
                          <p className="text-xs font-jost" style={{ color: 'var(--color-text-muted)' }}>Qty: {item.quantity}</p>
                        </div>
                        <p className="text-sm font-bodoni font-bold" style={{ color: 'var(--color-primary)' }}>
                          ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </>
  )
}
