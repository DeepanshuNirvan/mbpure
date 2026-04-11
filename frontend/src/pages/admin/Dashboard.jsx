import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  TrendingUp, ShoppingBag, Package, Clock, ArrowRight, ArrowUp, ArrowDown
} from 'lucide-react'
import { getDashboardStats } from '../../api/admin'
import { format } from 'date-fns'

const STATUS_COLORS = {
  pending: '#f59e0b',
  confirmed: '#3b82f6',
  processing: '#8b5cf6',
  shipped: '#f97316',
  delivered: '#22c55e',
  cancelled: '#ef4444',
}

export default function Dashboard() {
  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'dashboard'],
    queryFn: getDashboardStats,
    refetchInterval: 30000,
  })

  const overview = data?.overview || {}
  const recentOrders = data?.recentOrders || []
  const topProducts = data?.topProducts || []

  const statCards = [
    {
      label: 'Total Revenue',
      value: overview.totalRevenue ? `₹${parseFloat(overview.totalRevenue).toLocaleString('en-IN')}` : '₹0',
      icon: TrendingUp,
      change: null,
      color: '#1a4a2e',
      bg: 'rgba(26, 74, 46, 0.1)',
    },
    {
      label: 'Orders Today',
      value: overview.todayOrders || 0,
      icon: ShoppingBag,
      change: null,
      color: '#3b82f6',
      bg: 'rgba(59, 130, 246, 0.1)',
    },
    {
      label: 'Active Products',
      value: overview.activeProducts || 0,
      icon: Package,
      change: null,
      color: '#D4AF37',
      bg: 'rgba(212, 175, 55, 0.1)',
    },
    {
      label: 'Pending Orders',
      value: overview.pendingOrders || 0,
      icon: Clock,
      change: null,
      color: '#f59e0b',
      bg: 'rgba(245, 158, 11, 0.1)',
    },
  ]

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-bodoni font-semibold text-2xl text-gray-900">Dashboard</h1>
        <p className="text-sm font-jost text-gray-500 mt-0.5">
          Welcome back! Here's what's happening with MB Pure.
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {statCards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="p-5 rounded-2xl bg-white border border-gray-100 shadow-sm"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: card.bg }}>
                <card.icon size={20} style={{ color: card.color }} />
              </div>
              {card.change !== null && (
                <div className={`flex items-center gap-1 text-xs font-jost font-semibold ${card.change >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                  {card.change >= 0 ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
                  {Math.abs(card.change)}%
                </div>
              )}
            </div>
            <p className="font-bodoni font-bold text-2xl text-gray-900 mb-0.5">{card.value}</p>
            <p className="text-xs font-jost text-gray-500">{card.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b border-gray-100">
            <h2 className="font-bodoni font-semibold text-gray-900">Recent Orders</h2>
            <Link to="/admin/orders" className="text-xs font-jost flex items-center gap-1"
              style={{ color: '#D4AF37' }}>
              View All <ArrowRight size={12} />
            </Link>
          </div>
          <div className="overflow-x-auto">
            {recentOrders.length > 0 ? (
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50">
                    {['Order #', 'Customer', 'Items', 'Total', 'Status', 'Date'].map(col => (
                      <th key={col} className="text-left px-4 py-3 text-[11px] font-jost font-semibold text-gray-500 uppercase tracking-wider">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="border-t border-gray-50 hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <Link to={`/admin/orders/${order.id}`}
                          className="text-sm font-jost font-semibold" style={{ color: '#D4AF37' }}>
                          #{order.orderNumber}
                        </Link>
                      </td>
                      <td className="px-4 py-3 text-sm font-jost text-gray-700">{order.customerName}</td>
                      <td className="px-4 py-3 text-sm font-jost text-gray-500">{order.customerPhone}</td>
                      <td className="px-4 py-3 text-sm font-jost font-semibold text-gray-900">
                        ₹{parseFloat(order.totalAmount || 0).toLocaleString('en-IN')}
                      </td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 rounded-full text-[11px] font-jost font-semibold capitalize"
                          style={{
                            background: (STATUS_COLORS[order.orderStatus] || '#999') + '20',
                            color: STATUS_COLORS[order.orderStatus] || '#999',
                          }}>
                          {order.orderStatus}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs font-jost text-gray-500">
                        {format(new Date(order.createdAt), 'MMM d')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="py-10 text-center">
                <p className="text-sm font-jost text-gray-500">No recent orders</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-5">
          {/* Top Products */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h2 className="font-bodoni font-semibold text-gray-900 mb-4">Top Products</h2>
            {topProducts.length > 0 ? (
              <div className="space-y-3">
                {topProducts.map((product, i) => {
                  const img = Array.isArray(product.images) ? product.images[0] : null
                  const imgUrl = img?.url || img || null
                  return (
                    <div key={product.id} className="flex items-center gap-3">
                      <span className="text-xs font-jost font-bold text-gray-400 w-4">{i + 1}</span>
                      {imgUrl
                        ? <img src={imgUrl} alt={product.name} className="w-8 h-8 rounded-lg object-cover" />
                        : <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                            <Package size={14} className="text-gray-400" />
                          </div>
                      }
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-jost font-semibold text-gray-800 truncate">{product.name}</p>
                        <p className="text-[11px] font-jost text-gray-500">{product.totalSold || 0} sold</p>
                      </div>
                      <p className="text-xs font-jost font-bold text-gray-900">₹{parseFloat(product.price).toFixed(0)}</p>
                    </div>
                  )
                })}
              </div>
            ) : (
              <p className="text-sm font-jost text-gray-500">No data yet</p>
            )}
          </div>

          {/* Order Status Summary */}
          {data?.ordersByStatus && Object.keys(data.ordersByStatus).length > 0 && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h2 className="font-bodoni font-semibold text-gray-900 mb-4">Orders by Status</h2>
              <div className="space-y-2">
                {Object.entries(data.ordersByStatus).map(([status, count]) => (
                  <div key={status} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full" style={{ background: STATUS_COLORS[status] || '#999' }} />
                      <p className="text-xs font-jost text-gray-700 capitalize">{status}</p>
                    </div>
                    <span className="text-xs font-jost font-bold text-gray-900">{count}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
