import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, ShoppingBag, Search, Heart, ShoppingCart } from 'lucide-react'
import { useCartStore } from '../../store/cartStore'
import { useWishlistStore } from '../../store/wishlistStore'

const navItems = [
  { icon: Home, label: 'Home', path: '/' },
  { icon: ShoppingBag, label: 'Shop', path: '/products' },
  { icon: Search, label: 'Search', path: '/products?focus=search' },
  { icon: Heart, label: 'Wishlist', path: '/my-orders' },
  { icon: ShoppingCart, label: 'Cart', path: '/cart' },
]

export default function MobileBottomNav() {
  const location = useLocation()
  const cartCount = useCartStore(s => s.count)
  const wishlistCount = useWishlistStore(s => s.count)

  // Hide on admin pages
  if (location.pathname.startsWith('/admin')) return null

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/'
    return location.pathname.startsWith(path.split('?')[0])
  }

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40"
      style={{
        background: 'var(--color-navbar)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderTop: '1px solid var(--color-border)',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}>
      <div className="flex items-center justify-around px-2 h-16">
        {navItems.map((item) => {
          const active = isActive(item.path)
          const Icon = item.icon
          const showBadge = (item.path === '/cart' && cartCount > 0) ||
            (item.path === '/my-orders' && wishlistCount > 0)
          const badgeCount = item.path === '/cart' ? cartCount : wishlistCount

          return (
            <Link
              key={item.path}
              to={item.path}
              className="flex flex-col items-center gap-0.5 py-2 px-3 relative"
            >
              <div className="relative">
                {active && (
                  <motion.div
                    layoutId="bottomNavIndicator"
                    className="absolute -inset-2 rounded-xl"
                    style={{ background: 'rgba(212, 175, 55, 0.12)' }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
                <Icon
                  size={22}
                  className="relative z-10"
                  style={{
                    color: active ? 'var(--color-accent)' : 'var(--color-text-muted)',
                    transition: 'color 0.2s ease',
                    strokeWidth: active ? 2.5 : 1.8,
                  }}
                />
                {showBadge && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[9px] flex items-center justify-center text-white font-bold z-20"
                    style={{ background: 'var(--color-accent)' }}>
                    {badgeCount > 9 ? '9+' : badgeCount}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-jost font-medium"
                style={{ color: active ? 'var(--color-accent)' : 'var(--color-text-muted)' }}>
                {item.label}
              </span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
