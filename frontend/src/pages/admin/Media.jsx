import React, { useRef, useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { adminGetMedia, adminUploadMedia, adminDeleteMedia } from '../../api/admin'
import { Upload, Trash2, Copy, Check, Image } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Media() {
  const fileRef = useRef(null)
  const [copiedId, setCopiedId] = useState(null)
  const queryClient = useQueryClient()

  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'media'],
    queryFn: adminGetMedia,
  })

  const uploadMutation = useMutation({
    mutationFn: (formData) => adminUploadMedia(formData),
    onSuccess: () => { toast.success('Uploaded!'); queryClient.invalidateQueries(['admin', 'media']) },
    onError: () => toast.error('Upload failed'),
  })

  const deleteMutation = useMutation({
    mutationFn: adminDeleteMedia,
    onSuccess: () => { toast.success('Deleted'); queryClient.invalidateQueries(['admin', 'media']) },
  })

  const handleUpload = (e) => {
    const files = Array.from(e.target.files)
    const formData = new FormData()
    files.forEach(file => formData.append('files', file))
    uploadMutation.mutate(formData)
  }

  const handleCopy = (url, id) => {
    navigator.clipboard.writeText(url)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
    toast.success('URL copied!')
  }

  const media = data?.media || data || []

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-bodoni font-semibold text-2xl text-gray-900">Media Library</h1>
        <button
          onClick={() => fileRef.current?.click()}
          disabled={uploadMutation.isLoading}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-jost font-semibold text-white disabled:opacity-50"
          style={{ background: 'linear-gradient(135deg, #1a4a2e, #2a6b43)' }}>
          {uploadMutation.isLoading ? (
            <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
          ) : <Upload size={16} />}
          Upload Files
        </button>
        <input ref={fileRef} type="file" accept="image/*" multiple className="hidden" onChange={handleUpload} />
      </div>

      {isLoading ? (
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          {Array(12).fill(0).map((_, i) => (
            <div key={i} className="aspect-square rounded-xl bg-gray-100 animate-pulse" />
          ))}
        </div>
      ) : media.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20">
          <Image size={40} className="text-gray-300 mb-3" />
          <p className="font-jost text-gray-500">No media files yet</p>
          <button onClick={() => fileRef.current?.click()}
            className="mt-3 text-sm font-jost" style={{ color: '#D4AF37' }}>
            Upload your first image
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {media.map((item) => (
            <div key={item._id} className="relative group aspect-square rounded-xl overflow-hidden bg-gray-100">
              <img src={item.url} alt={item.filename} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                <button
                  onClick={() => handleCopy(item.url, item._id)}
                  className="p-2 rounded-lg bg-white/20 hover:bg-white/30 transition-colors"
                  title="Copy URL">
                  {copiedId === item._id
                    ? <Check size={14} className="text-green-400" />
                    : <Copy size={14} className="text-white" />}
                </button>
                <button
                  onClick={() => { if (window.confirm('Delete this file?')) deleteMutation.mutate(item._id) }}
                  className="p-2 rounded-lg bg-red-500/80 hover:bg-red-500 transition-colors">
                  <Trash2 size={14} className="text-white" />
                </button>
              </div>
              <p className="absolute bottom-0 left-0 right-0 p-1.5 text-[10px] font-jost text-white truncate bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                {item.filename}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
