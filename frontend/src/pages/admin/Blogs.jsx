import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Plus, Edit2, Trash2, Eye, ToggleLeft, ToggleRight } from 'lucide-react'
import { adminGetBlogs, adminDeleteBlog, adminToggleBlogPublish } from '../../api/admin'
import { format } from 'date-fns'
import toast from 'react-hot-toast'

export default function AdminBlogs() {
  const queryClient = useQueryClient()

  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'blogs'],
    queryFn: () => adminGetBlogs(),
  })

  const deleteMutation = useMutation({
    mutationFn: adminDeleteBlog,
    onSuccess: () => { toast.success('Blog deleted'); queryClient.invalidateQueries(['admin', 'blogs']) },
  })

  const publishMutation = useMutation({
    mutationFn: ({ id, value }) => adminToggleBlogPublish(id, value),
    onSuccess: () => queryClient.invalidateQueries(['admin', 'blogs']),
  })

  const blogs = data?.blogs || data || []

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-bodoni font-semibold text-2xl text-gray-900">Blog Posts</h1>
        <Link to="/admin/blogs/new"
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-jost font-semibold text-white"
          style={{ background: 'linear-gradient(135deg, #1a4a2e, #2a6b43)' }}>
          <Plus size={16} />
          New Post
        </Link>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              {['Post', 'Author', 'Tags', 'Published', 'Date', 'Actions'].map(col => (
                <th key={col} className="text-left px-4 py-3 text-[11px] font-jost font-semibold text-gray-500 uppercase tracking-wider">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr><td colSpan={6} className="text-center py-10 text-sm font-jost text-gray-500">Loading...</td></tr>
            ) : blogs.length === 0 ? (
              <tr><td colSpan={6} className="text-center py-10 text-sm font-jost text-gray-500">No blog posts yet</td></tr>
            ) : (
              blogs.map(blog => (
                <tr key={blog._id} className="border-b border-gray-50 hover:bg-gray-50/50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {blog.featuredImage && (
                        <img src={blog.featuredImage} alt={blog.title}
                          className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                      )}
                      <div>
                        <p className="text-sm font-jost font-semibold text-gray-900 max-w-[250px] truncate">{blog.title}</p>
                        <p className="text-[11px] font-jost text-gray-400">{blog.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm font-jost text-gray-600">{blog.author?.name || 'Admin'}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {blog.tags?.slice(0, 2).map(tag => (
                        <span key={tag} className="text-[10px] px-1.5 py-0.5 rounded-full bg-gray-100 text-gray-600 font-jost">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <button onClick={() => publishMutation.mutate({ id: blog._id, value: !blog.isPublished })}>
                      {blog.isPublished
                        ? <ToggleRight size={22} style={{ color: '#22c55e' }} />
                        : <ToggleLeft size={22} className="text-gray-300" />}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-xs font-jost text-gray-500">
                    {format(new Date(blog.createdAt), 'MMM d, yyyy')}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <Link to={`/blog/${blog.slug}`} target="_blank"
                        className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                        <Eye size={14} className="text-gray-500" />
                      </Link>
                      <Link to={`/admin/blogs/edit/${blog._id}`}
                        className="p-1.5 rounded-lg hover:bg-blue-50 transition-colors">
                        <Edit2 size={14} className="text-blue-500" />
                      </Link>
                      <button
                        onClick={() => { if (window.confirm('Delete this post?')) deleteMutation.mutate(blog._id) }}
                        className="p-1.5 rounded-lg hover:bg-red-50 transition-colors">
                        <Trash2 size={14} className="text-red-500" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
