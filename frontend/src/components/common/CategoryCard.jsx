import React, { memo } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

function CategoryCard({ category, index = 0 }) {
  if (!category) return null
  const { name, slug, image, productCount, description } = category
  const imgUrl = image || `https://picsum.photos/seed/${slug}/400/300`

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
    >
      <Link to={`/products?category=${slug}`} className="block group">
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="relative overflow-hidden rounded-2xl aspect-[4/3]"
          style={{ boxShadow: '0 4px 24px var(--color-shadow)' }}
        >
          <img
            src={imgUrl}
            alt={name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0"
            style={{
              background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)'
            }} />

          {/* Gold accent overlay on hover */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300"
            style={{ background: 'var(--color-accent)' }} />

          {/* Content */}
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <h3 className="font-bodoni font-semibold text-lg text-white mb-0.5 leading-snug">
              {name}
            </h3>
            {productCount !== undefined && (
              <p className="text-xs font-jost" style={{ color: 'rgba(255,255,255,0.7)' }}>
                {productCount} Products
              </p>
            )}
          </div>

          {/* Arrow icon */}
          <div className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center
            opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300"
            style={{ background: 'var(--color-accent)' }}>
            <ArrowRight size={14} className="text-white" />
          </div>
        </motion.div>
      </Link>
    </motion.div>
  )
}

export default memo(CategoryCard)
