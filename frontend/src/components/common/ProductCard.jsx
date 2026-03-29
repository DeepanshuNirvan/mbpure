import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, ShoppingCart, Star, Eye, Zap } from 'lucide-react'
import { useCart } from '../../hooks/useCart'
import { useWishlistStore } from '../../store/wishlistStore'

const formatPrice = (price) => `₹${price?.toLocaleString('en-IN')}`

export default function ProductCard({ product, index = 0 }) {
  const [isHovered, setIsHovered] = useState(false)
  const [addingToCart, setAddingToCart] = useState(false)
  const { addItem, isInCart } = useCart()
  const { toggleItem, isInWishlist } = useWishlistStore()

  if (!product) return null

  const {
    _id, name, slug, price, comparePrice, images, image,
    category, stock, isBestSeller, isNew, isFeatured,
    unit, rating, reviewCount
  } = product

  const imgUrl = images?.[0]?.url || image || `https://picsum.photos/seed/${_id || slug}/400/400`
  const discount = comparePrice && comparePrice > price
    ? Math.round(((comparePrice - price) / comparePrice) * 100)
    : 0
  const inCart = isInCart(_id)
  const inWishlist = isInWishlist(_id)
  const isLowStock = stock !== undefined && stock > 0 && stock <= 5
  const isOutOfStock = stock !== undefined && stock === 0

  const handleAddToCart = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (isOutOfStock || addingToCart) return
    setAddingToCart(true)
    addItem(product)
    await new Promise(r => setTimeout(r, 600))
    setAddingToCart(false)
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    e.stopPropagation()
    toggleItem(product)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative group"
    >
      <Link to={`/products/${slug}`} className="block">
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="rounded-2xl overflow-hidden h-full"
          style={{
            background: 'var(--color-bg-card)',
            border: '1px solid var(--color-border-light)',
            boxShadow: isHovered
              ? '0 16px 48px var(--color-shadow-md)'
              : '0 4px 24px var(--color-shadow)',
            transition: 'box-shadow 0.3s ease',
          }}
        >
          {/* Image Container */}
          <div className="relative overflow-hidden aspect-square">
            <motion.img
              src={imgUrl}
              alt={name}
              loading="lazy"
              className="w-full h-full object-cover"
              animate={{ scale: isHovered ? 1.08 : 1 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            />

            {/* Overlay on hover */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovered ? 1 : 0 }}
              className="absolute inset-0"
              style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 60%)' }}
            />

            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-1.5">
              {isNew && (
                <span className="px-2 py-0.5 rounded-full text-[11px] font-jost font-semibold text-white"
                  style={{ background: 'var(--color-badge-new)' }}>
                  New
                </span>
              )}
              {isBestSeller && (
                <span className="px-2 py-0.5 rounded-full text-[11px] font-jost font-semibold"
                  style={{ background: 'var(--color-badge-best)', color: '#1a1a1a' }}>
                  Bestseller
                </span>
              )}
              {discount > 0 && (
                <span className="px-2 py-0.5 rounded-full text-[11px] font-jost font-semibold text-white"
                  style={{ background: 'var(--color-badge-sale)' }}>
                  -{discount}%
                </span>
              )}
              {isOutOfStock && (
                <span className="px-2 py-0.5 rounded-full text-[11px] font-jost font-semibold text-white"
                  style={{ background: '#9a9a9a' }}>
                  Out of Stock
                </span>
              )}
            </div>

            {/* Wishlist button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: isHovered || inWishlist ? 1 : 0, scale: isHovered || inWishlist ? 1 : 0.8 }}
              onClick={handleWishlist}
              className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all"
              style={{
                background: 'rgba(255,255,255,0.9)',
                backdropFilter: 'blur(8px)',
              }}
            >
              <Heart
                size={14}
                fill={inWishlist ? 'var(--color-accent)' : 'none'}
                style={{ color: inWishlist ? 'var(--color-accent)' : '#666' }}
              />
            </motion.button>

            {/* Quick Add to Cart - slides up on hover */}
            <AnimatePresence>
              {isHovered && !isOutOfStock && (
                <motion.button
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 60, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                  onClick={handleAddToCart}
                  className="absolute bottom-3 left-3 right-3 py-2.5 rounded-xl flex items-center justify-center gap-2 text-sm font-jost font-semibold text-white"
                  style={{
                    background: 'linear-gradient(135deg, var(--color-accent), var(--color-accent-light))',
                    boxShadow: '0 4px 16px rgba(212, 175, 55, 0.4)',
                  }}
                >
                  {addingToCart ? (
                    <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  ) : inCart ? (
                    <>
                      <Zap size={14} />
                      In Cart
                    </>
                  ) : (
                    <>
                      <ShoppingCart size={14} />
                      Add to Cart
                    </>
                  )}
                </motion.button>
              )}
            </AnimatePresence>

            {/* Low stock indicator */}
            {isLowStock && !isOutOfStock && (
              <div className="absolute bottom-0 left-0 right-0 h-1"
                style={{ background: 'linear-gradient(90deg, #e05c4b, #ff8a70)' }} />
            )}
          </div>

          {/* Product Info */}
          <div className="p-3.5">
            {/* Category */}
            {category && (
              <p className="text-[11px] font-jost uppercase tracking-wide mb-1"
                style={{ color: 'var(--color-accent)' }}>
                {category?.name || category}
              </p>
            )}

            {/* Name */}
            <h3 className="font-jost font-semibold text-sm leading-snug mb-2 line-clamp-2"
              style={{ color: 'var(--color-text)' }}>
              {name}
            </h3>

            {/* Rating */}
            {rating > 0 && (
              <div className="flex items-center gap-1.5 mb-2">
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map(i => (
                    <Star key={i} size={10}
                      fill={i <= Math.round(rating) ? 'var(--color-accent)' : 'none'}
                      style={{ color: 'var(--color-accent)' }} />
                  ))}
                </div>
                {reviewCount > 0 && (
                  <span className="text-[10px] font-jost" style={{ color: 'var(--color-text-muted)' }}>
                    ({reviewCount})
                  </span>
                )}
              </div>
            )}

            {/* Price */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-bodoni font-bold text-base" style={{ color: 'var(--color-primary)' }}>
                  {formatPrice(price)}
                </span>
                {comparePrice > price && (
                  <span className="text-xs font-jost line-through"
                    style={{ color: 'var(--color-text-light)' }}>
                    {formatPrice(comparePrice)}
                  </span>
                )}
              </div>
              {unit && (
                <span className="text-[11px] font-jost" style={{ color: 'var(--color-text-muted)' }}>
                  / {unit}
                </span>
              )}
            </div>

            {/* Low stock warning */}
            {isLowStock && (
              <p className="text-[10px] font-jost mt-1.5 font-medium" style={{ color: '#e05c4b' }}>
                Only {stock} left!
              </p>
            )}
          </div>
        </motion.div>
      </Link>
    </motion.div>
  )
}
