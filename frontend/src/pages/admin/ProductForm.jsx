import React, { useState, useEffect, useRef } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useQuery, useMutation } from '@tanstack/react-query'
import { adminGetProduct, adminCreateProduct, adminUpdateProduct, adminGetCategories } from '../../api/admin'
import { Upload, X, Plus, ArrowLeft } from 'lucide-react'
import toast from 'react-hot-toast'

export default function ProductForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = !!id
  const fileRef = useRef(null)
  const [imagePreviews, setImagePreviews] = useState([])
  const [tags, setTags] = useState([])
  const [tagInput, setTagInput] = useState('')
  const [nutritionalInfo, setNutritionalInfo] = useState([{ key: '', value: '' }])

  const { data: productData } = useQuery({
    queryKey: ['admin', 'product', id],
    queryFn: () => adminGetProduct(id),
    enabled: isEdit,
  })

  const { data: categoriesData } = useQuery({
    queryKey: ['admin', 'categories'],
    queryFn: adminGetCategories,
  })

  const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm({
    defaultValues: { isActive: true, isFeatured: false, isBestSeller: false, isNew: false },
  })

  useEffect(() => {
    if (productData?.product) {
      const p = productData.product
      reset(p)
      setTags(p.tags || [])
      if (p.nutritionalInfo) {
        setNutritionalInfo(Object.entries(p.nutritionalInfo).map(([key, value]) => ({ key, value })))
      }
      if (p.images) {
        setImagePreviews(p.images.map(img => ({ url: img.url || img, existing: true })))
      }
    }
  }, [productData, reset])

  const mutation = useMutation({
    mutationFn: (formData) => isEdit ? adminUpdateProduct(id, formData) : adminCreateProduct(formData),
    onSuccess: () => {
      toast.success(isEdit ? 'Product updated!' : 'Product created!')
      navigate('/admin/products')
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to save product'),
  })

  const onSubmit = (data) => {
    const formData = new FormData()
    Object.entries(data).forEach(([key, val]) => {
      if (val !== undefined && val !== null && key !== 'images') {
        formData.append(key, typeof val === 'boolean' ? String(val) : val)
      }
    })
    formData.append('tags', JSON.stringify(tags))

    const nutritionalObj = {}
    nutritionalInfo.filter(n => n.key).forEach(n => { nutritionalObj[n.key] = n.value })
    formData.append('nutritionalInfo', JSON.stringify(nutritionalObj))

    // Append new files
    imagePreviews.forEach(img => {
      if (img.file) formData.append('images', img.file)
    })

    mutation.mutate(formData)
  }

  const handleImageAdd = (e) => {
    const files = Array.from(e.target.files)
    files.forEach(file => {
      const url = URL.createObjectURL(file)
      setImagePreviews(prev => [...prev, { url, file }])
    })
  }

  const removeImage = (index) => {
    setImagePreviews(prev => prev.filter((_, i) => i !== index))
  }

  const addTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()])
      setTagInput('')
    }
  }

  const ToggleField = ({ name, label }) => {
    const value = watch(name)
    return (
      <label className="flex items-center justify-between p-3 rounded-xl border cursor-pointer"
        style={{ borderColor: value ? '#D4AF37' : '#e5e7eb', background: value ? 'rgba(212,175,55,0.05)' : 'white' }}>
        <span className="text-sm font-jost font-medium text-gray-700">{label}</span>
        <div className="w-10 h-5 rounded-full relative transition-colors"
          style={{ background: value ? '#D4AF37' : '#e5e7eb' }}
          onClick={() => setValue(name, !value)}>
          <div className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all"
            style={{ left: value ? 'calc(100% - 18px)' : '2px' }} />
        </div>
      </label>
    )
  }

  const categories = categoriesData?.categories || categoriesData || []

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => navigate('/admin/products')}
          className="p-2 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors">
          <ArrowLeft size={18} className="text-gray-600" />
        </button>
        <div>
          <h1 className="font-bodoni font-semibold text-2xl text-gray-900">
            {isEdit ? 'Edit Product' : 'Add New Product'}
          </h1>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Fields */}
          <div className="lg:col-span-2 space-y-5">
            {/* Basic Info */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h2 className="font-jost font-semibold text-gray-900 mb-4">Basic Information</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-jost font-medium text-gray-600 mb-1.5">Product Name *</label>
                  <input {...register('name', { required: true })}
                    placeholder="Enter product name"
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm font-jost focus:outline-none focus:border-yellow-400" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-jost font-medium text-gray-600 mb-1.5">Price (₹) *</label>
                    <input type="number" {...register('price', { required: true, min: 0 })}
                      placeholder="0"
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm font-jost focus:outline-none focus:border-yellow-400" />
                  </div>
                  <div>
                    <label className="block text-xs font-jost font-medium text-gray-600 mb-1.5">Compare Price (₹)</label>
                    <input type="number" {...register('comparePrice', { min: 0 })}
                      placeholder="Original price"
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm font-jost focus:outline-none focus:border-yellow-400" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-jost font-medium text-gray-600 mb-1.5">Stock Quantity</label>
                    <input type="number" {...register('stock', { min: 0 })}
                      placeholder="0"
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm font-jost focus:outline-none focus:border-yellow-400" />
                  </div>
                  <div>
                    <label className="block text-xs font-jost font-medium text-gray-600 mb-1.5">Unit</label>
                    <input {...register('unit')} placeholder="e.g., 100g, 250ml"
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm font-jost focus:outline-none focus:border-yellow-400" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-jost font-medium text-gray-600 mb-1.5">Category</label>
                  <select {...register('category')}
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm font-jost focus:outline-none focus:border-yellow-400">
                    <option value="">Select Category</option>
                    {categories.map(cat => (
                      <option key={cat._id} value={cat._id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h2 className="font-jost font-semibold text-gray-900 mb-4">Description</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-jost font-medium text-gray-600 mb-1.5">Short Description</label>
                  <input {...register('shortDescription')} placeholder="Brief one-line description"
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm font-jost focus:outline-none focus:border-yellow-400" />
                </div>
                <div>
                  <label className="block text-xs font-jost font-medium text-gray-600 mb-1.5">Full Description</label>
                  <textarea {...register('description')} rows={5} placeholder="Detailed product description..."
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm font-jost focus:outline-none focus:border-yellow-400 resize-none" />
                </div>
              </div>
            </div>

            {/* Tags */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h2 className="font-jost font-semibold text-gray-900 mb-4">Tags</h2>
              <div className="flex gap-2 mb-3">
                <input value={tagInput} onChange={e => setTagInput(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addTag() } }}
                  placeholder="Add tag and press Enter"
                  className="flex-1 px-3 py-2 rounded-xl border border-gray-200 text-sm font-jost focus:outline-none focus:border-yellow-400" />
                <button type="button" onClick={addTag}
                  className="px-4 py-2 rounded-xl bg-gray-100 text-sm font-jost hover:bg-gray-200 transition-colors">
                  Add
                </button>
              </div>
              {tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {tags.map(tag => (
                    <span key={tag} className="flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-jost"
                      style={{ background: 'rgba(212,175,55,0.1)', color: '#a0780a', border: '1px solid rgba(212,175,55,0.3)' }}>
                      {tag}
                      <button type="button" onClick={() => setTags(prev => prev.filter(t => t !== tag))}>
                        <X size={12} />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Nutritional Info */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h2 className="font-jost font-semibold text-gray-900 mb-4">Nutritional Information</h2>
              <div className="space-y-2 mb-3">
                {nutritionalInfo.map((item, i) => (
                  <div key={i} className="flex gap-2">
                    <input value={item.key}
                      onChange={e => setNutritionalInfo(prev => prev.map((n, j) => j === i ? {...n, key: e.target.value} : n))}
                      placeholder="Nutrient (e.g., Protein)"
                      className="flex-1 px-3 py-2 rounded-xl border border-gray-200 text-sm font-jost focus:outline-none focus:border-yellow-400" />
                    <input value={item.value}
                      onChange={e => setNutritionalInfo(prev => prev.map((n, j) => j === i ? {...n, value: e.target.value} : n))}
                      placeholder="Value (e.g., 20g)"
                      className="flex-1 px-3 py-2 rounded-xl border border-gray-200 text-sm font-jost focus:outline-none focus:border-yellow-400" />
                    <button type="button" onClick={() => setNutritionalInfo(prev => prev.filter((_, j) => j !== i))}
                      className="p-2 text-red-400 hover:bg-red-50 rounded-xl transition-colors">
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
              <button type="button"
                onClick={() => setNutritionalInfo(prev => [...prev, { key: '', value: '' }])}
                className="flex items-center gap-1.5 text-sm font-jost text-gray-500 hover:text-gray-700">
                <Plus size={14} /> Add Row
              </button>
            </div>

            {/* SEO */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h2 className="font-jost font-semibold text-gray-900 mb-4">SEO</h2>
              <div className="space-y-3">
                <input {...register('seoTitle')} placeholder="SEO Title (leave blank to use product name)"
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm font-jost focus:outline-none focus:border-yellow-400" />
                <textarea {...register('seoDescription')} rows={2} placeholder="Meta description..."
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm font-jost focus:outline-none focus:border-yellow-400 resize-none" />
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-5">
            {/* Images */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h2 className="font-jost font-semibold text-gray-900 mb-4">Images</h2>
              <div className="grid grid-cols-3 gap-2 mb-3">
                {imagePreviews.map((img, i) => (
                  <div key={i} className="relative aspect-square rounded-xl overflow-hidden">
                    <img src={img.url} alt="" className="w-full h-full object-cover" />
                    <button type="button" onClick={() => removeImage(i)}
                      className="absolute top-1 right-1 w-5 h-5 rounded-full bg-red-500 flex items-center justify-center">
                      <X size={10} className="text-white" />
                    </button>
                  </div>
                ))}
                <button type="button" onClick={() => fileRef.current?.click()}
                  className="aspect-square rounded-xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center gap-1 hover:border-yellow-400 transition-colors">
                  <Upload size={16} className="text-gray-400" />
                  <span className="text-[10px] font-jost text-gray-400">Add</span>
                </button>
              </div>
              <input ref={fileRef} type="file" accept="image/*" multiple className="hidden" onChange={handleImageAdd} />
            </div>

            {/* Toggles */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h2 className="font-jost font-semibold text-gray-900 mb-4">Product Flags</h2>
              <div className="space-y-2">
                <ToggleField name="isActive" label="Active (visible in store)" />
                <ToggleField name="isFeatured" label="Featured" />
                <ToggleField name="isBestSeller" label="Best Seller" />
                <ToggleField name="isNew" label="New Arrival" />
              </div>
            </div>

            {/* Custom Badge */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h2 className="font-jost font-semibold text-gray-900 mb-3">Custom Badge</h2>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-jost font-medium text-gray-600 mb-1.5">Badge Text</label>
                  <input {...register('customBadge')} placeholder="e.g. Hot Offer, Today's Pick"
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm font-jost focus:outline-none focus:border-yellow-400" />
                  <p className="text-[11px] font-jost text-gray-400 mt-1">Overrides Best Seller badge when set</p>
                </div>
                <div>
                  <label className="block text-xs font-jost font-medium text-gray-600 mb-2">Badge Color</label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { key: 'gold', bg: '#D4AF37', label: 'Gold' },
                      { key: 'red', bg: '#e63946', label: 'Red' },
                      { key: 'green', bg: '#2d6a4f', label: 'Green' },
                      { key: 'blue', bg: '#1d3557', label: 'Blue' },
                      { key: 'purple', bg: '#6a0572', label: 'Purple' },
                      { key: 'orange', bg: '#e07a5f', label: 'Orange' },
                    ].map(color => {
                      const selected = watch('badgeColor') === color.key
                      return (
                        <button key={color.key} type="button"
                          onClick={() => setValue('badgeColor', color.key)}
                          title={color.label}
                          className="w-7 h-7 rounded-full border-2 transition-all"
                          style={{
                            background: color.bg,
                            borderColor: selected ? '#1a1a1a' : 'transparent',
                            transform: selected ? 'scale(1.2)' : 'scale(1)',
                          }} />
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Submit */}
            <button type="submit" disabled={mutation.isLoading}
              className="w-full py-3.5 rounded-xl font-jost font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-50"
              style={{ background: 'linear-gradient(135deg, #D4AF37, #FFD700)' }}>
              {mutation.isLoading ? (
                <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              ) : isEdit ? 'Update Product' : 'Create Product'}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
