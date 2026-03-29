import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowDown, ShoppingBag, Play } from 'lucide-react'
import FloatingParticles from '../animations/FloatingParticles'
import Button from '../common/Button'

const wordVariants = {
  hidden: { opacity: 0, y: 60, rotateX: -30 },
  visible: (i) => ({
    opacity: 1, y: 0, rotateX: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }
  })
}

export default function HeroSection() {
  const words = ['Pure', 'Flavors,', 'Pure', 'Life.']

  const scrollToNext = () => {
    const nextSection = document.getElementById('marquee-section')
    nextSection?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        {/* Gradient background */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(135deg, #0f2d1c 0%, #1a4a2e 30%, #0d1f12 60%, #1a1210 100%)'
        }} />

        {/* Decorative pattern */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, #D4AF37 1px, transparent 1px),
            radial-gradient(circle at 80% 20%, #D4AF37 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }} />

        {/* Floating particles */}
        <FloatingParticles count={30} />

        {/* Right side decorative circle */}
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.35, 0.2] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-[-100px] top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full hidden lg:block"
          style={{
            background: 'radial-gradient(circle, rgba(212, 175, 55, 0.25) 0%, transparent 70%)',
          }}
        />

        {/* Left accent */}
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute left-[-150px] bottom-1/4 w-[400px] h-[400px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(26, 74, 46, 0.4) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
              style={{
                background: 'rgba(212, 175, 55, 0.15)',
                border: '1px solid rgba(212, 175, 55, 0.3)',
              }}
            >
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
              <span className="text-xs font-jost tracking-widest uppercase text-[#D4AF37]">
                Farm to Table — 100% Pure
              </span>
            </motion.div>

            {/* Headline */}
            <h1 className="font-bodoni text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight mb-6 overflow-hidden">
              {words.map((word, i) => (
                <motion.span
                  key={i}
                  custom={i}
                  variants={wordVariants}
                  initial="hidden"
                  animate="visible"
                  className="inline-block mr-4"
                  style={{
                    color: (i === 1 || i === 3) ? '#D4AF37' : 'white',
                    display: 'inline-block',
                  }}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="text-lg sm:text-xl font-jost font-light leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0"
              style={{ color: 'rgba(245, 240, 232, 0.75)' }}
            >
              Premium spices, dry fruits, and FMCG essentials sourced from
              nature's finest farms. Experience the purity of tradition.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Link to="/products">
                <Button size="lg" className="font-semibold tracking-wide shadow-gold-lg">
                  <ShoppingBag size={18} />
                  Shop Now
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="outline" size="lg" className="tracking-wide">
                  Explore Our Story
                  <ArrowDown size={16} className="rotate-[-90deg]" />
                </Button>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="flex items-center gap-8 mt-10 justify-center lg:justify-start"
            >
              {[
                { value: '100+', label: 'Products' },
                { value: '10K+', label: 'Happy Customers' },
                { value: '100%', label: 'Pure & Natural' },
              ].map((stat, i) => (
                <div key={i} className="text-center lg:text-left">
                  <div className="font-bodoni font-bold text-2xl" style={{ color: '#D4AF37' }}>
                    {stat.value}
                  </div>
                  <div className="text-xs font-jost" style={{ color: 'rgba(245, 240, 232, 0.6)' }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right - Image showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 60 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block relative"
          >
            {/* Main product image container */}
            <div className="relative">
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 mx-auto"
                style={{ maxWidth: 420 }}
              >
                <div className="rounded-3xl overflow-hidden aspect-square"
                  style={{
                    background: 'rgba(212, 175, 55, 0.08)',
                    border: '2px solid rgba(212, 175, 55, 0.2)',
                    boxShadow: '0 40px 120px rgba(0,0,0,0.5)',
                  }}>
                  <img
                    src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800&auto=format&fit=crop"
                    alt="Premium Spices Collection"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Floating card 1 */}
                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                  className="absolute -left-12 top-1/4 px-4 py-3 rounded-2xl"
                  style={{
                    background: 'rgba(26, 18, 16, 0.9)',
                    backdropFilter: 'blur(16px)',
                    border: '1px solid rgba(212, 175, 55, 0.3)',
                  }}
                >
                  <p className="text-xs font-jost text-white/60">Today's Pick</p>
                  <p className="text-sm font-bodoni font-semibold text-[#D4AF37]">Kashmiri Saffron</p>
                  <p className="text-xs font-jost text-white/80">₹899 / 1g</p>
                </motion.div>

                {/* Floating card 2 */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                  className="absolute -right-8 bottom-1/4 px-4 py-3 rounded-2xl"
                  style={{
                    background: 'rgba(26, 18, 16, 0.9)',
                    backdropFilter: 'blur(16px)',
                    border: '1px solid rgba(212, 175, 55, 0.3)',
                  }}
                >
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-xs font-jost text-white/60">Farm Fresh</span>
                  </div>
                  <p className="text-sm font-bodoni font-semibold text-white mt-0.5">100% Organic</p>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToNext}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
      >
        <span className="text-xs font-jost tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.4)' }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown size={16} style={{ color: '#D4AF37' }} />
        </motion.div>
      </motion.button>
    </section>
  )
}
