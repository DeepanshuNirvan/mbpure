import React from 'react'

export default function SkeletonCard() {
  return (
    <div className="rounded-2xl overflow-hidden"
      style={{
        background: 'var(--color-bg-card)',
        border: '1px solid var(--color-border-light)',
      }}>
      {/* Image skeleton */}
      <div className="aspect-square shimmer" />
      {/* Content skeleton */}
      <div className="p-3.5 space-y-2.5">
        <div className="h-3 w-1/3 rounded-full shimmer" />
        <div className="h-4 w-full rounded-full shimmer" />
        <div className="h-4 w-3/4 rounded-full shimmer" />
        <div className="flex items-center justify-between mt-1">
          <div className="h-5 w-16 rounded-full shimmer" />
          <div className="h-3 w-12 rounded-full shimmer" />
        </div>
      </div>
    </div>
  )
}

export function SkeletonGrid({ count = 8 }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  )
}
