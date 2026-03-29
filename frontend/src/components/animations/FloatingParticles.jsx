import React, { useMemo } from 'react'
import { motion } from 'framer-motion'

const PARTICLE_COLORS = [
  'rgba(212, 175, 55, 0.7)',   // gold
  'rgba(212, 175, 55, 0.4)',   // gold light
  'rgba(255, 215, 0, 0.5)',    // bright gold
  'rgba(26, 74, 46, 0.5)',     // deep green
  'rgba(42, 107, 67, 0.4)',    // medium green
  'rgba(245, 240, 232, 0.4)',  // cream
  'rgba(139, 105, 20, 0.5)',   // dark gold
]

const SPICE_SHAPES = ['●', '◆', '▲', '✦', '❋', '✿']

export default function FloatingParticles({ count = 25, className = '' }) {
  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 8 + 4,
      color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
      shape: Math.random() > 0.5 ? 'circle' : 'dot',
      duration: Math.random() * 8 + 6,
      delay: Math.random() * 5,
      driftX: (Math.random() - 0.5) * 60,
      driftY: -(Math.random() * 80 + 40),
    }))
  }, [count])

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.color,
            filter: 'blur(0.5px)',
          }}
          animate={{
            x: [0, p.driftX, p.driftX * 0.5, 0],
            y: [0, p.driftY * 0.5, p.driftY, p.driftY * 1.5],
            opacity: [0, 0.8, 0.6, 0],
            scale: [0.5, 1, 0.8, 0.3],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            repeatDelay: Math.random() * 3,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Large decorative blobs */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={`blob-${i}`}
          className="absolute rounded-full opacity-10"
          style={{
            left: `${[15, 75, 45][i]}%`,
            top: `${[20, 60, 80][i]}%`,
            width: `${[200, 150, 180][i]}px`,
            height: `${[200, 150, 180][i]}px`,
            background: i === 1 ? 'var(--color-accent)' : 'var(--color-primary)',
            filter: 'blur(60px)',
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.08, 0.15, 0.08],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 2,
          }}
        />
      ))}
    </div>
  )
}
