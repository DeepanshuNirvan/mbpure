import React from 'react'
import { motion } from 'framer-motion'
import Button from './Button'

export default function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  actionTo,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-20 px-4 text-center"
    >
      {icon && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.1 }}
          className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
          style={{ background: 'rgba(212, 175, 55, 0.1)', border: '2px solid rgba(212, 175, 55, 0.2)' }}
        >
          <span className="text-3xl">{icon}</span>
        </motion.div>
      )}
      <h3 className="font-bodoni font-semibold text-xl mb-2" style={{ color: 'var(--color-text)' }}>
        {title}
      </h3>
      {description && (
        <p className="text-sm font-jost max-w-sm mb-6" style={{ color: 'var(--color-text-muted)' }}>
          {description}
        </p>
      )}
      {actionLabel && (
        <Button
          onClick={actionTo ? () => window.location.href = actionTo : onAction}
        >
          {actionLabel}
        </Button>
      )}
    </motion.div>
  )
}
