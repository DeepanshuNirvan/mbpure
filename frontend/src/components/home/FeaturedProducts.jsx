import React, { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react'
import { useBestsellers } from '../../hooks/useProducts'
import { useSettings } from '../../hooks/useSettings'
import ProductCard from '../common/ProductCard'
import SkeletonCard from '../common/SkeletonCard'
import ScrollReveal from '../animations/ScrollReveal'

export default function FeaturedProducts() {
  const { data, isLoading } = useBestsellers()
  const { settings } = useSettings()
  const rawTitle = settings?.homepageSectionTitle1 || 'Our Bestsellers'
  const titleParts = rawTitle.split(' ')
  const titlePrefix = titleParts.slice(0, -1).join(' ')
  const titleLast   = titleParts[titleParts.length - 1]
  const scrollRef = useRef(null)

  const products = data?.products || data || []

  const scroll = (dir) => {
    scrollRef.current?.scrollBy({ left: dir * 300, behavior: 'smooth' })
  }

  return (
    <section className="section-padding" style={{ background: 'var(--color-bg)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-8 md:mb-12">
          <ScrollReveal>
            <div>
              <p className="text-xs font-jost uppercase tracking-widest mb-2" style={{ color: 'var(--color-accent)' }}>
                Customer Favorites
              </p>
              <h2 className="font-bodoni text-3xl sm:text-4xl font-semibold" style={{ color: 'var(--color-text)' }}>
                {titlePrefix && <>{titlePrefix}{' '}</>}
                <span className="text-gradient-gold">{titleLast}</span>
              </h2>
              <div className="section-divider mt-4 ml-0" style={{ margin: '16px 0 0' }} />
            </div>
          </ScrollReveal>
          <ScrollReveal direction="left" delay={0.2}>
            <div className="hidden md:flex items-center gap-4">
              <button onClick={() => scroll(-1)}
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110 border"
                style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
                <ChevronLeft size={18} style={{ color: 'var(--color-text)' }} />
              </button>
              <button onClick={() => scroll(1)}
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{ background: 'var(--color-accent)' }}>
                <ChevronRight size={18} className="text-white" />
              </button>
            </div>
          </ScrollReveal>
        </div>

        {/* Desktop: Grid, Mobile: Horizontal Scroll */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {isLoading
            ? Array(8).fill(0).map((_, i) => <SkeletonCard key={i} />)
            : products.slice(0, 8).map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
        </div>

        {/* Mobile Horizontal Scroll */}
        <div
          ref={scrollRef}
          className="md:hidden flex gap-4 overflow-x-auto pb-4 hide-scrollbar mb-8"
        >
          {isLoading
            ? Array(4).fill(0).map((_, i) => (
              <div key={i} className="flex-shrink-0 w-48">
                <SkeletonCard />
              </div>
            ))
            : products.slice(0, 8).map((product, i) => (
              <div key={product.id} className="flex-shrink-0 w-48">
                <ProductCard product={product} index={i} />
              </div>
            ))}
        </div>

        {/* View All */}
        <div className="text-center">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-jost font-semibold text-sm transition-all hover:gap-4"
            style={{
              background: 'var(--color-bg-card)',
              border: '1.5px solid var(--color-accent)',
              color: 'var(--color-accent)',
            }}
          >
            View All Products
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
