import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, Package, ChevronDown, ChevronUp } from 'lucide-react'
import { requestOTP, getMyOrders } from '../api/orders'
import SEOHead from '../components/common/SEOHead'
import Button from '../components/common/Button'
import { format } from 'date-fns'
import toast from 'react-hot-toast'

const STATUS_COLORS = {
  pending: 'rgba(234, 179, 8, 0.15)',
  confirmed: 'rgba(59, 130, 246, 0.15)',
  processing: 'rgba(168, 85, 247, 0.15)',
  shipped: 'rgba(249, 115, 22, 0.15)',
  delivered: 'rgba(34, 197, 94, 0.15)',
  cancelled: 'rgba(239, 68, 68, 0.15)',
}

export default function MyOrdersPage() {
  const [step, setStep] = useState('phone') // phone | otp | orders
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(false)
  const [expandedOrder, setExpandedOrder] = useState(null)

  const handleRequestOTP = async (e) => {
    e.preventDefault()
    if (!/^[6-9]\d{9}$/.test(phone)) {
      toast.error('Please enter a valid 10-digit mobile number')
      return
    }
    setLoading(true)
    try {
      await requestOTP(phone)
      setStep('otp')
      toast.success('OTP sent to your mobile number')
    } catch {
      toast.error('Failed to send OTP. Please try again.')
    }
    setLoading(false)
  }

  const handleVerifyOTP = async (e) => {
    e.preventDefault()
    if (otp.length < 4) return
    setLoading(true)
    try {
      const data = await getMyOrders(phone, otp)
      setOrders(data.orders || [])
      setStep('orders')
    } catch {
      toast.error('Invalid OTP. Please try again.')
    }
    setLoading(false)
  }

  return (
    <>
      <SEOHead title="My Orders" url="/my-orders" />
      <div className="pt-20 pb-16 min-h-screen" style={{ background: 'var(--color-bg)' }}>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
          {step !== 'orders' && (
            <div className="text-center mb-10">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                style={{ background: 'rgba(212, 175, 55, 0.1)', border: '1px solid rgba(212, 175, 55, 0.2)' }}>
                <Package size={28} style={{ color: 'var(--color-accent)' }} />
              </div>
              <h1 className="font-bodoni text-3xl font-semibold mb-2" style={{ color: 'var(--color-text)' }}>
                My Orders
              </h1>
              <p className="font-jost" style={{ color: 'var(--color-text-muted)' }}>
                {step === 'phone'
                  ? 'Enter your mobile number to view your orders'
                  : 'Enter the OTP sent to your mobile'}
              </p>
            </div>
          )}

          {step === 'phone' && (
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handleRequestOTP}
              className="p-6 rounded-2xl"
              style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border)' }}
            >
              <label className="block text-sm font-jost font-medium mb-2" style={{ color: 'var(--color-text-muted)' }}>
                Mobile Number
              </label>
              <div className="relative mb-4">
                <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--color-text-muted)' }} />
                <input
                  type="tel"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="Enter 10-digit mobile number"
                  className="premium-input w-full pl-9 pr-4 py-3 rounded-xl text-sm font-jost"
                  maxLength={10}
                />
              </div>
              <Button type="submit" fullWidth loading={loading}>
                Send OTP
              </Button>
            </motion.form>
          )}

          {step === 'otp' && (
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handleVerifyOTP}
              className="p-6 rounded-2xl"
              style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border)' }}
            >
              <p className="text-sm font-jost mb-4" style={{ color: 'var(--color-text-muted)' }}>
                OTP sent to <span className="font-semibold" style={{ color: 'var(--color-text)' }}>+91 {phone}</span>
              </p>
              <div className="flex gap-3 justify-center mb-4">
                {[0,1,2,3].map(i => (
                  <input
                    key={i}
                    type="text"
                    maxLength={1}
                    value={otp[i] || ''}
                    onChange={e => {
                      const newOtp = otp.split('')
                      newOtp[i] = e.target.value
                      setOtp(newOtp.join(''))
                      if (e.target.value && e.target.nextElementSibling) {
                        e.target.nextElementSibling.focus()
                      }
                    }}
                    className="w-12 h-14 text-center text-xl font-bodoni font-bold rounded-xl premium-input"
                  />
                ))}
              </div>
              <Button type="submit" fullWidth loading={loading} disabled={otp.length < 4}>
                Verify & View Orders
              </Button>
              <button
                type="button"
                onClick={() => setStep('phone')}
                className="w-full mt-3 text-xs font-jost"
                style={{ color: 'var(--color-text-muted)' }}
              >
                ← Change number
              </button>
            </motion.form>
          )}

          {step === 'orders' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="flex items-center justify-between mb-6">
                <h1 className="font-bodoni text-2xl font-semibold" style={{ color: 'var(--color-text)' }}>
                  My Orders
                </h1>
                <button
                  onClick={() => { setStep('phone'); setOrders([]); setPhone(''); setOtp('') }}
                  className="text-xs font-jost" style={{ color: 'var(--color-accent)' }}
                >
                  Switch Account
                </button>
              </div>

              {orders.length === 0 ? (
                <div className="text-center py-16">
                  <Package size={40} className="mx-auto mb-4" style={{ color: 'var(--color-border)' }} />
                  <p className="font-bodoni text-xl mb-2" style={{ color: 'var(--color-text)' }}>No orders yet</p>
                  <p className="font-jost text-sm" style={{ color: 'var(--color-text-muted)' }}>
                    You haven't placed any orders with this number.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map(order => (
                    <div key={order._id} className="rounded-2xl overflow-hidden"
                      style={{ border: '1px solid var(--color-border)', background: 'var(--color-bg-card)' }}>
                      <div className="p-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-bodoni font-bold" style={{ color: 'var(--color-accent)' }}>
                              #{order.orderNumber}
                            </p>
                            <p className="text-xs font-jost" style={{ color: 'var(--color-text-muted)' }}>
                              {format(new Date(order.createdAt), 'MMM d, yyyy')}
                            </p>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="px-2.5 py-1 rounded-full text-xs font-jost font-semibold capitalize"
                              style={{
                                background: STATUS_COLORS[order.status] || 'var(--color-bg-alt)',
                                color: 'var(--color-text)',
                              }}>
                              {order.status}
                            </span>
                            <button onClick={() => setExpandedOrder(expandedOrder === order._id ? null : order._id)}>
                              {expandedOrder === order._id
                                ? <ChevronUp size={16} style={{ color: 'var(--color-text-muted)' }} />
                                : <ChevronDown size={16} style={{ color: 'var(--color-text-muted)' }} />}
                            </button>
                          </div>
                        </div>
                        <div className="flex items-center justify-between mt-3">
                          <span className="text-sm font-jost" style={{ color: 'var(--color-text-muted)' }}>
                            {order.items?.length} {order.items?.length === 1 ? 'item' : 'items'}
                          </span>
                          <span className="font-bodoni font-bold" style={{ color: 'var(--color-primary)' }}>
                            ₹{order.total?.toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>

                      <AnimatePresence>
                        {expandedOrder === order._id && (
                          <motion.div
                            initial={{ height: 0 }} animate={{ height: 'auto' }}
                            exit={{ height: 0 }} className="overflow-hidden"
                          >
                            <div className="px-4 pb-4 border-t space-y-3"
                              style={{ borderColor: 'var(--color-border-light)' }}>
                              <div className="pt-3">
                                {order.items?.map((item, i) => (
                                  <div key={i} className="flex items-center gap-3 py-2">
                                    <img src={item.image || `https://picsum.photos/seed/${i}/60`}
                                      alt={item.name} className="w-10 h-10 rounded-lg object-cover" />
                                    <div className="flex-1 min-w-0">
                                      <p className="text-sm font-jost truncate" style={{ color: 'var(--color-text)' }}>{item.name}</p>
                                      <p className="text-xs font-jost" style={{ color: 'var(--color-text-muted)' }}>
                                        Qty: {item.quantity} × ₹{item.price}
                                      </p>
                                    </div>
                                  </div>
                                ))}
                              </div>
                              <div className="pt-2 border-t" style={{ borderColor: 'var(--color-border-light)' }}>
                                <p className="text-xs font-jost" style={{ color: 'var(--color-text-muted)' }}>
                                  Deliver to: {order.shippingAddress?.address}, {order.shippingAddress?.city}
                                </p>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </>
  )
}
