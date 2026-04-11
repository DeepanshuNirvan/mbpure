import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Search, Eye, Download, ChevronDown } from 'lucide-react'
import { adminGetOrders, adminUpdateOrderStatus, adminExportOrders } from '../../api/admin'
import { format } from 'date-fns'
import toast from 'react-hot-toast'

const STATUSES = ['all', 'pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled']

const STATUS_COLORS = {
  pending: { bg: '#fef3c7', text: '#92400e' },
  confirmed: { bg: '#dbeafe', text: '#1e40af' },
  processing: { bg: '#ede9fe', text: '#5b21b6' },
  shipped: { bg: '#ffedd5', text: '#9a3412' },
  delivered: { bg: '#dcfce7', text: '#166534' },
  cancelled: { bg: '#fee2e2', text: '#991b1b' },
}

export default function AdminOrders() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [page, setPage] = useState(1)
  const queryClient = useQueryClient()

  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'orders', { search, status: statusFilter, page }],
    queryFn: () => adminGetOrders({
      search,
      status: statusFilter === 'all' ? '' : statusFilter,
      page,
      limit: 15,
    }),
  })

  const statusMutation = useMutation({
    mutationFn: ({ id, status }) => adminUpdateOrderStatus(id, status),
    onSuccess: () => { toast.success('Status updated'); queryClient.invalidateQueries(['admin', 'orders']) },
    onError: () => toast.error('Failed to update status'),
  })

  const orders = data?.orders || data?.data || []
  const totalPages = data?.pagination?.totalPages || data?.totalPages || 1

  const handleExport = async () => {
    try {
      const response = await adminExportOrders({ status: statusFilter === 'all' ? '' : statusFilter, search })
      const url = URL.createObjectURL(new Blob([response.data]))
      const a = document.createElement('a')
      a.href = url
      a.download = `orders-${format(new Date(), 'yyyy-MM-dd')}.csv`
      a.click()
    } catch { toast.error('Export failed') }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-bodoni font-semibold text-2xl text-gray-900">Orders</h1>
          <p className="text-sm font-jost text-gray-500">{data?.pagination?.total || data?.total || 0} total orders</p>
        </div>
        <button onClick={handleExport}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-jost font-medium border border-gray-200 hover:bg-gray-50 transition-colors">
          <Download size={15} className="text-gray-600" />
          Export CSV
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-5 flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={search} onChange={e => { setSearch(e.target.value); setPage(1) }}
            placeholder="Search by order # or customer..."
            className="w-full pl-8 pr-4 py-2 rounded-xl border border-gray-200 text-sm font-jost focus:outline-none focus:border-yellow-400" />
        </div>
        <div className="flex flex-wrap gap-2">
          {STATUSES.map(s => (
            <button key={s} onClick={() => { setStatusFilter(s); setPage(1) }}
              className="px-3 py-1.5 rounded-full text-xs font-jost font-medium capitalize transition-all"
              style={{
                background: statusFilter === s ? (STATUS_COLORS[s]?.bg || '#1a4a2e') : '#f9fafb',
                color: statusFilter === s ? (STATUS_COLORS[s]?.text || 'white') : '#6b7280',
                border: `1px solid ${statusFilter === s ? (STATUS_COLORS[s]?.text || '#1a4a2e') : '#e5e7eb'}`,
              }}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          {isLoading ? (
            <div className="py-20 text-center">
              <div className="w-8 h-8 border-2 border-yellow-400 border-t-transparent rounded-full animate-spin mx-auto" />
            </div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  {['Order', 'Customer', 'Items', 'Total', 'Payment', 'Status', 'Date', 'Actions'].map(col => (
                    <th key={col} className="text-left px-4 py-3 text-[11px] font-jost font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="px-4 py-3">
                      <Link to={`/admin/orders/${order.id}`}
                        className="text-sm font-jost font-bold" style={{ color: '#D4AF37' }}>
                        #{order.orderNumber}
                      </Link>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm font-jost font-medium text-gray-800">{order.customer?.name}</p>
                      <p className="text-[11px] font-jost text-gray-400">{order.customer?.phone}</p>
                    </td>
                    <td className="px-4 py-3 text-sm font-jost text-gray-600">{order.items?.length}</td>
                    <td className="px-4 py-3 text-sm font-jost font-bold text-gray-900">
                      ₹{order.total?.toLocaleString('en-IN')}
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs font-jost px-2 py-1 rounded-full bg-gray-100 text-gray-600 capitalize">
                        {order.paymentMethod}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="relative">
                        <select
                          value={order.status}
                          onChange={e => statusMutation.mutate({ id: order.id, status: e.target.value })}
                          className="appearance-none px-3 py-1.5 rounded-full text-[11px] font-jost font-semibold capitalize pr-6 cursor-pointer focus:outline-none"
                          style={{
                            background: STATUS_COLORS[order.status]?.bg || '#f9fafb',
                            color: STATUS_COLORS[order.status]?.text || '#374151',
                          }}
                        >
                          {STATUSES.filter(s => s !== 'all').map(s => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs font-jost text-gray-500">
                      {format(new Date(order.createdAt), 'MMM d, yyyy')}
                    </td>
                    <td className="px-4 py-3">
                      <Link to={`/admin/orders/${order.id}`}
                        className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors inline-flex">
                        <Eye size={14} className="text-gray-500" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {totalPages > 1 && (
          <div className="flex justify-center gap-2 p-4 border-t border-gray-100">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(pg => (
              <button key={pg} onClick={() => setPage(pg)}
                className="w-8 h-8 rounded-lg text-xs font-jost font-semibold"
                style={{
                  background: pg === page ? '#1a4a2e' : 'transparent',
                  color: pg === page ? 'white' : '#6b7280',
                  border: `1px solid ${pg === page ? '#1a4a2e' : '#e5e7eb'}`,
                }}>
                {pg}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
