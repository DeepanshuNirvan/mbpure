import React, { useState, useRef } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { Plus, Edit2, Trash2, Upload, X } from 'lucide-react'
import { adminGetCategories, adminCreateCategory, adminUpdateCategory, adminDeleteCategory } from '../../api/admin'
import toast from 'react-hot-toast'

export default function AdminCategories() {
  const [showForm, setShowForm] = useState(false)
  const [editingCategory, setEditingCategory] = useState(null)
  const [form, setForm] = useState({ name: '', description: '' })
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState('')
  const fileRef = useRef(null)
  const queryClient = useQueryClient()

  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'categories'],
    queryFn: adminGetCategories,
  })

  const createMutation = useMutation({
    mutationFn: adminCreateCategory,
    onSuccess: () => { toast.success('Category created!'); resetForm(); queryClient.invalidateQueries(['admin', 'categories']) },
    onError: () => toast.error('Failed to create category'),
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => adminUpdateCategory(id, data),
    onSuccess: () => { toast.success('Category updated!'); resetForm(); queryClient.invalidateQueries(['admin', 'categories']) },
    onError: () => toast.error('Failed to update category'),
  })

  const deleteMutation = useMutation({
    mutationFn: adminDeleteCategory,
    onSuccess: () => { toast.success('Category deleted'); queryClient.invalidateQueries(['admin', 'categories']) },
    onError: () => toast.error('Failed to delete category'),
  })

  const resetForm = () => {
    setForm({ name: '', description: '' })
    setImageFile(null)
    setImagePreview('')
    setEditingCategory(null)
    setShowForm(false)
  }

  const handleEdit = (cat) => {
    setEditingCategory(cat)
    setForm({ name: cat.name, description: cat.description || '' })
    setImagePreview(cat.image || '')
    setShowForm(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const formData = new FormData()
    formData.append('name', form.name)
    formData.append('description', form.description)
    if (imageFile) formData.append('image', imageFile)

    if (editingCategory) {
      updateMutation.mutate({ id: editingCategory._id, data: formData })
    } else {
      createMutation.mutate(formData)
    }
  }

  const categories = data?.categories || data || []

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-bodoni font-semibold text-2xl text-gray-900">Categories</h1>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-jost font-semibold text-white"
          style={{ background: 'linear-gradient(135deg, #1a4a2e, #2a6b43)' }}>
          <Plus size={16} />
          Add Category
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-jost font-semibold text-gray-900">
              {editingCategory ? 'Edit Category' : 'New Category'}
            </h2>
            <button onClick={resetForm} className="p-1 text-gray-400"><X size={18} /></button>
          </div>
          <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-jost font-medium text-gray-600 mb-1.5">Category Name *</label>
              <input value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                required placeholder="e.g., Whole Spices"
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm font-jost focus:outline-none focus:border-yellow-400" />
            </div>
            <div>
              <label className="block text-xs font-jost font-medium text-gray-600 mb-1.5">Description</label>
              <input value={form.description} onChange={e => setForm({...form, description: e.target.value})}
                placeholder="Short description"
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm font-jost focus:outline-none focus:border-yellow-400" />
            </div>
            <div>
              <label className="block text-xs font-jost font-medium text-gray-600 mb-1.5">Image</label>
              <div className="flex items-center gap-3">
                {imagePreview && (
                  <img src={imagePreview} alt="" className="w-12 h-12 rounded-xl object-cover" />
                )}
                <button type="button" onClick={() => fileRef.current?.click()}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-jost hover:bg-gray-50">
                  <Upload size={14} className="text-gray-500" />
                  Upload Image
                </button>
                <input ref={fileRef} type="file" accept="image/*" className="hidden"
                  onChange={e => {
                    const file = e.target.files[0]
                    if (file) { setImageFile(file); setImagePreview(URL.createObjectURL(file)) }
                  }} />
              </div>
            </div>
            <div className="flex items-end">
              <button type="submit" disabled={createMutation.isLoading || updateMutation.isLoading}
                className="px-6 py-2.5 rounded-xl font-jost font-semibold text-sm text-white disabled:opacity-50"
                style={{ background: '#D4AF37' }}>
                {editingCategory ? 'Update' : 'Create'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Categories Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {isLoading
          ? Array(4).fill(0).map((_, i) => (
            <div key={i} className="h-40 rounded-2xl bg-gray-100 animate-pulse" />
          ))
          : categories.map((cat, i) => (
            <motion.div
              key={cat._id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
            >
              <div className="aspect-video relative">
                <img
                  src={cat.image || `https://picsum.photos/seed/${cat.slug}/400/200`}
                  alt={cat.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 60%)' }} />
                <div className="absolute bottom-2 left-3">
                  <p className="font-bodoni font-semibold text-white text-sm">{cat.name}</p>
                  <p className="text-[11px] font-jost text-white/70">{cat.productCount || 0} products</p>
                </div>
              </div>
              <div className="p-3 flex justify-end gap-2">
                <button onClick={() => handleEdit(cat)}
                  className="p-1.5 rounded-lg hover:bg-blue-50 transition-colors">
                  <Edit2 size={14} className="text-blue-500" />
                </button>
                <button onClick={() => {
                  if (window.confirm(`Delete "${cat.name}"?`)) deleteMutation.mutate(cat._id)
                }} className="p-1.5 rounded-lg hover:bg-red-50 transition-colors">
                  <Trash2 size={14} className="text-red-500" />
                </button>
              </div>
            </motion.div>
          ))}
      </div>
    </div>
  )
}
