import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useThemeStore } from '../../store/themeStore'

const themes = [
  {
    id: 'light',
    label: 'Light',
    icon: '☀️',
    description: 'Clean & Fresh',
    bg: '#faf7f0',
    primary: '#1a4a2e',
    accent: '#D4AF37',
  },
  {
    id: 'dark',
    label: 'Dark',
    icon: '🌙',
    description: 'Night Mode',
    bg: '#1a1210',
    primary: '#D4AF37',
    accent: '#c9a227',
  },
  {
    id: 'gold',
    label: 'Gold',
    icon: '✨',
    description: 'Premium Gold',
    bg: '#0a0806',
    primary: '#D4AF37',
    accent: '#FFD700',
  },
  {
    id: 'earthy',
    label: 'Earthy',
    icon: '🌿',
    description: 'Natural & Warm',
    bg: '#f2ebe0',
    primary: '#5c4033',
    accent: '#8B6914',
  },
]

export default function ThemeSwitcher({ onClose }) {
  const { theme, setTheme } = useThemeStore()
  const ref = useRef(null)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        onClose?.()
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [onClose])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: -10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.95 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="absolute right-0 top-full mt-2 w-52 rounded-2xl shadow-xl overflow-hidden z-50"
      style={{
        background: 'var(--color-bg-card)',
        border: '1px solid var(--color-border)',
        boxShadow: '0 20px 60px var(--color-shadow-md)',
      }}
    >
      <div className="p-3">
        <p className="text-xs font-jost font-medium mb-2 px-1"
          style={{ color: 'var(--color-text-muted)' }}>
          Choose Theme
        </p>
        <div className="space-y-1">
          {themes.map((t) => (
            <button
              key={t.id}
              onClick={() => { setTheme(t.id); onClose?.() }}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-left"
              style={{
                background: theme === t.id ? 'rgba(212, 175, 55, 0.1)' : 'transparent',
                border: `1px solid ${theme === t.id ? 'rgba(212, 175, 55, 0.3)' : 'transparent'}`,
              }}
            >
              {/* Color preview */}
              <div className="w-8 h-8 rounded-lg flex-shrink-0 overflow-hidden border border-white/10 relative"
                style={{ background: t.bg }}>
                <div className="absolute bottom-0 left-0 right-0 h-1/2"
                  style={{ background: t.primary, opacity: 0.8 }} />
                <div className="absolute bottom-1 right-1 w-2 h-2 rounded-full"
                  style={{ background: t.accent }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-jost font-medium" style={{ color: 'var(--color-text)' }}>
                    {t.label}
                  </span>
                  {theme === t.id && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full font-jost"
                      style={{ background: 'var(--color-accent)', color: 'white' }}>
                      Active
                    </span>
                  )}
                </div>
                <p className="text-[11px] font-jost" style={{ color: 'var(--color-text-muted)' }}>
                  {t.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
