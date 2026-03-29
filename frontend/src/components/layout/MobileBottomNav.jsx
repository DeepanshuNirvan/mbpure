import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Home, ShoppingBag, Search, Heart, ShoppingCart } from 'lucide-react'
import { useCartStore } from '../../store/cartStore'
import { useWishlistStore } from '../../store/wishlistStore'

const navItems = [
  { icon: Home,         label: 'Home',    path: '/' },
  { icon: ShoppingBag,  label: 'Shop',    path: '/products' },
  { icon: Search,       label: 'Search',  path: '/products?focus=search' },
  { icon: Heart,        label: 'Wishlist',path: '/my-orders', wishlist: true },
  { icon: ShoppingCart, label: 'Cart',    path: '/cart',      cart: true },
]

export default function MobileBottomNav() {
  const location = useLocation()
  const cartCount     = useCartStore(s => s.count)
  const wishlistCount = useWishlistStore(s => s.count || s.items?.length || 0)

  if (location.pathname.startsWith('/admin')) return null

  const isActive = (path) => {
    const base = path.split('?')[0]
    if (base === '/') return location.pathname === '/'
    return location.pathname.startsWith(base)
  }

  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 z-50"
      style={{
        background: 'var(--color-navbar)',
        backdropFilter: 'blur(24px) saturate(180%)',
        WebkitBackdropFilter: 'blur(24px) saturate(180%)',
        borderTop: '1px solid var(--color-border)',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
      aria-label="Main navigation"
    >
      <div className="flex items-center justify-around px-1" style={{ height: '60px' }}>
        {navItems.map((item) => {
          const active = isActive(item.path)
          const Icon   = item.icon
          const badge  = item.cart ? cartCount : item.wishlist ? wishlistCount : 0

          return (
            <Link
              key={item.path}
              to={item.path}
              className="flex flex-col items-center justify-center gap-1 relative"
              style={{ flex: 1, minHeight: '44px', WebkitTapHighlightColor: 'transparent' }}
              aria-current={active ? 'page' : undefined}
            >
              {/* Active pill indicator */}
              <AnimatePresence>
                {active && (
                  <motion.div
                    layoutId="mobile-nav-pill"
                    className="absolute top-1 left-1/2 -translate-x-1/2"
                    style={{
                      width: 36, height: 36,
                      borderRadius: '12px',
                      background: 'var(--color-accent)',
                      opacity: 0.12,
                    }}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 0.12 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 28 }}
                  />
                )}
              </AnimatePresence>

              {/* Icon */}
              <motion.div
                className="relative z-10"
                whileTap={{ scale: 0.82 }}
                transition={{ type: 'spring', stiffness: 600, damping: 20 }}
              >
                <Icon
                  size={22}
                  style={{
                    color: active ? 'var(--color-accent)' : 'var(--color-text-muted)',
                    strokeWidth: active ? 2.5 : 1.8,
                    transition: 'color 0.2s, stroke-width 0.2s',
                  }}
                />

                {/* Badge */}
                <AnimatePresence>
                  {badge > 0 && (
                    <motion.span
                      key="badge"
                      className="absolute -top-1.5 -right-1.5 flex items-center justify-center rounded-full font-bold text-white z-20"
                      style={{
                        width: 16, height: 16,
                        fontSize: '9px',
                        background: 'linear-gradient(135deg, #D4AF37, #FFD700)',
                        color: '#1a1a1a',
                        boxShadow: '0 2px 6px rgba(212,175,55,0.5)',
                      }}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                    >
                      {badge > 9 ? '9+' : badge}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Label */}
              <span
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '10px',
                  fontWeight: active ? 600 : 400,
                  color: active ? 'var(--color-accent)' : 'var(--color-text-muted)',
                  letterSpacing: '0.02em',
                  lineHeight: 1,
                  transition: 'color 0.2s, font-weight 0.2s',
                }}
              >
                {item.label}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
