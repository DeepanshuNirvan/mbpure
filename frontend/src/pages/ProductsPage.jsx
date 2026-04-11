import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Filter, X, SlidersHorizontal } from 'lucide-react'
import { useProducts } from '../hooks/useProducts'
import ProductGrid from '../components/product/ProductGrid'
import ProductFilter from '../components/product/ProductFilter'
import SEOHead from '../components/common/SEOHead'
import ScrollReveal from '../components/animations/ScrollReveal'

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false)
  const [page, setPage] = useState(1)

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    sort: searchParams.get('sort') || '',
    minPrice: '',
    maxPrice: '',
    inStock: false,
  })
  const [searchInput, setSearchInput] = useState(filters.search)

  const queryParams = {
    page,
    limit: 12,
    ...(filters.search && { search: filters.search }),
    ...(filters.category && { category: filters.category }),
    ...(filters.sort && { sort: filters.sort }),
    ...(filters.minPrice && { minPrice: filters.minPrice }),
    ...(filters.maxPrice && { maxPrice: filters.maxPrice }),
    ...(filters.inStock && { inStock: true }),
  }

  const { data, isLoading, isError } = useProducts(queryParams)
  // paginatedResponse: { data: [...], pagination: { total, totalPages, ... } }
  const products = data?.data || []
  const totalPages = data?.pagination?.totalPages || 1
  const total = data?.pagination?.total || 0

  const filterCount = [filters.category, filters.sort, filters.minPrice, filters.maxPrice, filters.inStock]
    .filter(Boolean).length

  const handleSearch = (e) => {
    e.preventDefault()
    setFilters(prev => ({ ...prev, search: searchInput }))
    setPage(1)
  }

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters)
    setPage(1)
  }

  const handleReset = () => {
    setFilters({ search: '', category: '', sort: '', minPrice: '', maxPrice: '', inStock: false })
    setSearchInput('')
    setPage(1)
  }

  return (
    <>
      <SEOHead title="Shop All Products" description="Browse our premium collection of spices, dry fruits, and FMCG products." url="/products" />

      <div className="pt-20 pb-8 min-h-screen" style={{ background: 'var(--color-bg)' }}>
        {/* Page Header */}
        <div className="py-8 md:py-12" style={{ background: 'var(--color-bg-alt)', borderBottom: '1px solid var(--color-border-light)' }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
              <h1 className="font-bodoni text-3xl md:text-4xl font-semibold mb-2" style={{ color: 'var(--color-text)' }}>
                Our <span className="text-gradient-gold">Products</span>
              </h1>
              <p className="font-jost text-sm" style={{ color: 'var(--color-text-muted)' }}>
                {total > 0 ? `${total} premium products` : 'Browse our collection'}
              </p>
            </ScrollReveal>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="mt-6 flex gap-3 max-w-lg">
              <div className="relative flex-1">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--color-text-muted)' }} />
                <input
                  type="search"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search products..."
                  className="premium-input w-full pl-9 pr-4 py-2.5 rounded-xl text-sm font-jost"
                />
              </div>
              <button type="submit"
                className="px-5 py-2.5 rounded-xl font-jost font-semibold text-sm text-white flex-shrink-0"
                style={{ background: 'var(--color-accent)' }}>
                Search
              </button>
            </form>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Mobile filter button */}
          <div className="flex items-center justify-between mb-6 lg:hidden">
            <p className="text-sm font-jost" style={{ color: 'var(--color-text-muted)' }}>
              {total} products
            </p>
            <button
              onClick={() => setFilterDrawerOpen(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-jost font-semibold"
              style={{
                background: 'var(--color-bg-card)',
                border: '1px solid var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              <SlidersHorizontal size={15} />
              Filters
              {filterCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold text-white"
                  style={{ background: 'var(--color-accent)' }}>
                  {filterCount}
                </span>
              )}
            </button>
          </div>

          <div className="flex gap-8">
            {/* Desktop Sidebar */}
            <aside className="hidden lg:block w-56 flex-shrink-0">
              <div className="sticky top-24 p-5 rounded-2xl"
                style={{
                  background: 'var(--color-bg-card)',
                  border: '1px solid var(--color-border-light)',
                }}>
                <ProductFilter
                  filters={filters}
                  onChange={handleFilterChange}
                  onReset={handleReset}
                  filterCount={filterCount}
                />
              </div>
            </aside>

            {/* Products */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-5 hidden lg:flex">
                <p className="text-sm font-jost" style={{ color: 'var(--color-text-muted)' }}>
                  {total} products found
                </p>
                {filterCount > 0 && (
                  <button onClick={handleReset}
                    className="text-xs font-jost flex items-center gap-1"
                    style={{ color: 'var(--color-accent)' }}>
                    <X size={12} />
                    Clear filters
                  </button>
                )}
              </div>

              {isError ? (
                <div className="text-center py-20">
                  <p className="font-jost" style={{ color: 'var(--color-text-muted)' }}>
                    Failed to load products. Please try again.
                  </p>
                </div>
              ) : (
                <ProductGrid products={products} isLoading={isLoading} />
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center gap-2 mt-10">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(pg => (
                    <button
                      key={pg}
                      onClick={() => { setPage(pg); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
                      className="w-9 h-9 rounded-xl text-sm font-jost font-semibold transition-all"
                      style={{
                        background: pg === page ? 'var(--color-accent)' : 'var(--color-bg-card)',
                        color: pg === page ? 'white' : 'var(--color-text)',
                        border: `1px solid ${pg === page ? 'var(--color-accent)' : 'var(--color-border)'}`,
                      }}
                    >
                      {pg}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {filterDrawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setFilterDrawerOpen(false)}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            />
            <motion.div
              initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28 }}
              className="fixed bottom-0 left-0 right-0 z-50 rounded-t-3xl max-h-[85vh] overflow-y-auto lg:hidden"
              style={{ background: 'var(--color-bg-card)' }}
            >
              <div className="p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bodoni font-semibold text-lg" style={{ color: 'var(--color-text)' }}>
                    Filters
                  </h3>
                  <button onClick={() => setFilterDrawerOpen(false)}>
                    <X size={20} style={{ color: 'var(--color-text)' }} />
                  </button>
                </div>
                <ProductFilter
                  filters={filters}
                  onChange={(f) => { handleFilterChange(f); setFilterDrawerOpen(false) }}
                  onReset={() => { handleReset(); setFilterDrawerOpen(false) }}
                  filterCount={filterCount}
                />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
