import React, { useState, useEffect, useRef } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useQuery, useMutation } from '@tanstack/react-query'
import { adminGetBlog, adminCreateBlog, adminUpdateBlog } from '../../api/admin'
import { ArrowLeft, Upload, X, Plus } from 'lucide-react'
import toast from 'react-hot-toast'

export default function BlogForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = !!id
  const fileRef = useRef(null)
  const [featuredImage, setFeaturedImage] = useState(null)
  const [imagePreview, setImagePreview] = useState('')
  const [tags, setTags] = useState([])
  const [tagInput, setTagInput] = useState('')

  const { data } = useQuery({
    queryKey: ['admin', 'blog', id],
    queryFn: () => adminGetBlog(id),
    enabled: isEdit,
  })

  const { register, handleSubmit, setValue, watch, reset } = useForm({
    defaultValues: { isPublished: false },
  })

  useEffect(() => {
    if (data?.blog) {
      reset(data.blog)
      setTags(data.blog.tags || [])
      setImagePreview(data.blog.featuredImage || '')
    }
  }, [data, reset])

  const mutation = useMutation({
    mutationFn: (formData) => isEdit ? adminUpdateBlog(id, formData) : adminCreateBlog(formData),
    onSuccess: () => { toast.success(isEdit ? 'Blog updated!' : 'Blog created!'); navigate('/admin/blogs') },
    onError: () => toast.error('Failed to save'),
  })

  const onSubmit = (data) => {
    const formData = new FormData()
    Object.entries(data).forEach(([key, val]) => {
      if (val !== undefined && val !== null) {
        formData.append(key, typeof val === 'boolean' ? String(val) : val)
      }
    })
    formData.append('tags', JSON.stringify(tags))
    if (featuredImage) formData.append('featuredImageFile', featuredImage)
    mutation.mutate(formData)
  }

  const addTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()])
      setTagInput('')
    }
  }

  const isPublished = watch('isPublished')

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => navigate('/admin/blogs')}
          className="p-2 rounded-xl border border-gray-200 hover:bg-gray-50">
          <ArrowLeft size={18} className="text-gray-600" />
        </button>
        <h1 className="font-bodoni font-semibold text-2xl text-gray-900">
          {isEdit ? 'Edit Blog Post' : 'New Blog Post'}
        </h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main */}
          <div className="lg:col-span-2 space-y-5">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-4">
              <div>
                <label className="block text-xs font-jost font-medium text-gray-600 mb-1.5">Title *</label>
                <input {...register('title', { required: true })} placeholder="Blog post title"
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm font-jost focus:outline-none focus:border-yellow-400" />
              </div>
              <div>
                <label className="block text-xs font-jost font-medium text-gray-600 mb-1.5">Slug</label>
                <input {...register('slug')} placeholder="url-friendly-slug (auto-generated if blank)"
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm font-jost focus:outline-none focus:border-yellow-400" />
              </div>
              <div>
                <label className="block text-xs font-jost font-medium text-gray-600 mb-1.5">Excerpt</label>
                <textarea {...register('excerpt')} rows={2} placeholder="Short summary..."
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm font-jost focus:outline-none focus:border-yellow-400 resize-none" />
              </div>
              <div>
                <label className="block text-xs font-jost font-medium text-gray-600 mb-1.5">Content *</label>
                <textarea {...register('content', { required: true })} rows={15} placeholder="Write your blog post content here... (HTML supported)"
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm font-jost focus:outline-none focus:border-yellow-400 resize-y" />
              </div>
            </div>

            {/* SEO */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-3">
              <h2 className="font-jost font-semibold text-gray-900">SEO</h2>
              <input {...register('seoTitle')} placeholder="SEO Title"
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm font-jost focus:outline-none focus:border-yellow-400" />
              <textarea {...register('seoDescription')} rows={2} placeholder="Meta description"
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm font-jost focus:outline-none focus:border-yellow-400 resize-none" />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Featured Image */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h2 className="font-jost font-semibold text-gray-900 mb-3">Featured Image</h2>
              {imagePreview && (
                <div className="relative mb-3">
                  <img src={imagePreview} alt="" className="w-full aspect-video object-cover rounded-xl" />
                  <button type="button"
                    onClick={() => { setFeaturedImage(null); setImagePreview('') }}
                    className="absolute top-2 right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                    <X size={12} className="text-white" />
                  </button>
                </div>
              )}
              <button type="button" onClick={() => fileRef.current?.click()}
                className="w-full py-3 border-2 border-dashed border-gray-200 rounded-xl flex items-center justify-center gap-2 text-sm font-jost text-gray-500 hover:border-yellow-400 hover:text-yellow-600 transition-colors">
                <Upload size={16} />
                Upload Image
              </button>
              <input ref={fileRef} type="file" accept="image/*" className="hidden"
                onChange={e => {
                  const file = e.target.files[0]
                  if (file) { setFeaturedImage(file); setImagePreview(URL.createObjectURL(file)) }
                }} />
            </div>

            {/* Tags */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h2 className="font-jost font-semibold text-gray-900 mb-3">Tags</h2>
              <div className="flex gap-2 mb-3">
                <input value={tagInput} onChange={e => setTagInput(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addTag() } }}
                  placeholder="Add tag..."
                  className="flex-1 px-3 py-2 rounded-xl border border-gray-200 text-sm font-jost focus:outline-none focus:border-yellow-400" />
                <button type="button" onClick={addTag}
                  className="px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors">
                  <Plus size={14} className="text-gray-600" />
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {tags.map(tag => (
                  <span key={tag} className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-jost"
                    style={{ background: 'rgba(212,175,55,0.1)', color: '#a0780a' }}>
                    {tag}
                    <button type="button" onClick={() => setTags(prev => prev.filter(t => t !== tag))}>
                      <X size={10} />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* Badge */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h2 className="font-jost font-semibold text-gray-900 mb-3">Overlay Badge</h2>
              <input {...register('badgeLabel')} placeholder="e.g. Featured, Trending, Must Read"
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm font-jost focus:outline-none focus:border-yellow-400" />
              <p className="text-[11px] font-jost text-gray-400 mt-1">Shows as overlay on blog card image</p>
            </div>

            {/* Publish */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <label className="flex items-center justify-between cursor-pointer">
                <span className="font-jost font-medium text-sm text-gray-700">Published</span>
                <div className="w-10 h-5 rounded-full relative transition-colors"
                  style={{ background: isPublished ? '#22c55e' : '#e5e7eb' }}
                  onClick={() => setValue('isPublished', !isPublished)}>
                  <div className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all"
                    style={{ left: isPublished ? 'calc(100% - 18px)' : '2px' }} />
                </div>
              </label>
            </div>

            {/* Submit */}
            <button type="submit" disabled={mutation.isPending}
              className="w-full py-3.5 rounded-xl font-jost font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-50"
              style={{ background: 'linear-gradient(135deg, #D4AF37, #FFD700)' }}>
              {mutation.isPending ? (
                <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              ) : isEdit ? 'Update Post' : 'Publish Post'}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
