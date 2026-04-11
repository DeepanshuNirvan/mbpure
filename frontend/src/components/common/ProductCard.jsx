import React, { useState, memo } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, ShoppingCart, Eye, Star, Zap } from 'lucide-react'
import { useCart } from '../../hooks/useCart'
import { useWishlistStore } from '../../store/wishlistStore'
import toast from 'react-hot-toast'

const BADGE_COLORS = {
  gold:   { bg: '#D4AF37', color: '#1a1a1a' },
  red:    { bg: '#e63946', color: '#fff' },
  green:  { bg: '#2d6a4f', color: '#fff' },
  blue:   { bg: '#1d3557', color: '#fff' },
  purple: { bg: '#6a0572', color: '#fff' },
  orange: { bg: '#e07a5f', color: '#fff' },
}

function Badge({ label, colorKey = 'gold' }) {
  const c = BADGE_COLORS[colorKey] || BADGE_COLORS.gold
  return (
    <span
      className="badge"
      style={{ background: c.bg, color: c.color, boxShadow: `0 2px 8px ${c.bg}66` }}
    >
      {label}
    </span>
  )
}

function ProductCard({ product, delay = 0 }) {
  const [imgLoaded, setImgLoaded] = useState(false)
  const [addingToCart, setAddingToCart] = useState(false)
  const { addItem } = useCart()
  const { items: wishlist, addItem: addWish, removeItem: removeWish } = useWishlistStore()
  const inWishlist = wishlist?.some(w => w.id === product?.id)

  if (!product) return null

  const {
    id, name, slug, price, comparePrice,
    images = [], isFeatured, isBestSeller, isNew,
    customBadge, badgeColor = 'gold',
    stock = 0, shortDescription,
  } = product

  const mainImage = images[0]?.url || images[0] || null
  const discount  = comparePrice && comparePrice > price
    ? Math.round(((comparePrice - price) / comparePrice) * 100)
    : 0

  const handleAddToCart = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (stock <= 0) return toast.error('Out of stock')
    setAddingToCart(true)
    addItem({ id, name, price, image: mainImage, slug, stock })
    toast.success(`${name} added to cart!`, { icon: '🛒' })
    setTimeout(() => setAddingToCart(false), 800)
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (inWishlist) {
      removeWish(id)
      toast.success('Removed from wishlist')
    } else {
      addWish({ id, name, price, image: mainImage, slug })
      toast.success('Added to wishlist!', { icon: '❤️' })
    }
  }

  // Determine primary badge (custom overrides system badges)
  const primaryBadge = customBadge
    ? { label: customBadge, color: badgeColor }
    : isBestSeller
      ? { label: 'Best Seller', color: 'gold' }
      : null

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className="group"
      style={{ height: '100%' }}
    >
      <Link to={`/products/${slug}`} className="block h-full">
        <motion.div
          className="relative rounded-2xl overflow-hidden flex flex-col h-full"
          style={{
            background: 'var(--color-bg-card)',
            border: '1px solid var(--color-border-light)',
            boxShadow: '0 4px 20px var(--color-shadow)',
            cursor: 'pointer',
            transformStyle: 'preserve-3d',
            willChange: 'transform',
          }}
          whileHover={{
            y: -10,
            scale: 1.02,
            rotateX: 1.5,
            boxShadow: '0 28px 60px var(--color-shadow-md), 0 0 0 1.5px rgba(212,175,55,0.4)',
          }}
          whileTap={{ scale: 0.98, y: -4 }}
          transition={{ type: 'spring', stiffness: 350, damping: 22 }}
        >
          {/* ── Image ── */}
          <div className="relative overflow-hidden" style={{ paddingTop: '100%', flexShrink: 0 }}>
            <div className="absolute inset-0">
              {/* Skeleton */}
              {!imgLoaded && (
                <div className="absolute inset-0 shimmer" />
              )}

              {mainImage ? (
                <motion.img
                  src={mainImage}
                  alt={name}
                  loading="lazy"
                  onLoad={() => setImgLoaded(true)}
                  className="w-full h-full object-cover"
                  style={{ opacity: imgLoaded ? 1 : 0 }}
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                />
              ) : (
                <div
                  className="w-full h-full flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, var(--color-bg-alt), var(--color-bg-card))' }}
                >
                  <span style={{ fontSize: '3rem' }}>🌿</span>
                </div>
              )}

              {/* Overlay gradient */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 60%)' }}
              />
            </div>

            {/* Badges top-left */}
            <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
              {primaryBadge && <Badge label={primaryBadge.label} colorKey={primaryBadge.color} />}
              {isNew && <Badge label="New" colorKey="green" />}
              {discount > 0 && <Badge label={`-${discount}%`} colorKey="red" />}
            </div>

            {/* Wishlist top-right */}
            <motion.button
              onClick={handleWishlist}
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center"
              style={{
                background: inWishlist ? 'rgba(230, 57, 70, 0.9)' : 'rgba(0,0,0,0.45)',
                backdropFilter: 'blur(8px)',
                border: inWishlist ? '1px solid rgba(230,57,70,0.5)' : '1px solid rgba(255,255,255,0.15)',
                opacity: 0,
              }}
              whileInView={{ opacity: 1 }}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Add to wishlist"
            >
              <Heart
                size={16}
                fill={inWishlist ? '#fff' : 'none'}
                style={{ color: inWishlist ? '#fff' : 'rgba(255,255,255,0.85)' }}
              />
            </motion.button>

            {/* Quick Add — slides up on hover, always visible on mobile */}
            <div
              className="quick-action absolute bottom-0 left-0 right-0 flex gap-2 p-3"
              style={{ zIndex: 10 }}
            >
              <motion.button
                onClick={handleAddToCart}
                className="flex-1 flex items-center justify-center gap-2 rounded-xl py-2.5 font-semibold text-sm"
                style={{
                  background: addingToCart
                    ? 'rgba(45, 180, 100, 0.9)'
                    : 'linear-gradient(135deg, #D4AF37, #FFD700)',
                  color: '#1a1a1a',
                  fontFamily: 'var(--font-body)',
                  minHeight: '44px',
                  transition: 'background 0.3s',
                }}
                whileTap={{ scale: 0.96 }}
                disabled={stock <= 0}
                aria-label="Add to cart"
              >
                <AnimatePresence mode="wait">
                  {addingToCart ? (
                    <motion.span key="added" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                      ✓
                    </motion.span>
                  ) : (
                    <motion.span key="add" className="flex items-center gap-1.5" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      <ShoppingCart size={15} />
                      {stock <= 0 ? 'Out of Stock' : 'Add to Cart'}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              <Link
                to={`/products/${slug}`}
                onClick={e => e.stopPropagation()}
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.15)' }}
                aria-label="View product"
              >
                <Eye size={15} style={{ color: 'rgba(255,255,255,0.85)' }} />
              </Link>
            </div>
          </div>

          {/* ── Info ── */}
          <div className="flex flex-col flex-1 p-4">
            {/* Category-like tag */}
            {product.category?.name && (
              <span
                className="text-xs font-medium mb-1.5"
                style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-body)', letterSpacing: '0.04em' }}
              >
                {product.category.name}
              </span>
            )}

            {/* Name */}
            <h3
              className="font-semibold mb-2 line-clamp-2 group-hover:text-[var(--color-primary)] transition-colors"
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1rem',
                lineHeight: 1.3,
                color: 'var(--color-text)',
              }}
            >
              {name}
            </h3>

            {/* Short desc */}
            {shortDescription && (
              <p
                className="text-xs line-clamp-2 mb-3 flex-1"
                style={{ color: 'var(--color-text-muted)', fontFamily: 'var(--font-body)', lineHeight: 1.6 }}
              >
                {shortDescription}
              </p>
            )}

            {/* Price row */}
            <div className="flex items-center justify-between mt-auto pt-3" style={{ borderTop: '1px solid var(--color-border-light)' }}>
              <div className="flex items-baseline gap-2">
                <span
                  className="font-bold"
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.15rem',
                    color: 'var(--color-primary)',
                  }}
                >
                  ₹{Number(price).toLocaleString('en-IN')}
                </span>
                {comparePrice && comparePrice > price && (
                  <span
                    className="text-sm line-through"
                    style={{ color: 'var(--color-text-light)', fontFamily: 'var(--font-body)' }}
                  >
                    ₹{Number(comparePrice).toLocaleString('en-IN')}
                  </span>
                )}
              </div>

              {/* Stock indicator */}
              {stock > 0 && stock <= 10 && (
                <span
                  className="flex items-center gap-1 text-xs"
                  style={{ color: '#e07a5f', fontFamily: 'var(--font-body)' }}
                >
                  <Zap size={11} />
                  {stock <= 5 ? 'Only few left' : 'Low stock'}
                </span>
              )}
              {stock === 0 && (
                <span className="text-xs font-medium" style={{ color: 'var(--color-text-light)', fontFamily: 'var(--font-body)' }}>
                  Out of stock
                </span>
              )}
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  )
}

export default memo(ProductCard)
