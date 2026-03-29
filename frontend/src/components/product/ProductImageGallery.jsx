import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'

export default function ProductImageGallery({ images = [], productName = '' }) {
  const [current, setCurrent] = useState(0)
  const [zoomed, setZoomed] = useState(false)
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 })

  const imgList = images.length > 0
    ? images.map(img => img.url || img)
    : [`https://picsum.photos/seed/${productName}/600/600`]

  const prev = () => setCurrent(p => (p - 1 + imgList.length) % imgList.length)
  const next = () => setCurrent(p => (p + 1) % imgList.length)

  const handleMouseMove = (e) => {
    if (!zoomed) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setZoomPos({ x, y })
  }

  return (
    <div className="space-y-3">
      {/* Main Image */}
      <div
        className="relative aspect-square rounded-2xl overflow-hidden cursor-zoom-in"
        style={{
          background: 'var(--color-bg-alt)',
          border: '1px solid var(--color-border)',
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setZoomed(false)}
        onClick={() => setZoomed(!zoomed)}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={current}
            src={imgList[current]}
            alt={`${productName} - ${current + 1}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="w-full h-full object-cover transition-transform duration-150"
            style={zoomed ? {
              transform: 'scale(2)',
              transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
              cursor: 'zoom-out',
            } : {}}
            draggable={false}
          />
        </AnimatePresence>

        {/* Navigation arrows */}
        {imgList.length > 1 && (
          <>
            <button
              onClick={(e) => { e.stopPropagation(); prev() }}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
            >
              <ChevronLeft size={16} className="text-white" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); next() }}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
            >
              <ChevronRight size={16} className="text-white" />
            </button>
          </>
        )}

        {/* Zoom hint */}
        <div className="absolute top-3 right-3 px-2 py-1 rounded-lg flex items-center gap-1"
          style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}>
          <ZoomIn size={12} className="text-white" />
          <span className="text-[10px] text-white font-jost">Click to zoom</span>
        </div>
      </div>

      {/* Thumbnails */}
      {imgList.length > 1 && (
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
          {imgList.map((img, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden transition-all"
              style={{
                border: `2px solid ${i === current ? 'var(--color-accent)' : 'var(--color-border)'}`,
                opacity: i === current ? 1 : 0.6,
              }}
            >
              <img src={img} alt={`thumb ${i + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
