import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'
import ScrollReveal from '../animations/ScrollReveal'

const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    location: 'Mumbai',
    rating: 5,
    text: 'The quality of MB Pure spices is absolutely exceptional! The aroma and flavor are unlike anything I\'ve found in local stores. My curries have never tasted better.',
    avatar: 'PS',
    product: 'Whole Spice Collection',
  },
  {
    id: 2,
    name: 'Rajesh Gupta',
    location: 'Delhi',
    rating: 5,
    text: 'I was skeptical at first, but MB Pure has completely won me over. Their dry fruits are the freshest I\'ve ever tasted, and the packaging is premium.',
    avatar: 'RG',
    product: 'Premium Dry Fruits Box',
  },
  {
    id: 3,
    name: 'Ananya Patel',
    location: 'Bangalore',
    rating: 5,
    text: 'MB Pure is now a staple in my kitchen. The authenticity and purity of their products is unmatched. Fast delivery and beautiful packaging too!',
    avatar: 'AP',
    product: 'Organic Spice Blend',
  },
  {
    id: 4,
    name: 'Vikram Singh',
    location: 'Jaipur',
    rating: 5,
    text: 'A fantastic brand that truly lives up to its promise of purity. I\'ve been ordering for 6 months and the quality is consistently excellent.',
    avatar: 'VS',
    product: 'Monthly Spice Box',
  },
]

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0)
  const [autoPlay, setAutoPlay] = useState(true)

  useEffect(() => {
    if (!autoPlay) return
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % testimonials.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [autoPlay])

  const prev = () => { setCurrent(p => (p - 1 + testimonials.length) % testimonials.length); setAutoPlay(false) }
  const next = () => { setCurrent(p => (p + 1) % testimonials.length); setAutoPlay(false) }

  return (
    <section className="section-padding overflow-hidden"
      style={{ background: 'var(--color-bg-alt)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-12">
          <p className="text-xs font-jost uppercase tracking-widest mb-2" style={{ color: 'var(--color-accent)' }}>
            What People Say
          </p>
          <h2 className="font-bodoni text-3xl sm:text-4xl font-semibold" style={{ color: 'var(--color-text)' }}>
            Customer <span className="text-gradient-gold">Love</span>
          </h2>
          <div className="section-divider mt-4" />
        </ScrollReveal>

        <div className="relative max-w-3xl mx-auto">
          {/* Testimonial Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="text-center p-8 md:p-12 rounded-3xl relative"
              style={{
                background: 'var(--color-bg-card)',
                border: '1px solid var(--color-border)',
                boxShadow: '0 20px 60px var(--color-shadow)',
              }}
            >
              {/* Quote icon */}
              <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{ background: 'rgba(212, 175, 55, 0.1)' }}>
                <Quote size={20} style={{ color: 'var(--color-accent)' }} />
              </div>

              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {[1, 2, 3, 4, 5].map(i => (
                  <Star key={i} size={16} fill="var(--color-accent)" style={{ color: 'var(--color-accent)' }} />
                ))}
              </div>

              {/* Text */}
              <p className="font-jost text-lg leading-relaxed mb-8 max-w-xl mx-auto"
                style={{ color: 'var(--color-text-muted)' }}>
                "{testimonials[current].text}"
              </p>

              {/* Author */}
              <div className="flex items-center justify-center gap-3">
                <div className="w-12 h-12 rounded-full flex items-center justify-center font-bodoni font-bold text-white text-sm"
                  style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-light))' }}>
                  {testimonials[current].avatar}
                </div>
                <div className="text-left">
                  <p className="font-jost font-semibold text-sm" style={{ color: 'var(--color-text)' }}>
                    {testimonials[current].name}
                  </p>
                  <p className="text-xs font-jost" style={{ color: 'var(--color-text-muted)' }}>
                    {testimonials[current].location} · {testimonials[current].product}
                  </p>
                </div>
              </div>

              {/* Gold accent line at bottom */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-0.5 rounded-full"
                style={{ background: 'linear-gradient(90deg, transparent, var(--color-accent), transparent)' }} />
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button onClick={prev}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
              style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border)' }}>
              <ChevronLeft size={18} style={{ color: 'var(--color-text)' }} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setCurrent(i); setAutoPlay(false) }}
                  className="rounded-full transition-all duration-300"
                  style={{
                    width: i === current ? 24 : 8,
                    height: 8,
                    background: i === current ? 'var(--color-accent)' : 'var(--color-border)',
                  }}
                />
              ))}
            </div>

            <button onClick={next}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
              style={{ background: 'var(--color-accent)' }}>
              <ChevronRight size={18} className="text-white" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
