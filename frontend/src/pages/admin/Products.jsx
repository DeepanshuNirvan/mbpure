import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Plus, Search, Edit2, Trash2, Eye, ToggleLeft, ToggleRight, Package } from 'lucide-react'
import { adminGetProducts, adminDeleteProduct, adminToggleProductField } from '../../api/admin'
import toast from 'react-hot-toast'

const formatPrice = (p) => `₹${parseFloat(p || 0).toLocaleString('en-IN')}`

export default function AdminProducts() {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const queryClient = useQueryClient()

  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'products', { search, page }],
    queryFn: () => adminGetProducts({ search, page, limit: 15 }),
  })

  const deleteMutation = useMutation({
    mutationFn: adminDeleteProduct,
    onSuccess: () => {
      toast.success('Product deleted')
      queryClient.invalidateQueries(['admin', 'products'])
    },
    onError: () => toast.error('Failed to delete product'),
  })

  const toggleMutation = useMutation({
    mutationFn: ({ id, field, value }) => adminToggleProductField(id, field, value),
    onSuccess: () => queryClient.invalidateQueries(['admin', 'products']),
    onError: () => toast.error('Failed to update'),
  })

  // paginatedResponse shape: { success, message, data: [...], pagination: { total, page, limit, totalPages } }
  const products = data?.data || []
  const pagination = data?.pagination || {}
  const totalPages = pagination.totalPages || 1

  const handleDelete = (id, name) => {
    if (window.confirm(`Delete "${name}"? This cannot be undone.`)) {
      deleteMutation.mutate(id)
    }
  }

  const handleToggle = (id, field, currentValue) => {
    toggleMutation.mutate({ id, field, value: !currentValue })
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-bodoni font-semibold text-2xl text-gray-900">Products</h1>
          <p className="text-sm font-jost text-gray-500">{pagination.total || 0} total products</p>
        </div>
        <Link to="/admin/products/new"
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-jost font-semibold text-white"
          style={{ background: 'linear-gradient(135deg, #1a4a2e, #2a6b43)' }}>
          <Plus size={16} />
          Add Product
        </Link>
      </div>

      {/* Search */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mb-5 p-4">
        <div className="relative max-w-sm">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1) }}
            placeholder="Search products..."
            className="w-full pl-9 pr-4 py-2 rounded-xl text-sm font-jost border border-gray-200 focus:outline-none focus:border-yellow-400"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          {isLoading ? (
            <div className="py-20 text-center">
              <div className="w-8 h-8 border-2 border-yellow-400 border-t-transparent rounded-full animate-spin mx-auto" />
            </div>
          ) : products.length === 0 ? (
            <div className="py-20 text-center">
              <Package size={40} className="mx-auto mb-3 text-gray-300" />
              <p className="font-jost text-gray-500">No products found</p>
            </div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  {['Product', 'Price', 'Stock', 'Category', 'Featured', 'Bestseller', 'Active', 'Actions'].map(col => (
                    <th key={col} className="text-left px-4 py-3 text-[11px] font-jost font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {products.map(product => {
                  const imgSrc = product.images?.[0]?.url || product.images?.[0] || null
                  return (
                    <tr key={product.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          {imgSrc
                            ? <img src={imgSrc} alt={product.name} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                            : <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                                <Package size={16} className="text-gray-400" />
                              </div>
                          }
                          <div>
                            <p className="text-sm font-jost font-semibold text-gray-900 max-w-[200px] truncate">{product.name}</p>
                            <p className="text-[11px] font-jost text-gray-400">{product.slug}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-sm font-jost font-bold text-gray-900">{formatPrice(product.price)}</p>
                        {product.comparePrice > product.price && (
                          <p className="text-[11px] font-jost line-through text-gray-400">{formatPrice(product.comparePrice)}</p>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm font-jost font-semibold"
                          style={{ color: product.stock === 0 ? '#ef4444' : product.stock <= 5 ? '#f59e0b' : '#22c55e' }}>
                          {product.stock}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm font-jost text-gray-600">
                        {product.category?.name || '-'}
                      </td>
                      {['isFeatured', 'isBestSeller', 'isActive'].map(field => (
                        <td key={field} className="px-4 py-3">
                          <button onClick={() => handleToggle(product.id, field, product[field])}>
                            {product[field]
                              ? <ToggleRight size={22} style={{ color: '#22c55e' }} />
                              : <ToggleLeft size={22} className="text-gray-300" />}
                          </button>
                        </td>
                      ))}
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <Link to={`/products/${product.slug}`} target="_blank"
                            className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors" title="View">
                            <Eye size={14} className="text-gray-500" />
                          </Link>
                          <Link to={`/admin/products/edit/${product.id}`}
                            className="p-1.5 rounded-lg hover:bg-blue-50 transition-colors" title="Edit">
                            <Edit2 size={14} className="text-blue-500" />
                          </Link>
                          <button
                            onClick={() => handleDelete(product.id, product.name)}
                            className="p-1.5 rounded-lg hover:bg-red-50 transition-colors" title="Delete">
                            <Trash2 size={14} className="text-red-500" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-2 p-4 border-t border-gray-100">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(pg => (
              <button key={pg} onClick={() => setPage(pg)}
                className="w-8 h-8 rounded-lg text-xs font-jost font-semibold transition-all"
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
