import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Sparkles } from 'lucide-react'
import ScrollReveal from '../animations/ScrollReveal'
import toast from 'react-hot-toast'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 1000))
    setSubscribed(true)
    setLoading(false)
    toast.success('Welcome to MB Pure! Check your email for exclusive offers.')
  }

  return (
    <section className="section-padding overflow-hidden relative">
      {/* Background gradient */}
      <div className="absolute inset-0"
        style={{ background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)' }} />

      {/* Pattern overlay */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(212,175,55,0.4) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }} />

      {/* Glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-20"
        style={{ background: 'var(--color-accent)', filter: 'blur(100px)', transform: 'translateY(-50%)' }} />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full opacity-20"
        style={{ background: 'var(--color-accent)', filter: 'blur(100px)', transform: 'translateY(50%)' }} />

      <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <ScrollReveal>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6"
            style={{ background: 'rgba(212, 175, 55, 0.2)', border: '1px solid rgba(212, 175, 55, 0.3)' }}>
            <Sparkles size={12} style={{ color: '#D4AF37' }} />
            <span className="text-xs font-jost tracking-widest uppercase text-[#D4AF37]">
              Exclusive Offers
            </span>
          </div>
          <h2 className="font-bodoni text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-4">
            Join the{' '}
            <span className="text-gradient-gold">MB Pure</span>{' '}
            Family
          </h2>
          <p className="font-jost leading-relaxed mb-8" style={{ color: 'rgba(255,255,255,0.7)' }}>
            Subscribe to get exclusive recipes, early access to new products,
            seasonal offers, and stories from our farms.
          </p>

          {subscribed ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl"
              style={{ background: 'rgba(212, 175, 55, 0.2)', border: '1px solid rgba(212, 175, 55, 0.4)' }}
            >
              <span className="text-2xl">✓</span>
              <div className="text-left">
                <p className="font-jost font-semibold text-white">You're subscribed!</p>
                <p className="text-sm font-jost" style={{ color: 'rgba(255,255,255,0.7)' }}>
                  Welcome to the MB Pure family
                </p>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="flex-1 px-5 py-3.5 rounded-xl font-jost text-sm outline-none"
                style={{
                  background: 'rgba(255,255,255,0.12)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: 'white',
                  backdropFilter: 'blur(8px)',
                }}
              />
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="px-6 py-3.5 rounded-xl font-jost font-semibold text-sm flex items-center justify-center gap-2 flex-shrink-0"
                style={{
                  background: 'linear-gradient(135deg, #D4AF37, #FFD700)',
                  color: 'white',
                  boxShadow: '0 8px 24px rgba(212, 175, 55, 0.4)',
                }}
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Send size={15} />
                    Subscribe
                  </>
                )}
              </motion.button>
            </form>
          )}

          <p className="text-xs font-jost mt-4" style={{ color: 'rgba(255,255,255,0.4)' }}>
            No spam, unsubscribe anytime. We respect your privacy.
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}
