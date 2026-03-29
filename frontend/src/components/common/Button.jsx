import React from 'react'
import { motion } from 'framer-motion'
import { clsx } from 'clsx'

const variants = {
  primary: {
    base: 'text-white font-semibold',
    style: {
      background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-light) 50%, var(--color-accent) 100%)',
      backgroundSize: '200% 100%',
      boxShadow: '0 4px 20px rgba(212, 175, 55, 0.3)',
    },
    hover: { backgroundPosition: '100% 0' },
  },
  secondary: {
    base: 'font-semibold',
    style: {
      background: 'transparent',
      border: '2px solid var(--color-accent)',
      color: 'var(--color-accent)',
    },
  },
  ghost: {
    base: 'font-medium',
    style: {
      background: 'transparent',
      color: 'var(--color-text)',
    },
  },
  dark: {
    base: 'text-white font-semibold',
    style: {
      background: 'var(--color-primary)',
      boxShadow: '0 4px 20px var(--color-shadow)',
    },
  },
  outline: {
    base: 'font-semibold',
    style: {
      background: 'rgba(255,255,255,0.1)',
      border: '2px solid rgba(255,255,255,0.5)',
      color: 'white',
      backdropFilter: 'blur(8px)',
    },
  },
}

const sizes = {
  sm: 'px-4 py-2 text-sm rounded-xl',
  md: 'px-6 py-3 text-sm rounded-xl',
  lg: 'px-8 py-4 text-base rounded-2xl',
  xl: 'px-10 py-5 text-lg rounded-2xl',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  loading = false,
  disabled = false,
  fullWidth = false,
  icon,
  iconRight,
  onClick,
  type = 'button',
  ...props
}) {
  const variantConfig = variants[variant] || variants.primary
  const sizeClass = sizes[size] || sizes.md

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      whileHover={{ scale: disabled || loading ? 1 : 1.03, y: disabled || loading ? 0 : -1 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className={clsx(
        'relative inline-flex items-center justify-center gap-2',
        'font-jost transition-all duration-300',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variantConfig.base,
        sizeClass,
        fullWidth && 'w-full',
        className
      )}
      style={variantConfig.style}
      {...props}
    >
      {loading ? (
        <>
          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          <span>Loading...</span>
        </>
      ) : (
        <>
          {icon && <span className="flex-shrink-0">{icon}</span>}
          {children}
          {iconRight && <span className="flex-shrink-0">{iconRight}</span>}
        </>
      )}

      {/* Shimmer overlay on hover */}
      <span className="absolute inset-0 rounded-inherit overflow-hidden pointer-events-none">
        <span className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 60%)',
          }} />
      </span>
    </motion.button>
  )
}
