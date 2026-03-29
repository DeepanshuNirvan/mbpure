import React from 'react'
import { Plus, Minus } from 'lucide-react'

export default function QuantitySelector({ value, onChange, min = 1, max = 99 }) {
  return (
    <div className="flex items-center gap-0">
      <button
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className="w-10 h-10 rounded-l-xl flex items-center justify-center transition-all disabled:opacity-40"
        style={{
          background: 'var(--color-bg-alt)',
          border: '1.5px solid var(--color-border)',
          borderRight: 'none',
        }}
      >
        <Minus size={14} style={{ color: 'var(--color-text)' }} />
      </button>
      <div className="w-14 h-10 flex items-center justify-center font-jost font-semibold text-sm"
        style={{
          background: 'var(--color-bg-card)',
          borderTop: '1.5px solid var(--color-border)',
          borderBottom: '1.5px solid var(--color-border)',
          color: 'var(--color-text)',
        }}>
        {value}
      </div>
      <button
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className="w-10 h-10 rounded-r-xl flex items-center justify-center transition-all disabled:opacity-40"
        style={{
          background: 'var(--color-accent)',
          border: '1.5px solid var(--color-accent)',
          borderLeft: 'none',
        }}
      >
        <Plus size={14} className="text-white" />
      </button>
    </div>
  )
}
