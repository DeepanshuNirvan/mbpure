import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { CreditCard, Truck, ShieldCheck, Phone, MapPin, User, Mail } from 'lucide-react'
import { useCart } from '../hooks/useCart'
import { placeOrder } from '../api/orders'
import { useRazorpay } from '../hooks/useRazorpay'
import SEOHead from '../components/common/SEOHead'
import Button from '../components/common/Button'
import toast from 'react-hot-toast'

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Please enter a valid 10-digit Indian mobile number'),
  email: z.string().email('Invalid email').optional().or(z.literal('')),
  address: z.string().min(10, 'Please enter your complete address'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  pincode: z.string().regex(/^\d{6}$/, 'Pincode must be 6 digits'),
  paymentMethod: z.enum(['razorpay', 'cod']),
})

const formatPrice = (p) => `₹${p?.toLocaleString('en-IN')}`

const STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi', 'Jammu and Kashmir', 'Ladakh',
]

export default function CheckoutPage() {
  const navigate = useNavigate()
  const { items, subtotal, total, shippingCost, clearCart } = useCart()
  const { initiatePayment } = useRazorpay()
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { paymentMethod: 'cod' },
  })

  const paymentMethod = watch('paymentMethod')

  const onSubmit = async (formData) => {
    if (items.length === 0) {
      toast.error('Your cart is empty!')
      return
    }
    setLoading(true)

    const orderData = {
      customer: {
        name: formData.name,
        phone: formData.phone,
        email: formData.email || '',
      },
      shippingAddress: {
        address: formData.address,
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode,
      },
      items: items.map(item => ({
        product: item._id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
      })),
      subtotal,
      shippingCost,
      total,
      paymentMethod: formData.paymentMethod,
    }

    try {
      if (formData.paymentMethod === 'razorpay') {
        await initiatePayment({
          amount: total * 100,
          orderData,
          onSuccess: (data) => {
            clearCart()
            navigate(`/order-success?orderId=${data.order?.orderNumber || 'new'}`)
          },
          onFailure: () => setLoading(false),
        })
        setLoading(false)
      } else {
        const result = await placeOrder(orderData)
        clearCart()
        navigate(`/order-success?orderId=${result.order?.orderNumber}`)
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to place order. Please try again.')
      setLoading(false)
    }
  }

  const FormField = ({ name, label, icon: Icon, placeholder, type = 'text', children }) => (
    <div>
      <label className="block text-xs font-jost font-medium mb-1.5" style={{ color: 'var(--color-text-muted)' }}>
        {label}
      </label>
      <div className="relative">
        {Icon && (
          <Icon size={15} className="absolute left-3 top-1/2 -translate-y-1/2"
            style={{ color: 'var(--color-text-light)' }} />
        )}
        {children || (
          <input
            type={type}
            {...register(name)}
            placeholder={placeholder}
            className="premium-input w-full py-2.5 rounded-xl text-sm font-jost"
            style={{ paddingLeft: Icon ? '2.5rem' : '0.75rem', paddingRight: '0.75rem' }}
          />
        )}
      </div>
      {errors[name] && (
        <p className="text-xs font-jost mt-1" style={{ color: '#e05c4b' }}>
          {errors[name].message}
        </p>
      )}
    </div>
  )

  return (
    <>
      <SEOHead title="Checkout" url="/checkout" />
      <div className="pt-20 pb-16 min-h-screen" style={{ background: 'var(--color-bg)' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="font-bodoni text-2xl md:text-3xl font-semibold mb-8" style={{ color: 'var(--color-text)' }}>
            Checkout
          </h1>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Form */}
              <div className="lg:col-span-2 space-y-6">
                {/* Contact Info */}
                <div className="p-6 rounded-2xl"
                  style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border-light)' }}>
                  <h2 className="font-bodoni font-semibold text-lg mb-5" style={{ color: 'var(--color-text)' }}>
                    Contact Information
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <FormField name="name" label="Full Name *" icon={User} placeholder="Your full name" />
                    <FormField name="phone" label="Phone Number *" icon={Phone} placeholder="10-digit mobile number" type="tel" />
                    <div className="sm:col-span-2">
                      <FormField name="email" label="Email (optional)" icon={Mail} placeholder="your@email.com" type="email" />
                    </div>
                  </div>
                </div>

                {/* Shipping Address */}
                <div className="p-6 rounded-2xl"
                  style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border-light)' }}>
                  <h2 className="font-bodoni font-semibold text-lg mb-5" style={{ color: 'var(--color-text)' }}>
                    Shipping Address
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <FormField name="address" label="Street Address *" icon={MapPin} placeholder="House no, Street, Landmark..." />
                    </div>
                    <FormField name="city" label="City *" placeholder="City" />
                    <div>
                      <label className="block text-xs font-jost font-medium mb-1.5" style={{ color: 'var(--color-text-muted)' }}>
                        State *
                      </label>
                      <select
                        {...register('state')}
                        className="premium-input w-full px-3 py-2.5 rounded-xl text-sm font-jost"
                      >
                        <option value="">Select State</option>
                        {STATES.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                      {errors.state && (
                        <p className="text-xs font-jost mt-1" style={{ color: '#e05c4b' }}>{errors.state.message}</p>
                      )}
                    </div>
                    <FormField name="pincode" label="Pincode *" placeholder="6-digit pincode" />
                  </div>
                </div>

                {/* Payment Method */}
                <div className="p-6 rounded-2xl"
                  style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border-light)' }}>
                  <h2 className="font-bodoni font-semibold text-lg mb-5" style={{ color: 'var(--color-text)' }}>
                    Payment Method
                  </h2>
                  <div className="space-y-3">
                    {[
                      {
                        value: 'razorpay', icon: CreditCard,
                        label: 'Online Payment', desc: 'UPI, Cards, Net Banking via Razorpay',
                      },
                      {
                        value: 'cod', icon: Truck,
                        label: 'Cash on Delivery', desc: 'Pay when your order arrives',
                      },
                    ].map(method => (
                      <label
                        key={method.value}
                        className="flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all"
                        style={{
                          border: `1.5px solid ${paymentMethod === method.value ? 'var(--color-accent)' : 'var(--color-border)'}`,
                          background: paymentMethod === method.value ? 'rgba(212, 175, 55, 0.06)' : 'var(--color-bg)',
                        }}
                      >
                        <input type="radio" {...register('paymentMethod')} value={method.value} className="hidden" />
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                          style={{
                            background: paymentMethod === method.value ? 'rgba(212, 175, 55, 0.15)' : 'var(--color-bg-alt)',
                          }}>
                          <method.icon size={18}
                            style={{ color: paymentMethod === method.value ? 'var(--color-accent)' : 'var(--color-text-muted)' }} />
                        </div>
                        <div className="flex-1">
                          <p className="font-jost font-semibold text-sm" style={{ color: 'var(--color-text)' }}>
                            {method.label}
                          </p>
                          <p className="text-xs font-jost" style={{ color: 'var(--color-text-muted)' }}>
                            {method.desc}
                          </p>
                        </div>
                        <div className="w-4 h-4 rounded-full border-2 flex items-center justify-center"
                          style={{ borderColor: paymentMethod === method.value ? 'var(--color-accent)' : 'var(--color-border)' }}>
                          {paymentMethod === method.value && (
                            <div className="w-2 h-2 rounded-full" style={{ background: 'var(--color-accent)' }} />
                          )}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Order Summary */}
              <div>
                <div className="sticky top-24 rounded-2xl p-6"
                  style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border)' }}>
                  <h3 className="font-bodoni font-semibold text-lg mb-5" style={{ color: 'var(--color-text)' }}>
                    Order Summary
                  </h3>

                  <div className="space-y-3 mb-5 max-h-64 overflow-y-auto pr-2">
                    {items.map(item => (
                      <div key={item._id} className="flex items-center gap-3">
                        <img src={item.image || `https://picsum.photos/seed/${item._id}/60/60`}
                          alt={item.name} className="w-12 h-12 rounded-lg object-cover flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-jost truncate" style={{ color: 'var(--color-text)' }}>{item.name}</p>
                          <p className="text-xs font-jost" style={{ color: 'var(--color-text-muted)' }}>
                            Qty: {item.quantity}
                          </p>
                        </div>
                        <span className="text-sm font-bodoni font-bold flex-shrink-0"
                          style={{ color: 'var(--color-primary)' }}>
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t pt-4 space-y-2 mb-5" style={{ borderColor: 'var(--color-border)' }}>
                    <div className="flex justify-between text-sm font-jost">
                      <span style={{ color: 'var(--color-text-muted)' }}>Subtotal</span>
                      <span style={{ color: 'var(--color-text)' }}>{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-sm font-jost">
                      <span style={{ color: 'var(--color-text-muted)' }}>Shipping</span>
                      <span style={{ color: shippingCost === 0 ? 'var(--color-primary)' : 'var(--color-text)' }}>
                        {shippingCost === 0 ? 'FREE' : formatPrice(shippingCost)}
                      </span>
                    </div>
                    <div className="flex justify-between pt-2 border-t" style={{ borderColor: 'var(--color-border)' }}>
                      <span className="font-jost font-semibold" style={{ color: 'var(--color-text)' }}>Total</span>
                      <span className="font-bodoni font-bold text-xl" style={{ color: 'var(--color-primary)' }}>
                        {formatPrice(total)}
                      </span>
                    </div>
                  </div>

                  <Button type="submit" fullWidth size="lg" loading={loading}>
                    {paymentMethod === 'cod' ? 'Place Order' : 'Proceed to Payment'}
                  </Button>

                  <div className="flex items-center justify-center gap-1.5 mt-3 text-xs font-jost"
                    style={{ color: 'var(--color-text-muted)' }}>
                    <ShieldCheck size={12} style={{ color: 'var(--color-accent)' }} />
                    Secure & encrypted checkout
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}
