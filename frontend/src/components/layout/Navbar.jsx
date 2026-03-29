import React, { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ShoppingCart, Heart, Search, Menu, X, ChevronDown,
  Sun, Moon, Sparkles, Leaf
} from 'lucide-react'
import { useCartStore } from '../../store/cartStore'
import { useWishlistStore } from '../../store/wishlistStore'
import { useThemeStore } from '../../store/themeStore'
import ThemeSwitcher from './ThemeSwitcher'
import MiniCart from '../cart/MiniCart'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Shop', path: '/products' },
  { label: 'About', path: '/about' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [miniCartOpen, setMiniCartOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [showThemeSwitcher, setShowThemeSwitcher] = useState(false)
  const searchRef = useRef(null)
  const location = useLocation()
  const cartCount = useCartStore(s => s.count)
  const wishlistCount = useWishlistStore(s => s.count)
  const { theme } = useThemeStore()

  const isHomePage = location.pathname === '/'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setSearchOpen(false)
    setMiniCartOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (searchOpen && searchRef.current) {
      searchRef.current.focus()
    }
  }, [searchOpen])

  const navbarBg = scrolled || !isHomePage
    ? 'liquid-glass shadow-glass'
    : 'bg-transparent'

  const textColor = (!scrolled && isHomePage && (theme === 'dark' || theme === 'gold'))
    ? 'text-cream-100'
    : (!scrolled && isHomePage)
      ? 'text-white'
      : 'text-[var(--color-text)]'

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${navbarBg}`}
        style={{ background: (scrolled || !isHomePage) ? 'var(--color-navbar)' : 'transparent' }}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-18">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2 group flex-shrink-0"
            >
              <div className="relative">
                <div className="w-9 h-9 rounded-full flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, var(--color-accent), var(--color-accent-light))' }}>
                  <span className="text-white font-bodoni font-bold text-sm">MB</span>
                </div>
                <div className="absolute -inset-1 rounded-full opacity-0 group-hover:opacity-30 transition-opacity"
                  style={{ background: 'var(--color-accent)', filter: 'blur(6px)' }} />
              </div>
              <div className="hidden sm:block">
                <span className="font-bodoni font-bold text-xl tracking-wide"
                  style={{ color: scrolled || !isHomePage ? 'var(--color-primary)' : 'white' }}>
                  MB <span className="text-gradient-gold">Pure</span>
                </span>
                <p className="text-[9px] tracking-[0.2em] uppercase font-jost font-light -mt-1"
                  style={{ color: scrolled || !isHomePage ? 'var(--color-text-muted)' : 'rgba(255,255,255,0.7)' }}>
                  Pure Flavors, Pure Life
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `relative px-4 py-2 text-sm font-jost font-medium tracking-wide transition-colors duration-200 group ${
                      isActive
                        ? 'text-[var(--color-accent)]'
                        : scrolled || !isHomePage
                          ? 'text-[var(--color-text)] hover:text-[var(--color-accent)]'
                          : 'text-white/90 hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 rounded-full transition-all duration-300 ${
                        isActive ? 'w-4/5' : 'w-0 group-hover:w-4/5'
                      }`} style={{ background: 'var(--color-accent)' }} />
                    </>
                  )}
                </NavLink>
              ))}
            </div>

            {/* Right Icons */}
            <div className="flex items-center gap-1 sm:gap-2">
              {/* Search */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 rounded-full hover:bg-white/10 transition-colors"
                aria-label="Search"
              >
                <Search size={18} style={{ color: scrolled || !isHomePage ? 'var(--color-text)' : 'white' }} />
              </button>

              {/* Theme Switcher */}
              <div className="relative hidden sm:block">
                <button
                  onClick={() => setShowThemeSwitcher(!showThemeSwitcher)}
                  className="p-2 rounded-full hover:bg-white/10 transition-colors"
                  aria-label="Change theme"
                >
                  {theme === 'dark' ? (
                    <Moon size={18} style={{ color: scrolled || !isHomePage ? 'var(--color-text)' : 'white' }} />
                  ) : theme === 'gold' ? (
                    <Sparkles size={18} style={{ color: scrolled || !isHomePage ? 'var(--color-accent)' : 'white' }} />
                  ) : theme === 'earthy' ? (
                    <Leaf size={18} style={{ color: scrolled || !isHomePage ? 'var(--color-text)' : 'white' }} />
                  ) : (
                    <Sun size={18} style={{ color: scrolled || !isHomePage ? 'var(--color-text)' : 'white' }} />
                  )}
                </button>
                <AnimatePresence>
                  {showThemeSwitcher && (
                    <ThemeSwitcher onClose={() => setShowThemeSwitcher(false)} />
                  )}
                </AnimatePresence>
              </div>

              {/* Wishlist */}
              <Link
                to="/my-orders"
                className="relative p-2 rounded-full hover:bg-white/10 transition-colors hidden sm:block"
                aria-label="Wishlist"
              >
                <Heart size={18} style={{ color: scrolled || !isHomePage ? 'var(--color-text)' : 'white' }} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-[10px] flex items-center justify-center text-white font-bold"
                    style={{ background: 'var(--color-accent)' }}>
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <button
                onClick={() => setMiniCartOpen(!miniCartOpen)}
                className="relative p-2 rounded-full hover:bg-white/10 transition-colors"
                aria-label="Cart"
              >
                <ShoppingCart size={18} style={{ color: scrolled || !isHomePage ? 'var(--color-text)' : 'white' }} />
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-[10px] flex items-center justify-center text-white font-bold"
                    style={{ background: 'var(--color-accent)' }}
                  >
                    {cartCount > 9 ? '9+' : cartCount}
                  </motion.span>
                )}
              </button>

              {/* Mobile Menu */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 rounded-full hover:bg-white/10 transition-colors ml-1"
                aria-label="Menu"
              >
                {mobileOpen ? (
                  <X size={20} style={{ color: scrolled || !isHomePage ? 'var(--color-text)' : 'white' }} />
                ) : (
                  <Menu size={20} style={{ color: scrolled || !isHomePage ? 'var(--color-text)' : 'white' }} />
                )}
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <AnimatePresence>
            {searchOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden pb-3"
              >
                <div className="relative">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2"
                    style={{ color: 'var(--color-text-muted)' }} />
                  <input
                    ref={searchRef}
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search spices, dry fruits..."
                    className="premium-input w-full pl-9 pr-4 py-2.5 rounded-xl text-sm font-jost"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && searchQuery.trim()) {
                        window.location.href = `/products?search=${encodeURIComponent(searchQuery)}`
                      }
                    }}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-72 z-50 lg:hidden shadow-2xl"
              style={{ background: 'var(--color-bg-card)' }}
            >
              <div className="flex items-center justify-between p-4 border-b"
                style={{ borderColor: 'var(--color-border)' }}>
                <span className="font-bodoni font-bold text-lg" style={{ color: 'var(--color-primary)' }}>
                  MB Pure
                </span>
                <button onClick={() => setMobileOpen(false)} className="p-1">
                  <X size={20} style={{ color: 'var(--color-text)' }} />
                </button>
              </div>

              <nav className="p-4 space-y-1">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    end={link.path === '/'}
                    className={({ isActive }) =>
                      `block px-4 py-3 rounded-xl font-jost font-medium transition-all ${
                        isActive
                          ? 'text-[var(--color-accent)]'
                          : 'text-[var(--color-text)] hover:text-[var(--color-accent)]'
                      }`
                    }
                    style={({ isActive }) => ({
                      background: isActive ? 'rgba(212, 175, 55, 0.1)' : 'transparent'
                    })}
                  >
                    {link.label}
                  </NavLink>
                ))}
              </nav>

              <div className="p-4 border-t" style={{ borderColor: 'var(--color-border)' }}>
                <p className="text-xs font-jost mb-3" style={{ color: 'var(--color-text-muted)' }}>Theme</p>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { id: 'light', icon: '☀️', label: 'Light' },
                    { id: 'dark', icon: '🌙', label: 'Dark' },
                    { id: 'gold', icon: '✨', label: 'Gold' },
                    { id: 'earthy', icon: '🌿', label: 'Earthy' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() => useThemeStore.getState().setTheme(t.id)}
                      className={`flex flex-col items-center gap-1 p-2 rounded-lg border transition-all text-xs ${
                        theme === t.id ? 'border-[var(--color-accent)]' : 'border-[var(--color-border)]'
                      }`}
                      style={{ background: theme === t.id ? 'rgba(212,175,55,0.1)' : 'var(--color-bg)' }}
                    >
                      <span>{t.icon}</span>
                      <span style={{ color: 'var(--color-text-muted)' }}>{t.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mini Cart */}
      <AnimatePresence>
        {miniCartOpen && (
          <MiniCart onClose={() => setMiniCartOpen(false)} />
        )}
      </AnimatePresence>
    </>
  )
}
