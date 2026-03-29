import React, { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { ZoomIn, ZoomOut } from 'lucide-react'

export default function ImageZoom({ src, alt, className = '' }) {
  const [zoomed, setZoomed] = useState(false)
  const [position, setPosition] = useState({ x: 50, y: 50 })
  const containerRef = useRef(null)

  const handleMouseMove = (e) => {
    if (!zoomed) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setPosition({ x, y })
  }

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden cursor-zoom-in select-none ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setZoomed(false)}
      onClick={() => setZoomed(!zoomed)}
    >
      <motion.img
        src={src}
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-200"
        style={zoomed ? {
          transform: 'scale(2)',
          transformOrigin: `${position.x}% ${position.y}%`,
          cursor: 'zoom-out',
        } : {}}
        draggable={false}
      />
      <div className="absolute top-3 right-3 p-1.5 rounded-lg opacity-60"
        style={{ background: 'rgba(0,0,0,0.5)' }}>
        {zoomed ? (
          <ZoomOut size={14} className="text-white" />
        ) : (
          <ZoomIn size={14} className="text-white" />
        )}
      </div>
    </div>
  )
}
