import React from 'react'
import ProductCard from '../common/ProductCard'
import SkeletonCard from '../common/SkeletonCard'
import EmptyState from '../common/EmptyState'

export default function ProductGrid({ products = [], isLoading, skeletonCount = 8 }) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
        {Array(skeletonCount).fill(0).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    )
  }

  if (!isLoading && products.length === 0) {
    return (
      <EmptyState
        icon="🌿"
        title="No products found"
        description="Try adjusting your filters or search query to find what you're looking for."
        actionLabel="Clear Filters"
      />
    )
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
      {products.map((product, i) => (
        <ProductCard key={product._id} product={product} index={i} />
      ))}
    </div>
  )
}
