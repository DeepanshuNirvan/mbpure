import React from 'react'
import { motion } from 'framer-motion'
import { Leaf, Shield, Award, Heart, Users, Globe, Star } from 'lucide-react'
import SEOHead from '../components/common/SEOHead'
import ScrollReveal from '../components/animations/ScrollReveal'
import CounterAnimation from '../components/animations/CounterAnimation'

const values = [
  { icon: Leaf, title: 'Natural Purity', desc: 'Every product is free from artificial additives, preservatives, and synthetic chemicals.' },
  { icon: Shield, title: 'Quality Control', desc: 'Rigorous testing at every stage from farm to packaging ensures premium quality.' },
  { icon: Heart, title: 'Customer First', desc: 'Your satisfaction and health are at the heart of everything we do.' },
  { icon: Globe, title: 'Sustainability', desc: 'We partner with farms that practice sustainable and eco-friendly agriculture.' },
]

const timeline = [
  { year: '2010', title: 'Our Beginning', desc: 'MB Pure was founded with a simple mission: bringing pure, natural products to every kitchen.' },
  { year: '2015', title: 'Growing Together', desc: 'Expanded our range to 50+ products and partnered with farms across India.' },
  { year: '2019', title: 'Quality Certified', desc: 'Received organic and quality certifications, validating our commitment to purity.' },
  { year: '2022', title: 'Going Digital', desc: 'Launched our online platform to reach customers across the country.' },
  { year: '2024', title: 'Today & Beyond', desc: 'Serving 10,000+ happy customers with 100+ premium products and growing.' },
]

export default function AboutPage() {
  return (
    <>
      <SEOHead title="About MB Pure" description="Learn about MB Pure's journey, mission, and commitment to pure, natural products." url="/about" />

      <div className="pt-20" style={{ background: 'var(--color-bg)' }}>
        {/* Hero */}
        <div className="relative py-20 overflow-hidden"
          style={{ background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)' }}>
          <div className="absolute inset-0 opacity-10"
            style={{ backgroundImage: `radial-gradient(circle, rgba(212,175,55,0.4) 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-xs font-jost uppercase tracking-widest mb-3" style={{ color: 'rgba(212,175,55,0.8)' }}>
                Our Story
              </p>
              <h1 className="font-bodoni text-4xl sm:text-5xl lg:text-6xl font-semibold text-white mb-6 leading-tight">
                Pure Flavors,<br />
                <span className="text-gradient-gold">Pure Passion</span>
              </h1>
              <p className="font-jost text-lg max-w-2xl mx-auto leading-relaxed"
                style={{ color: 'rgba(255,255,255,0.75)' }}>
                Born from a love for authentic Indian flavors and a commitment to purity,
                MB Pure has been on a mission to bring you the finest spices and natural products.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Stats */}
        <div className="py-12" style={{ background: 'var(--color-bg-alt)' }}>
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { value: 10, suffix: '+', label: 'Years of Excellence' },
                { value: 100, suffix: '+', label: 'Premium Products' },
                { value: 10000, suffix: '+', label: 'Happy Customers' },
                { value: 50, suffix: '+', label: 'Farm Partners' },
              ].map((stat) => (
                <ScrollReveal key={stat.label}>
                  <div className="font-bodoni font-bold text-3xl md:text-4xl" style={{ color: 'var(--color-accent)' }}>
                    <CounterAnimation end={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-sm font-jost mt-1" style={{ color: 'var(--color-text-muted)' }}>{stat.label}</p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>

        {/* Mission */}
        <section className="section-padding">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <ScrollReveal direction="right">
                <div className="rounded-3xl overflow-hidden aspect-[4/3]"
                  style={{ boxShadow: '0 30px 80px var(--color-shadow-md)' }}>
                  <img
                    src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=700&auto=format&fit=crop"
                    alt="MB Pure Mission"
                    className="w-full h-full object-cover"
                  />
                </div>
              </ScrollReveal>
              <div>
                <ScrollReveal delay={0.1}>
                  <p className="text-xs font-jost uppercase tracking-widest mb-3" style={{ color: 'var(--color-accent)' }}>
                    Our Mission
                  </p>
                  <h2 className="font-bodoni text-3xl sm:text-4xl font-semibold mb-6" style={{ color: 'var(--color-text)' }}>
                    Bringing Nature to<br />
                    <span className="text-gradient-gold">Your Kitchen</span>
                  </h2>
                  <p className="font-jost leading-relaxed mb-4" style={{ color: 'var(--color-text-muted)' }}>
                    We believe that the secret to extraordinary food lies in extraordinary ingredients.
                    That's why we go above and beyond to source the purest spices, driest dry fruits,
                    and finest FMCG products from trusted farms across India.
                  </p>
                  <p className="font-jost leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                    Our commitment to quality means no shortcuts — from the moment we select our farm partners
                    to the instant your package arrives at your door, purity and quality are our guiding principles.
                  </p>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section-padding" style={{ background: 'var(--color-bg-alt)' }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-12">
              <h2 className="font-bodoni text-3xl sm:text-4xl font-semibold" style={{ color: 'var(--color-text)' }}>
                Our <span className="text-gradient-gold">Values</span>
              </h2>
              <div className="section-divider mt-4" />
            </ScrollReveal>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((v, i) => (
                <ScrollReveal key={v.title} delay={i * 0.1}>
                  <div className="p-6 rounded-2xl text-center h-full"
                    style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border-light)' }}>
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4"
                      style={{ background: 'rgba(212, 175, 55, 0.1)', border: '1px solid rgba(212, 175, 55, 0.2)' }}>
                      <v.icon size={22} style={{ color: 'var(--color-accent)' }} />
                    </div>
                    <h3 className="font-bodoni font-semibold text-lg mb-3" style={{ color: 'var(--color-text)' }}>
                      {v.title}
                    </h3>
                    <p className="text-sm font-jost leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                      {v.desc}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="section-padding">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center mb-12">
              <h2 className="font-bodoni text-3xl sm:text-4xl font-semibold" style={{ color: 'var(--color-text)' }}>
                Our <span className="text-gradient-gold">Journey</span>
              </h2>
              <div className="section-divider mt-4" />
            </ScrollReveal>

            <div className="relative">
              <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-0.5"
                style={{ background: 'var(--color-border)', transform: 'translateX(-50%)' }} />

              <div className="space-y-10">
                {timeline.map((item, i) => (
                  <ScrollReveal key={item.year} delay={i * 0.1}>
                    <div className={`flex gap-6 ${i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'}`}>
                      <div className="flex-1 hidden sm:block" />
                      <div className="relative flex-shrink-0">
                        <div className="w-12 h-12 rounded-full flex items-center justify-center font-bodoni font-bold text-sm text-white z-10 relative"
                          style={{ background: 'linear-gradient(135deg, var(--color-accent), var(--color-accent-light))' }}>
                          {item.year.slice(2)}
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="p-5 rounded-2xl"
                          style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border-light)' }}>
                          <p className="text-xs font-jost font-semibold mb-1" style={{ color: 'var(--color-accent)' }}>
                            {item.year}
                          </p>
                          <h3 className="font-bodoni font-semibold text-lg mb-1" style={{ color: 'var(--color-text)' }}>
                            {item.title}
                          </h3>
                          <p className="text-sm font-jost" style={{ color: 'var(--color-text-muted)' }}>
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
