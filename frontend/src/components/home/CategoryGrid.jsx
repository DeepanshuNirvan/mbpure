import React from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getCategories } from '../../api/categories'
import { useSettings } from '../../hooks/useSettings'
import CategoryCard from '../common/CategoryCard'
import ScrollReveal, { StaggerReveal } from '../animations/ScrollReveal'
import { ArrowRight } from 'lucide-react'

const fallbackCategories = [
  { _id: '1', name: 'Whole Spices', slug: 'whole-spices', productCount: 24,
    image: 'https://images.unsplash.com/photo-1599598425947-5202edd56bdb?w=400&auto=format&fit=crop' },
  { _id: '2', name: 'Ground Spices', slug: 'ground-spices', productCount: 18,
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&auto=format&fit=crop' },
  { _id: '3', name: 'Dry Fruits', slug: 'dry-fruits', productCount: 15,
    image: 'https://images.unsplash.com/photo-1608797178974-15b35a64ede9?w=400&auto=format&fit=crop' },
  { _id: '4', name: 'Spice Blends', slug: 'spice-blends', productCount: 12,
    image: 'https://images.unsplash.com/photo-1506368083636-6defb67639a5?w=400&auto=format&fit=crop' },
  { _id: '5', name: 'FMCG Products', slug: 'fmcg', productCount: 30,
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&auto=format&fit=crop' },
  { _id: '6', name: 'Organic Range', slug: 'organic', productCount: 20,
    image: 'https://images.unsplash.com/photo-1502741126161-b048400d1e12?w=400&auto=format&fit=crop' },
]

export default function CategoryGrid() {
  const { data, isLoading } = useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
    staleTime: 1000 * 60 * 10,
  })
  const { settings } = useSettings()
  const rawTitle = settings?.homepageSectionTitle2 || 'Explore Our Range'
  const titleParts = rawTitle.split(' ')
  const titlePrefix = titleParts.slice(0, -1).join(' ')
  const titleLast   = titleParts[titleParts.length - 1]

  const categories = data?.categories || data || fallbackCategories

  return (
    <section className="section-padding" style={{ background: 'var(--color-bg-alt)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-10 md:mb-14">
          <p className="text-xs font-jost uppercase tracking-widest mb-2" style={{ color: 'var(--color-accent)' }}>
            Explore
          </p>
          <h2 className="font-bodoni text-3xl sm:text-4xl font-semibold mb-3" style={{ color: 'var(--color-text)' }}>
            {titlePrefix && <>{titlePrefix}{' '}</>}
            <span className="text-gradient-gold">{titleLast}</span>
          </h2>
          <div className="section-divider" />
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-10">
          {isLoading
            ? Array(6).fill(0).map((_, i) => (
              <div key={i} className="aspect-[4/3] rounded-2xl shimmer" />
            ))
            : categories.slice(0, 6).map((cat, i) => (
              <CategoryCard key={cat.id || cat._id || i} category={cat} index={i} />
            ))}
        </div>

        <div className="text-center">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 font-jost text-sm font-medium transition-all hover:gap-4"
            style={{ color: 'var(--color-accent)' }}
          >
            View All Categories
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
