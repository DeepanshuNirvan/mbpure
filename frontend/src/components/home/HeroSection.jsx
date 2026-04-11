import React, { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { ArrowDown, ShoppingBag, Leaf, Star } from 'lucide-react'
import { useSettings } from '../../hooks/useSettings'

// Spice dot particle
function SpiceDot({ x, y, size, color, delay, duration, rotate }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, background: color, filter: 'blur(0.5px)' }}
      animate={{
        y:       [0, -30, -15, -45, 0],
        x:       [0, 10, -8, 5, 0],
        opacity: [0, 1, 0.7, 0.9, 0],
        scale:   [0.4, 1, 0.8, 1.1, 0.3],
        rotate:  rotate ? [0, 360] : undefined,
      }}
      transition={{ duration, delay, repeat: Infinity, repeatDelay: Math.random() * 2 + 1, ease: 'easeInOut' }}
    />
  )
}

// Ambient glow blob
function GlowBlob({ x, y, size, color, duration, delay }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        left: `${x}%`, top: `${y}%`,
        width: size, height: size,
        background: color,
        filter: `blur(${size * 0.35}px)`,
        transform: 'translate(-50%, -50%)',
      }}
      animate={{ scale: [1, 1.25, 0.95, 1.1, 1], opacity: [0.12, 0.22, 0.1, 0.18, 0.12] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
    />
  )
}

// Floating product card
function FloatingCard({ left, top, driftY, delay, children }) {
  return (
    <motion.div
      className="absolute z-20 px-4 py-3 rounded-2xl pointer-events-none"
      style={{
        left, top,
        background: 'rgba(12, 8, 6, 0.9)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(212, 175, 55, 0.32)',
        boxShadow: '0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(212,175,55,0.15)',
      }}
      initial={{ opacity: 0, scale: 0.75, y: 20 }}
      animate={{
        opacity: 1, scale: 1,
        y: [0, driftY, 0],
      }}
      transition={{
        opacity: { duration: 0.5, delay: delay + 0.9 },
        scale:   { duration: 0.5, delay: delay + 0.9, ease: [0.34, 1.56, 0.64, 1] },
        y:       { duration: 4 + delay, repeat: Infinity, ease: 'easeInOut', delay: delay + 1.2 },
      }}
    >
      {children}
    </motion.div>
  )
}

const DOTS = [
  { x: 8,  y: 20, size: 6,  color: 'rgba(212,175,55,0.8)',  delay: 0,   duration: 7  },
  { x: 15, y: 60, size: 4,  color: 'rgba(255,215,0,0.6)',   delay: 1.5, duration: 9  },
  { x: 88, y: 15, size: 7,  color: 'rgba(212,175,55,0.7)',  delay: 0.5, duration: 8  },
  { x: 92, y: 70, size: 5,  color: 'rgba(255,215,0,0.5)',   delay: 2,   duration: 10 },
  { x: 50, y: 85, size: 6,  color: 'rgba(212,175,55,0.6)',  delay: 1,   duration: 7  },
  { x: 30, y: 10, size: 3,  color: 'rgba(255,215,0,0.7)',   delay: 3,   duration: 6  },
  { x: 70, y: 90, size: 4,  color: 'rgba(212,175,55,0.5)',  delay: 2.5, duration: 8  },
  { x: 5,  y: 80, size: 8,  color: 'rgba(26,74,46,0.8)',    delay: 1.2, duration: 11 },
  { x: 95, y: 40, size: 5,  color: 'rgba(42,107,67,0.7)',   delay: 0.8, duration: 9  },
  { x: 42, y: 5,  size: 4,  color: 'rgba(212,175,55,0.9)',  delay: 3.5, duration: 7  },
  { x: 20, y: 40, size: 9,  color: 'rgba(212,175,55,0.4)',  delay: 0.3, duration: 12, rotate: true },
  { x: 75, y: 55, size: 6,  color: 'rgba(255,215,0,0.6)',   delay: 1.8, duration: 8,  rotate: true },
  { x: 60, y: 25, size: 5,  color: 'rgba(212,175,55,0.7)',  delay: 2.2, duration: 9  },
  { x: 35, y: 75, size: 4,  color: 'rgba(26,74,46,0.6)',    delay: 4,   duration: 7  },
  { x: 80, y: 8,  size: 7,  color: 'rgba(212,175,55,0.5)',  delay: 1.6, duration: 10 },
]

export default function HeroSection() {
  const containerRef = useRef(null)
  const { scrollY } = useScroll()
  const { settings } = useSettings()

  // Multi-layer parallax — each layer moves at different speeds
  const bgY       = useSpring(useTransform(scrollY, [0, 700], [0, 180]),  { stiffness: 80, damping: 22 })
  const midY      = useSpring(useTransform(scrollY, [0, 700], [0, 90]),   { stiffness: 80, damping: 22 })
  const fgY       = useSpring(useTransform(scrollY, [0, 700], [0, 45]),   { stiffness: 80, damping: 22 })
  const cardRY    = useSpring(useTransform(scrollY, [0, 700], [0, 35]),   { stiffness: 60, damping: 18 })
  const textY     = useSpring(useTransform(scrollY, [0, 500], [0, -55]),  { stiffness: 60, damping: 22 })
  const heroOp    = useTransform(scrollY, [0, 420], [1, 0])
  const heroScale = useTransform(scrollY, [0, 420], [1, 0.96])

  const tagline = settings?.heroTagline || 'Pure Flavors, Pure Life.'
  const words = tagline.split(' ').map((t, i) => ({ t, gold: i % 2 !== 0 }))

  const scrollToNext = () => {
    const el = document.getElementById('marquee-section') || document.getElementById('categories-section')
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden"
    >
      {/* ── LAYER 0: Background gradient — moves fastest ── */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY }}>
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse 85% 75% at 55% 40%, #1a4a2e 0%, #0f2d1c 35%, #1a1210 65%, #090604 100%)'
        }} />
        {/* Subtle grid */}
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: `linear-gradient(rgba(212,175,55,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.8) 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
        }} />
      </motion.div>

      {/* ── LAYER 1: Ambient glows — medium depth ── */}
      <motion.div className="absolute inset-0 z-[1] pointer-events-none" style={{ y: midY }}>
        <GlowBlob x={18} y={28} size={420} color="rgba(26,74,46,0.65)"    duration={13} delay={0}   />
        <GlowBlob x={82} y={62} size={360} color="rgba(212,175,55,0.35)"  duration={16} delay={3}   />
        <GlowBlob x={50} y={82} size={290} color="rgba(26,74,46,0.42)"    duration={10} delay={1.5} />
        <GlowBlob x={8}  y={72} size={230} color="rgba(212,175,55,0.2)"   duration={14} delay={5}   />
        <GlowBlob x={90} y={18} size={270} color="rgba(26,74,46,0.5)"     duration={11} delay={2}   />
      </motion.div>

      {/* ── LAYER 2: Spice particles — foreground depth ── */}
      <motion.div className="absolute inset-0 z-[2] pointer-events-none" style={{ y: fgY }}>
        {DOTS.map((d, i) => <SpiceDot key={i} {...d} />)}
      </motion.div>

      {/* ── MAIN CONTENT ── */}
      <motion.div
        className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12"
        style={{ y: textY, opacity: heroOp, scale: heroScale }}
      >
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center min-h-[calc(100dvh-6rem)]">

          {/* ── LEFT: Copy ── */}
          <div className="text-center lg:text-left">

            {/* Pill badge */}
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.34, 1.56, 0.64, 1] }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-7"
              style={{
                background: 'rgba(212,175,55,0.1)',
                border: '1px solid rgba(212,175,55,0.32)',
                boxShadow: '0 0 28px rgba(212,175,55,0.08)',
              }}
            >
              <motion.span
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ background: '#D4AF37' }}
                animate={{ opacity: [1, 0.25, 1] }}
                transition={{ duration: 1.8, repeat: Infinity }}
              />
              <span style={{ color: '#D4AF37', fontFamily: 'var(--font-body)', fontSize: '11px', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase' }}>
                Farm to Table — 100% Pure &amp; Natural
              </span>
            </motion.div>

            {/* Headline — 3D word reveal */}
            <h1
              className="font-bold mb-5"
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2.8rem, 7vw, 5.8rem)',
                lineHeight: 1.07,
                letterSpacing: '-0.025em',
              }}
            >
              {words.map((w, i) => (
                <span key={i} style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', marginRight: '0.22em' }}>
                  <motion.span
                    style={{ display: 'inline-block', color: w.gold ? '#D4AF37' : 'white' }}
                    initial={{ y: '115%', rotateX: -45, opacity: 0 }}
                    animate={{ y: 0, rotateX: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.3 + i * 0.13, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {w.t}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.9 }}
              style={{
                fontFamily: 'var(--font-body)',
                color: 'rgba(245,240,232,0.7)',
                fontSize: 'clamp(0.95rem, 1.8vw, 1.12rem)',
                lineHeight: 1.75,
                maxWidth: '480px',
              }}
              className="mx-auto lg:mx-0 mb-9"
            >
              {settings?.heroSubtitle || 'Premium spices, dry fruits, and FMCG essentials — sourced directly from nature\'s finest farms. Experience the purity of tradition.'}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.08 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10"
            >
              <Link to="/products">
                <motion.button
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl font-semibold text-[#1a1a1a]"
                  style={{
                    background: 'linear-gradient(135deg, #D4AF37 0%, #FFD700 55%, #c9a227 100%)',
                    fontFamily: 'var(--font-body)',
                    fontSize: '15px',
                    minHeight: '52px',
                    boxShadow: '0 8px 32px rgba(212,175,55,0.45)',
                  }}
                  whileHover={{ scale: 1.04, y: -3, boxShadow: '0 16px 48px rgba(212,175,55,0.6)' }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  <ShoppingBag size={18} />
                  Shop Now
                </motion.button>
              </Link>
              <Link to="/about">
                <motion.button
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl font-medium"
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    border: '1.5px solid rgba(255,255,255,0.18)',
                    color: 'rgba(245,240,232,0.88)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    fontFamily: 'var(--font-body)',
                    fontSize: '15px',
                    minHeight: '52px',
                  }}
                  whileHover={{ scale: 1.03, background: 'rgba(255,255,255,0.1)', borderColor: 'rgba(212,175,55,0.5)' }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  <Leaf size={16} />
                  Our Story
                </motion.button>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="flex items-center gap-7 justify-center lg:justify-start"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.35 }}
            >
              {[
                { value: '100+',  label: 'Products' },
                { value: '10K+',  label: 'Customers' },
                { value: '100%',  label: 'Pure & Natural' },
              ].map((s, i) => (
                <motion.div
                  key={i}
                  className="text-center lg:text-left"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.35 + i * 0.1 }}
                >
                  <div style={{ fontFamily: 'var(--font-heading)', color: '#D4AF37', fontSize: 'clamp(1.4rem, 3vw, 2rem)', fontWeight: 700 }}>
                    {s.value}
                  </div>
                  <div style={{ fontFamily: 'var(--font-body)', color: 'rgba(245,240,232,0.48)', fontSize: '11px', marginTop: '2px' }}>
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* ── RIGHT: 3D Image showcase ── */}
          <motion.div
            className="hidden lg:block relative"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            style={{ y: cardRY }}
          >
            <motion.div
              className="relative z-10 mx-auto"
              style={{ maxWidth: 450, transformStyle: 'preserve-3d' }}
              initial={{ opacity: 0, scale: 0.8, rotateY: 18 }}
              animate={{
                opacity: 1,
                scale: 1,
                rotateY: 0,
                y: [0, -16, 0],
              }}
              transition={{
                opacity:  { duration: 0.7, delay: 0.7 },
                scale:    { duration: 0.9, delay: 0.7, ease: [0.22, 1, 0.36, 1] },
                rotateY:  { duration: 1.1, delay: 0.7, ease: [0.22, 1, 0.36, 1] },
                y:        { duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1.6 },
              }}
            >
              <div
                className="rounded-3xl overflow-hidden aspect-square relative"
                style={{
                  border: '1.5px solid rgba(212,175,55,0.22)',
                  boxShadow: '0 60px 140px rgba(0,0,0,0.65), 0 0 70px rgba(212,175,55,0.07)',
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=900&auto=format&fit=crop&q=80"
                  alt="Premium Spices Collection"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
                <div className="absolute inset-0" style={{
                  background: 'linear-gradient(145deg, rgba(212,175,55,0.1) 0%, transparent 45%, rgba(0,0,0,0.25) 100%)'
                }} />
              </div>

              {/* Orbital spice elements */}
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="absolute pointer-events-none"
                  style={{
                    top:   [`-10px`, 'calc(50% - 8px)', 'calc(100% - 8px)'][i],
                    left:  [`25%`, 'calc(100% - 8px)', '65%'][i],
                    width: 16, height: 16,
                    borderRadius: '50%',
                    background: `radial-gradient(circle, #D4AF37, #c9a227)`,
                    boxShadow: '0 0 12px rgba(212,175,55,0.6)',
                  }}
                  animate={{ rotate: [0, 360], scale: [0.8, 1.3, 0.8] }}
                  transition={{ duration: 3 + i * 1.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.8 }}
                />
              ))}
            </motion.div>

            {/* Floating card: Today's Pick */}
            <FloatingCard left="-80px" top="22%" driftY={-9} delay={0}>
              <p style={{ color: 'rgba(255,255,255,0.45)', fontFamily: 'var(--font-body)', fontSize: '11px', marginBottom: '3px' }}>
                Today's Pick
              </p>
              <p style={{ color: '#D4AF37', fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '15px' }}>
                Kashmiri Saffron
              </p>
              <div className="flex items-center gap-0.5 mt-1">
                {[1,2,3,4,5].map(n => (
                  <Star key={n} size={10} fill="#D4AF37" style={{ color: '#D4AF37' }} />
                ))}
              </div>
            </FloatingCard>

            {/* Floating card: Organic */}
            <FloatingCard left="calc(100% - 16px)" top="58%" driftY={7} delay={0.7}>
              <div className="flex items-center gap-2">
                <motion.span
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: '#4ade80', display: 'block' }}
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                <span style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'var(--font-body)', fontSize: '11px' }}>Farm Certified</span>
              </div>
              <p style={{ color: 'white', fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '15px', marginTop: '4px' }}>
                100% Organic
              </p>
            </FloatingCard>

            {/* Radial glow under image */}
            <motion.div
              className="absolute pointer-events-none -z-10"
              style={{
                inset: '-30%',
                background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(212,175,55,0.18) 0%, transparent 70%)',
                filter: 'blur(25px)',
              }}
              animate={{ scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
        </div>

        {/* Mobile feature chips */}
        <motion.div
          className="flex lg:hidden items-center justify-center gap-2.5 mt-4 flex-wrap"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
        >
          {['100% Pure', 'Farm Fresh', 'Premium Quality'].map((tag) => (
            <span
              key={tag}
              style={{
                fontFamily: 'var(--font-body)',
                background: 'rgba(212,175,55,0.1)',
                border: '1px solid rgba(212,175,55,0.25)',
                color: '#D4AF37',
                fontSize: '11px',
                fontWeight: 600,
                padding: '6px 14px',
                borderRadius: '100px',
                letterSpacing: '0.03em',
              }}
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToNext}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        style={{ background: 'none', border: 'none', cursor: 'pointer' }}
        aria-label="Scroll to content"
      >
        <span style={{ color: 'rgba(255,255,255,0.3)', fontFamily: 'var(--font-body)', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          style={{
            width: 36, height: 36,
            borderRadius: '50%',
            border: '1.5px solid rgba(212,175,55,0.32)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <ArrowDown size={14} style={{ color: '#D4AF37' }} />
        </motion.div>
      </motion.button>
    </section>
  )
}
