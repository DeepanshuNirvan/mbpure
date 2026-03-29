import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { adminGetOrder, adminUpdateOrderStatus } from '../../api/admin'
import { ArrowLeft, CheckCircle, Package, Truck, MapPin, Clock } from 'lucide-react'
import { format } from 'date-fns'
import toast from 'react-hot-toast'

const STATUSES = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled']

const STATUS_STEPS = [
  { key: 'pending', label: 'Order Placed', icon: Clock },
  { key: 'confirmed', label: 'Confirmed', icon: CheckCircle },
  { key: 'processing', label: 'Processing', icon: Package },
  { key: 'shipped', label: 'Shipped', icon: Truck },
  { key: 'delivered', label: 'Delivered', icon: MapPin },
]

export default function OrderDetail() {
  const { id } = useParams()
  const queryClient = useQueryClient()

  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'order', id],
    queryFn: () => adminGetOrder(id),
  })

  const mutation = useMutation({
    mutationFn: (status) => adminUpdateOrderStatus(id, status),
    onSuccess: () => { toast.success('Status updated'); queryClient.invalidateQueries(['admin', 'order', id]) },
    onError: () => toast.error('Failed to update'),
  })

  if (isLoading) return (
    <div className="flex justify-center py-20">
      <div className="w-8 h-8 border-2 border-yellow-400 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  const order = data?.order
  if (!order) return <div>Order not found</div>

  const stepIndex = STATUS_STEPS.findIndex(s => s.key === order.status)

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <Link to="/admin/orders" className="p-2 rounded-xl border border-gray-200 hover:bg-gray-50">
          <ArrowLeft size={18} className="text-gray-600" />
        </Link>
        <div>
          <h1 className="font-bodoni font-semibold text-2xl text-gray-900">Order #{order.orderNumber}</h1>
          <p className="text-sm font-jost text-gray-500">{format(new Date(order.createdAt), 'MMMM d, yyyy \'at\' h:mm a')}</p>
        </div>
        <div className="ml-auto flex items-center gap-3">
          <select
            value={order.status}
            onChange={e => mutation.mutate(e.target.value)}
            className="px-4 py-2 rounded-xl border border-gray-200 text-sm font-jost focus:outline-none focus:border-yellow-400"
          >
            {STATUSES.map(s => <option key={s} value={s} className="capitalize">{s}</option>)}
          </select>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          {/* Timeline */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h2 className="font-jost font-semibold text-gray-900 mb-5">Order Timeline</h2>
            <div className="flex items-center">
              {STATUS_STEPS.map((step, i) => {
                const done = i <= stepIndex
                const current = i === stepIndex
                return (
                  <React.Fragment key={step.key}>
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center"
                        style={{
                          background: done ? '#D4AF37' : '#f3f4f6',
                          boxShadow: current ? '0 0 0 3px rgba(212,175,55,0.3)' : 'none',
                        }}>
                        <step.icon size={14} style={{ color: done ? 'white' : '#9ca3af' }} />
                      </div>
                      <p className="text-[10px] font-jost text-center mt-1 max-w-[60px] leading-tight"
                        style={{ color: done ? '#1a4a2e' : '#9ca3af' }}>
                        {step.label}
                      </p>
                    </div>
                    {i < STATUS_STEPS.length - 1 && (
                      <div className="flex-1 h-0.5 mx-1 mt-[-12px]"
                        style={{ background: i < stepIndex ? '#D4AF37' : '#e5e7eb' }} />
                    )}
                  </React.Fragment>
                )
              })}
            </div>
          </div>

          {/* Items */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h2 className="font-jost font-semibold text-gray-900 mb-4">Order Items</h2>
            <div className="space-y-3">
              {order.items?.map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50">
                  <img src={item.image || `https://picsum.photos/seed/${i}/60`}
                    alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                  <div className="flex-1">
                    <p className="text-sm font-jost font-semibold text-gray-900">{item.name}</p>
                    <p className="text-xs font-jost text-gray-500">Qty: {item.quantity} × ₹{item.price}</p>
                  </div>
                  <p className="text-sm font-jost font-bold text-gray-900">
                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                  </p>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-100 mt-4 pt-4 space-y-2">
              <div className="flex justify-between text-sm font-jost text-gray-600">
                <span>Subtotal</span><span>₹{order.subtotal?.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-sm font-jost text-gray-600">
                <span>Shipping</span>
                <span style={{ color: order.shippingCost === 0 ? '#16a34a' : 'inherit' }}>
                  {order.shippingCost === 0 ? 'FREE' : `₹${order.shippingCost}`}
                </span>
              </div>
              <div className="flex justify-between font-jost font-bold text-gray-900 border-t border-gray-100 pt-2">
                <span>Total</span><span>₹{order.total?.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="space-y-5">
          {/* Customer */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h2 className="font-jost font-semibold text-gray-900 mb-3">Customer</h2>
            <div className="space-y-2">
              <p className="text-sm font-jost font-semibold text-gray-900">{order.customer?.name}</p>
              <p className="text-sm font-jost text-gray-600">{order.customer?.phone}</p>
              {order.customer?.email && (
                <p className="text-sm font-jost text-gray-600">{order.customer?.email}</p>
              )}
            </div>
          </div>

          {/* Shipping */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h2 className="font-jost font-semibold text-gray-900 mb-3">Shipping Address</h2>
            <div className="text-sm font-jost text-gray-600 space-y-0.5">
              <p>{order.shippingAddress?.address}</p>
              <p>{order.shippingAddress?.city}, {order.shippingAddress?.state}</p>
              <p>PIN: {order.shippingAddress?.pincode}</p>
            </div>
          </div>

          {/* Payment */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h2 className="font-jost font-semibold text-gray-900 mb-3">Payment</h2>
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-jost">
                <span className="text-gray-500">Method</span>
                <span className="font-semibold text-gray-900 capitalize">{order.paymentMethod}</span>
              </div>
              <div className="flex justify-between text-sm font-jost">
                <span className="text-gray-500">Status</span>
                <span className="font-semibold capitalize"
                  style={{ color: order.paymentStatus === 'paid' ? '#16a34a' : '#92400e' }}>
                  {order.paymentStatus || 'pending'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
