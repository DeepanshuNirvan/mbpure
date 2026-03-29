import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, X, Filter, SlidersHorizontal } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { getCategories } from '../../api/categories'

const sortOptions = [
  { value: '', label: 'Default' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest First' },
  { value: 'bestseller', label: 'Best Sellers' },
]

export default function ProductFilter({ filters, onChange, onReset, filterCount = 0 }) {
  const [expandedSections, setExpandedSections] = useState(['category', 'price', 'sort'])
  const { data } = useQuery({ queryKey: ['categories'], queryFn: getCategories })
  const categories = data?.categories || data || []

  const toggle = (section) => {
    setExpandedSections(prev =>
      prev.includes(section) ? prev.filter(s => s !== section) : [...prev, section]
    )
  }

  const isExpanded = (section) => expandedSections.includes(section)

  const Section = ({ id, title, children }) => (
    <div className="border-b" style={{ borderColor: 'var(--color-border-light)' }}>
      <button
        onClick={() => toggle(id)}
        className="flex items-center justify-between w-full py-3 px-0 text-left"
      >
        <span className="text-sm font-jost font-semibold" style={{ color: 'var(--color-text)' }}>
          {title}
        </span>
        <ChevronDown
          size={16}
          style={{
            color: 'var(--color-text-muted)',
            transform: isExpanded(id) ? 'rotate(180deg)' : 'none',
            transition: 'transform 0.2s ease',
          }}
        />
      </button>
      <AnimatePresence>
        {isExpanded(id) && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="pb-4">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )

  return (
    <div className="space-y-0">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={16} style={{ color: 'var(--color-text-muted)' }} />
          <span className="font-jost font-semibold text-sm" style={{ color: 'var(--color-text)' }}>
            Filters
          </span>
          {filterCount > 0 && (
            <span className="px-2 py-0.5 rounded-full text-[11px] font-jost font-bold text-white"
              style={{ background: 'var(--color-accent)' }}>
              {filterCount}
            </span>
          )}
        </div>
        {filterCount > 0 && (
          <button
            onClick={onReset}
            className="text-xs font-jost flex items-center gap-1 hover:opacity-70 transition-opacity"
            style={{ color: 'var(--color-text-muted)' }}
          >
            <X size={12} />
            Clear All
          </button>
        )}
      </div>

      {/* Sort */}
      <Section id="sort" title="Sort By">
        <div className="space-y-1.5">
          {sortOptions.map(opt => (
            <button
              key={opt.value}
              onClick={() => onChange({ ...filters, sort: opt.value })}
              className="flex items-center gap-2 w-full py-1.5 text-sm font-jost text-left transition-colors"
              style={{ color: filters.sort === opt.value ? 'var(--color-accent)' : 'var(--color-text-muted)' }}
            >
              <span className={`w-3.5 h-3.5 rounded-full border flex-shrink-0 flex items-center justify-center ${
                filters.sort === opt.value ? '' : ''
              }`} style={{
                borderColor: filters.sort === opt.value ? 'var(--color-accent)' : 'var(--color-border)',
                background: filters.sort === opt.value ? 'var(--color-accent)' : 'transparent',
              }}>
                {filters.sort === opt.value && (
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                )}
              </span>
              {opt.label}
            </button>
          ))}
        </div>
      </Section>

      {/* Categories */}
      {categories.length > 0 && (
        <Section id="category" title="Category">
          <div className="space-y-1.5">
            <button
              onClick={() => onChange({ ...filters, category: '' })}
              className="flex items-center gap-2 w-full py-1.5 text-sm font-jost text-left"
              style={{ color: !filters.category ? 'var(--color-accent)' : 'var(--color-text-muted)' }}
            >
              <span className="w-3.5 h-3.5 rounded-full border flex-shrink-0 flex items-center justify-center"
                style={{
                  borderColor: !filters.category ? 'var(--color-accent)' : 'var(--color-border)',
                  background: !filters.category ? 'var(--color-accent)' : 'transparent',
                }}>
                {!filters.category && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
              </span>
              All Categories
            </button>
            {categories.map(cat => (
              <button
                key={cat._id}
                onClick={() => onChange({ ...filters, category: cat.slug })}
                className="flex items-center gap-2 w-full py-1.5 text-sm font-jost text-left"
                style={{ color: filters.category === cat.slug ? 'var(--color-accent)' : 'var(--color-text-muted)' }}
              >
                <span className="w-3.5 h-3.5 rounded-full border flex-shrink-0 flex items-center justify-center"
                  style={{
                    borderColor: filters.category === cat.slug ? 'var(--color-accent)' : 'var(--color-border)',
                    background: filters.category === cat.slug ? 'var(--color-accent)' : 'transparent',
                  }}>
                  {filters.category === cat.slug && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                </span>
                {cat.name}
              </button>
            ))}
          </div>
        </Section>
      )}

      {/* Price Range */}
      <Section id="price" title="Price Range">
        <div className="space-y-3">
          <div className="flex gap-3">
            <div className="flex-1">
              <label className="text-xs font-jost mb-1 block" style={{ color: 'var(--color-text-muted)' }}>Min ₹</label>
              <input
                type="number"
                value={filters.minPrice || ''}
                onChange={(e) => onChange({ ...filters, minPrice: e.target.value })}
                placeholder="0"
                className="premium-input w-full px-3 py-2 rounded-lg text-sm font-jost"
              />
            </div>
            <div className="flex-1">
              <label className="text-xs font-jost mb-1 block" style={{ color: 'var(--color-text-muted)' }}>Max ₹</label>
              <input
                type="number"
                value={filters.maxPrice || ''}
                onChange={(e) => onChange({ ...filters, maxPrice: e.target.value })}
                placeholder="9999"
                className="premium-input w-full px-3 py-2 rounded-lg text-sm font-jost"
              />
            </div>
          </div>
          {/* Quick price buttons */}
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'Under ₹200', min: 0, max: 200 },
              { label: '₹200-500', min: 200, max: 500 },
              { label: '₹500+', min: 500, max: '' },
            ].map(range => (
              <button
                key={range.label}
                onClick={() => onChange({ ...filters, minPrice: range.min, maxPrice: range.max })}
                className="px-3 py-1 rounded-full text-xs font-jost transition-all"
                style={{
                  background: (filters.minPrice == range.min && filters.maxPrice == range.max)
                    ? 'rgba(212, 175, 55, 0.15)' : 'var(--color-bg-alt)',
                  border: `1px solid ${(filters.minPrice == range.min && filters.maxPrice == range.max)
                    ? 'var(--color-accent)' : 'var(--color-border)'}`,
                  color: (filters.minPrice == range.min && filters.maxPrice == range.max)
                    ? 'var(--color-accent)' : 'var(--color-text-muted)',
                }}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>
      </Section>

      {/* Availability */}
      <Section id="availability" title="Availability">
        <label className="flex items-center gap-3 cursor-pointer py-1">
          <div
            className="w-10 h-5 rounded-full transition-all relative flex-shrink-0"
            style={{ background: filters.inStock ? 'var(--color-accent)' : 'var(--color-border)' }}
            onClick={() => onChange({ ...filters, inStock: !filters.inStock })}
          >
            <div className="absolute top-0.5 transition-all w-4 h-4 rounded-full bg-white shadow-sm"
              style={{ left: filters.inStock ? 'calc(100% - 18px)' : '2px' }} />
          </div>
          <span className="text-sm font-jost" style={{ color: 'var(--color-text)' }}>In Stock Only</span>
        </label>
      </Section>
    </div>
  )
}
