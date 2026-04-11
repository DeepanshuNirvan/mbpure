import React, { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import SEOHead from '../components/common/SEOHead'
import HeroSection from '../components/home/HeroSection'
import CategoryGrid from '../components/home/CategoryGrid'
import FeaturedProducts from '../components/home/FeaturedProducts'
import MarqueeText from '../components/animations/MarqueeText'
import ScrollReveal from '../components/animations/ScrollReveal'
import { Leaf, Shield, Award, Truck } from 'lucide-react'

// Lazy-load below-the-fold sections
const AboutTeaser       = lazy(() => import('../components/home/AboutTeaser'))
const TestimonialsSection = lazy(() => import('../components/home/TestimonialsSection'))
const BlogPreview       = lazy(() => import('../components/home/BlogPreview'))
const Newsletter        = lazy(() => import('../components/home/Newsletter'))

function SectionFallback() {
  return <div className="section-padding" style={{ background: 'var(--color-bg)' }} />
}

const marqueeItems = [
  'Premium Spices', 'Whole Spices', 'Dry Fruits', 'FMCG Goods',
  '100% Pure', 'Farm to Table', 'Natural Flavors', 'Fresh Quality',
  'Authentic Taste', 'Pure & Premium',
]

const features = [
  { icon: Leaf, title: '100% Natural', desc: 'No artificial additives' },
  { icon: Shield, title: 'Quality Assured', desc: 'Lab tested & certified' },
  { icon: Award, title: 'Premium Grade', desc: 'Best in class quality' },
  { icon: Truck, title: 'Fast Delivery', desc: 'Pan India delivery' },
]

export default function HomePage() {
  return (
    <>
      <SEOHead
        title="MB Pure - Pure Flavors, Pure Life"
        description="Premium FMCG, Spices, Dry Fruits & Whole Spices. 100% Pure & Natural. Farm to Table."
        url="/"
      />

      {/* Hero */}
      <HeroSection />

      {/* Marquee ticker */}
      <div id="marquee-section" className="py-4"
        style={{ background: 'var(--color-primary)' }}>
        <MarqueeText
          items={marqueeItems}
          speed={35}
          className="py-2"
          itemClassName="text-sm font-jost font-medium tracking-widest uppercase"
          itemStyle={{ color: 'var(--color-accent)' }}
          separator="✦"
        />
      </div>

      {/* Features strip */}
      <div className="py-10" style={{ background: 'var(--color-bg-alt)', borderBottom: '1px solid var(--color-border-light)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <ScrollReveal key={f.title} delay={i * 0.1}>
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 text-center sm:text-left">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: 'rgba(212, 175, 55, 0.1)',
                      border: '1px solid rgba(212, 175, 55, 0.2)',
                    }}>
                    <f.icon size={18} style={{ color: 'var(--color-accent)' }} />
                  </div>
                  <div>
                    <h4 className="font-jost font-semibold text-sm" style={{ color: 'var(--color-text)' }}>
                      {f.title}
                    </h4>
                    <p className="text-xs font-jost mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
                      {f.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      {/* Categories */}
      <CategoryGrid />

      {/* Featured Products */}
      <FeaturedProducts />

      {/* Spice Art Section */}
      <section className="section-padding relative overflow-hidden"
        style={{ background: 'var(--color-primary)' }}>
        {/* Pattern */}
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(212,175,55,0.5) 1.5px, transparent 1.5px)`,
            backgroundSize: '40px 40px',
          }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-12">
            <h2 className="font-bodoni text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-4">
              The Art of <span className="text-gradient-gold">Pure Flavors</span>
            </h2>
            <p className="font-jost max-w-lg mx-auto" style={{ color: 'rgba(255,255,255,0.7)' }}>
              Every spice tells a story. Every flavor has a journey. We bring you the finest ingredients
              that transform ordinary meals into extraordinary experiences.
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: '🌿', title: 'Quality at Source', desc: 'We partner directly with farmers who share our commitment to purity and sustainable agriculture.' },
              { icon: '✨', title: 'Purity Guaranteed', desc: 'Every product undergoes rigorous quality testing to ensure you receive only the purest ingredients.' },
              { icon: '🎁', title: 'Fresh Every Time', desc: 'From harvest to packaging, we maintain the freshness and potency of every product we deliver.' },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.15}>
                <div className="p-6 rounded-2xl text-center"
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(212, 175, 55, 0.2)',
                    backdropFilter: 'blur(8px)',
                  }}>
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="font-bodoni font-semibold text-lg text-white mb-3">{item.title}</h3>
                  <p className="text-sm font-jost leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)' }}>
                    {item.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* About Teaser */}
      <Suspense fallback={<SectionFallback />}>
        <AboutTeaser />
      </Suspense>

      {/* Testimonials */}
      <Suspense fallback={<SectionFallback />}>
        <TestimonialsSection />
      </Suspense>

      {/* Blog Preview */}
      <Suspense fallback={<SectionFallback />}>
        <BlogPreview />
      </Suspense>

      {/* Newsletter */}
      <Suspense fallback={<SectionFallback />}>
        <Newsletter />
      </Suspense>
    </>
  )
}
