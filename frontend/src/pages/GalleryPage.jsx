import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ZoomIn } from 'lucide-react'
import SEOHead from '../components/common/SEOHead'
import ScrollReveal from '../components/animations/ScrollReveal'

const galleryItems = Array.from({ length: 18 }, (_, i) => ({
  id: i + 1,
  src: `https://picsum.photos/seed/gallery${i + 10}/800/600`,
  thumb: `https://picsum.photos/seed/gallery${i + 10}/400/300`,
  category: ['Spices', 'Dry Fruits', 'Products', 'Farm'][i % 4],
  title: ['Whole Spices Collection', 'Premium Dry Fruits', 'Spice Blends', 'Our Farm Partners'][i % 4],
}))

const categories = ['All', 'Spices', 'Dry Fruits', 'Products', 'Farm']

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [lightboxItem, setLightboxItem] = useState(null)

  const filtered = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter(i => i.category === activeCategory)

  return (
    <>
      <SEOHead title="Gallery" url="/gallery" />
      <div className="pt-20 pb-16 min-h-screen" style={{ background: 'var(--color-bg)' }}>
        {/* Header */}
        <div className="py-12" style={{ background: 'var(--color-bg-alt)', borderBottom: '1px solid var(--color-border-light)' }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
            <ScrollReveal>
              <p className="text-xs font-jost uppercase tracking-widest mb-2" style={{ color: 'var(--color-accent)' }}>Gallery</p>
              <h1 className="font-bodoni text-3xl sm:text-4xl font-semibold" style={{ color: 'var(--color-text)' }}>
                A Visual <span className="text-gradient-gold">Journey</span>
              </h1>
            </ScrollReveal>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="px-5 py-2 rounded-full text-sm font-jost font-medium transition-all"
                style={{
                  background: cat === activeCategory ? 'var(--color-accent)' : 'var(--color-bg-card)',
                  color: cat === activeCategory ? 'white' : 'var(--color-text-muted)',
                  border: `1px solid ${cat === activeCategory ? 'var(--color-accent)' : 'var(--color-border)'}`,
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry Grid */}
          <div className="columns-2 sm:columns-3 lg:columns-4 gap-4 space-y-4">
            {filtered.map((item, i) => (
              <ScrollReveal key={item.id} delay={i * 0.03} className="break-inside-avoid">
                <div
                  className="relative group rounded-2xl overflow-hidden cursor-pointer"
                  onClick={() => setLightboxItem(item)}
                  style={{ border: '1px solid var(--color-border-light)' }}
                >
                  <img
                    src={item.thumb}
                    alt={item.title}
                    loading="lazy"
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                    style={{ background: 'rgba(0,0,0,0.5)' }}>
                    <div className="w-10 h-10 rounded-full flex items-center justify-center"
                      style={{ background: 'rgba(212,175,55,0.9)' }}>
                      <ZoomIn size={18} className="text-white" />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)' }}>
                    <p className="text-xs font-jost text-white truncate">{item.title}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.9)' }}
            onClick={() => setLightboxItem(null)}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="relative max-w-4xl w-full"
              onClick={e => e.stopPropagation()}
            >
              <button
                onClick={() => setLightboxItem(null)}
                className="absolute -top-10 right-0 p-2 text-white/70 hover:text-white"
              >
                <X size={24} />
              </button>
              <img
                src={lightboxItem.src}
                alt={lightboxItem.title}
                className="w-full rounded-2xl"
              />
              <p className="text-center font-jost text-white/70 mt-3 text-sm">{lightboxItem.title}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
