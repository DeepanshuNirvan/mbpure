import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

// Standard scroll reveal
export default function ScrollReveal({
  children,
  delay = 0,
  duration = 0.65,
  direction = 'up',
  distance = 35,
  className = '',
  once = true,
  style = {},
}) {
  const { ref, inView } = useInView({ threshold: 0.12, triggerOnce: once })
  const dir = {
    up:    { y: distance, x: 0 },
    down:  { y: -distance, x: 0 },
    left:  { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
    none:  { x: 0, y: 0 },
  }
  const initial = { opacity: 0, ...dir[direction] }
  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : initial}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  )
}

// Stagger reveal
export function StaggerReveal({ children, delay = 0, stagger = 0.1, className = '' }) {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: stagger, delayChildren: delay } },
  }
  const item = {
    hidden: { opacity: 0, y: 24 },
    show:   { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
  }
  return (
    <motion.div ref={ref} variants={container} initial="hidden" animate={inView ? 'show' : 'hidden'} className={className}>
      {React.Children.map(children, (child, i) => (
        <motion.div key={i} variants={item}>{child}</motion.div>
      ))}
    </motion.div>
  )
}

// 3D Pop — pops out toward viewer on scroll
export function PopReveal({ children, delay = 0, className = '', once = true, style = {} }) {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: once })
  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ transformStyle: 'preserve-3d', ...style }}
      initial={{ opacity: 0, scale: 0.72, rotateX: -18, y: 40 }}
      animate={inView ? { opacity: 1, scale: 1, rotateX: 0, y: 0 } : { opacity: 0, scale: 0.72, rotateX: -18, y: 40 }}
      transition={{ duration: 0.72, delay, ease: [0.34, 1.2, 0.64, 1] }}
    >
      {children}
    </motion.div>
  )
}

// Tilt from side
export function TiltReveal({ children, delay = 0, from = 'left', className = '' }) {
  const { ref, inView } = useInView({ threshold: 0.12, triggerOnce: true })
  const rotateY = from === 'left' ? -22 : 22
  const xOff    = from === 'left' ? -50 : 50
  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ transformStyle: 'preserve-3d', perspective: 800 }}
      initial={{ opacity: 0, rotateY, x: xOff }}
      animate={inView ? { opacity: 1, rotateY: 0, x: 0 } : { opacity: 0, rotateY, x: xOff }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

// Scale zoom in
export function ScaleReveal({ children, delay = 0, className = '', once = true }) {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: once })
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, scale: 0.84 }}
      animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.84 }}
      transition={{ duration: 0.6, delay, ease: [0.34, 1.2, 0.64, 1] }}
    >
      {children}
    </motion.div>
  )
}

// Spice burst
export function SpiceBurstReveal({ children, delay = 0, className = '' }) {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, scale: 0, rotate: -45 }}
      animate={inView ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0, rotate: -45 }}
      transition={{ duration: 0.65, delay, ease: [0.34, 1.56, 0.64, 1] }}
    >
      {children}
    </motion.div>
  )
}
