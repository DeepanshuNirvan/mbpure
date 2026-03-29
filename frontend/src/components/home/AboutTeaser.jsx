import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Leaf, Shield, Award } from 'lucide-react'
import ScrollReveal from '../animations/ScrollReveal'
import CounterAnimation from '../animations/CounterAnimation'
import Button from '../common/Button'

const stats = [
  { value: 10, suffix: '+', label: 'Years of Excellence' },
  { value: 100, suffix: '+', label: 'Premium Products' },
  { value: 10, suffix: 'K+', label: 'Happy Customers' },
  { value: 100, suffix: '%', label: 'Pure & Natural' },
]

const features = [
  { icon: Leaf, title: '100% Natural', desc: 'No artificial flavors or preservatives' },
  { icon: Shield, title: 'Quality Assured', desc: 'Tested and certified for purity' },
  { icon: Award, title: 'Farm Direct', desc: 'Sourced directly from trusted farms' },
]

export default function AboutTeaser() {
  return (
    <section className="section-padding overflow-hidden" style={{ background: 'var(--color-bg)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <ScrollReveal direction="right" className="relative order-2 lg:order-1">
            <div className="relative">
              {/* Main image */}
              <div className="rounded-3xl overflow-hidden aspect-[4/5]"
                style={{
                  boxShadow: '0 30px 80px var(--color-shadow-md)',
                  border: '1px solid var(--color-border)',
                }}>
                <img
                  src="https://images.unsplash.com/photo-1562411052-105105232432?w=600&auto=format&fit=crop"
                  alt="Farm to Table - MB Pure"
                  className="w-full h-full object-cover"
                />
                {/* Gold overlay at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-1/3"
                  style={{
                    background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 100%)'
                  }} />
              </div>

              {/* Floating stats card */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-6 top-1/4 p-5 rounded-2xl shadow-2xl"
                style={{
                  background: 'var(--color-bg-card)',
                  border: '1px solid var(--color-border)',
                }}
              >
                <p className="text-xs font-jost mb-1" style={{ color: 'var(--color-text-muted)' }}>
                  Product Range
                </p>
                <p className="font-bodoni font-bold text-2xl" style={{ color: 'var(--color-accent)' }}>
                  100+ Items
                </p>
                <p className="text-xs font-jost mt-1" style={{ color: 'var(--color-text-muted)' }}>
                  Premium Quality
                </p>
              </motion.div>

              {/* Bottom card */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -left-6 bottom-1/4 p-4 rounded-2xl shadow-2xl"
                style={{
                  background: 'linear-gradient(135deg, var(--color-accent), var(--color-accent-light))',
                }}
              >
                <p className="text-xs font-jost text-white/80">Purity</p>
                <p className="font-bodoni font-bold text-2xl text-white">100%</p>
                <p className="text-xs font-jost text-white/80">Natural</p>
              </motion.div>
            </div>
          </ScrollReveal>

          {/* Content Side */}
          <div className="order-1 lg:order-2">
            <ScrollReveal delay={0.1}>
              <p className="text-xs font-jost uppercase tracking-widest mb-3" style={{ color: 'var(--color-accent)' }}>
                Our Story
              </p>
              <h2 className="font-bodoni text-3xl sm:text-4xl lg:text-5xl font-semibold mb-6 leading-tight"
                style={{ color: 'var(--color-text)' }}>
                From Farm to <br />
                <span className="text-gradient-gold">Your Table</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="font-jost leading-relaxed mb-4" style={{ color: 'var(--color-text-muted)' }}>
                At MB Pure, we believe that the purest ingredients make the most memorable meals.
                Our journey began with a simple mission: to bring you premium spices, dry fruits,
                and FMCG products that are as close to nature as possible.
              </p>
              <p className="font-jost leading-relaxed mb-8" style={{ color: 'var(--color-text-muted)' }}>
                Every product in our collection is carefully sourced from trusted farms,
                processed with care, and delivered to your doorstep with the promise of
                unmatched purity and quality.
              </p>
            </ScrollReveal>

            {/* Features */}
            <ScrollReveal delay={0.3}>
              <div className="space-y-4 mb-8">
                {features.map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{
                        background: 'rgba(212, 175, 55, 0.1)',
                        border: '1px solid rgba(212, 175, 55, 0.2)',
                      }}>
                      <Icon size={18} style={{ color: 'var(--color-accent)' }} />
                    </div>
                    <div>
                      <h4 className="font-jost font-semibold text-sm" style={{ color: 'var(--color-text)' }}>
                        {title}
                      </h4>
                      <p className="text-xs font-jost" style={{ color: 'var(--color-text-muted)' }}>
                        {desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            {/* Stats */}
            <ScrollReveal delay={0.4}>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8 p-5 rounded-2xl"
                style={{
                  background: 'var(--color-bg-alt)',
                  border: '1px solid var(--color-border-light)',
                }}>
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="font-bodoni font-bold text-xl sm:text-2xl"
                      style={{ color: 'var(--color-accent)' }}>
                      <CounterAnimation end={stat.value} suffix={stat.suffix} />
                    </div>
                    <p className="text-[11px] font-jost leading-tight mt-0.5"
                      style={{ color: 'var(--color-text-muted)' }}>
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.5}>
              <Link to="/about">
                <Button variant="primary" className="gap-2">
                  Learn Our Story
                  <ArrowRight size={16} />
                </Button>
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
