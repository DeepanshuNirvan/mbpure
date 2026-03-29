import React from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'

export default function Breadcrumb({ items = [] }) {
  return (
    <nav className="flex items-center gap-1.5 text-sm font-jost flex-wrap">
      <Link
        to="/"
        className="flex items-center gap-1 transition-colors hover:text-[var(--color-accent)]"
        style={{ color: 'var(--color-text-muted)' }}
      >
        <Home size={13} />
        <span className="hidden sm:inline">Home</span>
      </Link>
      {items.map((item, index) => (
        <React.Fragment key={index}>
          <ChevronRight size={13} style={{ color: 'var(--color-text-light)', flexShrink: 0 }} />
          {item.path && index < items.length - 1 ? (
            <Link
              to={item.path}
              className="transition-colors hover:text-[var(--color-accent)] truncate max-w-[150px]"
              style={{ color: 'var(--color-text-muted)' }}
            >
              {item.label}
            </Link>
          ) : (
            <span className="font-medium truncate max-w-[200px]" style={{ color: 'var(--color-text)' }}>
              {item.label}
            </span>
          )}
        </React.Fragment>
      ))}
    </nav>
  )
}
