import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter, Youtube, Send } from 'lucide-react'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { useSettings } from '../../hooks/useSettings'
import { useState } from 'react'
import toast from 'react-hot-toast'

const footerLinks = {
  quickLinks: [
    { label: 'Home', path: '/' },
    { label: 'Shop All', path: '/products' },
    { label: 'About Us', path: '/about' },
    { label: 'Blog', path: '/blog' },
    { label: 'Contact', path: '/contact' },
    { label: 'Track Order', path: '/track-order' },
    { label: 'My Orders', path: '/my-orders' },
  ],
  categories: [
    { label: 'Whole Spices', path: '/products?category=whole-spices' },
    { label: 'Ground Spices', path: '/products?category=ground-spices' },
    { label: 'Dry Fruits', path: '/products?category=dry-fruits' },
    { label: 'Spice Blends', path: '/products?category=spice-blends' },
    { label: 'FMCG Products', path: '/products?category=fmcg' },
    { label: 'Organic Range', path: '/products?category=organic' },
  ],
}

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribing, setSubscribing] = useState(false)
  const { ref, controls, variants } = useScrollAnimation(0.05)
  const { settings } = useSettings()

  const phone = settings?.phone || '+91 XXXXX XXXXX'
  const emailAddr = settings?.email || 'info@mbpure.com'
  const address = settings?.address || 'India'
  const social = settings?.socialLinks || {}
  const siteName = settings?.siteName || 'MB Pure'
  const tagline = settings?.siteTagline || settings?.tagline || 'Pure Flavors, Pure Life'

  const handleSubscribe = async (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribing(true)
    await new Promise(r => setTimeout(r, 1000))
    toast.success('Thank you for subscribing!')
    setEmail('')
    setSubscribing(false)
  }

  return (
    <footer style={{ background: 'var(--color-footer-bg)', color: 'var(--color-footer-text)' }}>
      {/* Top gradient line */}
      <div className="h-1 w-full" style={{
        background: 'linear-gradient(90deg, var(--color-primary), var(--color-accent), var(--color-primary))'
      }} />

      <motion.div
        ref={ref}
        initial="hidden"
        animate={controls}
        variants={variants.staggerContainer}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          {/* Brand Column */}
          <motion.div variants={variants.staggerItem} className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #D4AF37, #FFD700)' }}>
                <span className="text-white font-bodoni font-bold text-sm">{siteName.slice(0, 2).toUpperCase()}</span>
              </div>
              <div>
                <span className="font-bodoni font-bold text-xl tracking-wide" style={{ color: '#D4AF37' }}>
                  {siteName}
                </span>
                <p className="text-[9px] tracking-[0.15em] uppercase font-jost"
                  style={{ color: 'rgba(245, 240, 232, 0.6)' }}>
                  {tagline}
                </p>
              </div>
            </div>
            <p className="text-sm font-jost leading-relaxed mb-6"
              style={{ color: 'rgba(245, 240, 232, 0.7)' }}>
              Bringing you the finest spices, dry fruits, and FMCG products
              sourced directly from nature's finest farms. Pure, authentic, and premium quality.
            </p>

            {/* Social Links */}
            <div className="flex gap-3">
              {[
                { icon: Instagram, href: social.instagram || '#', label: 'Instagram' },
                { icon: Facebook, href: social.facebook || '#', label: 'Facebook' },
                { icon: Twitter, href: social.twitter || '#', label: 'Twitter' },
                { icon: Youtube, href: social.youtube || '#', label: 'YouTube' },
              ].map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} aria-label={label}
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
                  style={{
                    background: 'rgba(212, 175, 55, 0.15)',
                    border: '1px solid rgba(212, 175, 55, 0.3)',
                    color: '#D4AF37'
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(212, 175, 55, 0.3)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(212, 175, 55, 0.15)'}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={variants.staggerItem}>
            <h3 className="font-bodoni font-semibold text-base mb-5" style={{ color: '#D4AF37' }}>
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm font-jost transition-colors hover:text-[#D4AF37] flex items-center gap-1.5 group"
                    style={{ color: 'rgba(245, 240, 232, 0.7)' }}
                  >
                    <span className="w-0 group-hover:w-3 h-px transition-all duration-300"
                      style={{ background: '#D4AF37' }} />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Categories */}
          <motion.div variants={variants.staggerItem}>
            <h3 className="font-bodoni font-semibold text-base mb-5" style={{ color: '#D4AF37' }}>
              Categories
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.categories.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm font-jost transition-colors hover:text-[#D4AF37] flex items-center gap-1.5 group"
                    style={{ color: 'rgba(245, 240, 232, 0.7)' }}
                  >
                    <span className="w-0 group-hover:w-3 h-px transition-all duration-300"
                      style={{ background: '#D4AF37' }} />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact + Newsletter */}
          <motion.div variants={variants.staggerItem}>
            <h3 className="font-bodoni font-semibold text-base mb-5" style={{ color: '#D4AF37' }}>
              Get in Touch
            </h3>
            <ul className="space-y-3 mb-6">
              {phone && (
                <li>
                  <a href={`tel:${phone.replace(/\s/g, '')}`} className="flex items-center gap-2.5 text-sm font-jost hover:text-[#D4AF37] transition-colors"
                    style={{ color: 'rgba(245, 240, 232, 0.7)' }}>
                    <Phone size={14} style={{ color: '#D4AF37', flexShrink: 0 }} />
                    {phone}
                  </a>
                </li>
              )}
              {emailAddr && (
                <li>
                  <a href={`mailto:${emailAddr}`} className="flex items-center gap-2.5 text-sm font-jost hover:text-[#D4AF37] transition-colors"
                    style={{ color: 'rgba(245, 240, 232, 0.7)' }}>
                    <Mail size={14} style={{ color: '#D4AF37', flexShrink: 0 }} />
                    {emailAddr}
                  </a>
                </li>
              )}
              {address && (
                <li>
                  <div className="flex items-start gap-2.5 text-sm font-jost"
                    style={{ color: 'rgba(245, 240, 232, 0.7)' }}>
                    <MapPin size={14} style={{ color: '#D4AF37', flexShrink: 0, marginTop: 2 }} />
                    {address}
                  </div>
                </li>
              )}
            </ul>

            {/* Newsletter */}
            <div>
              <p className="text-xs font-jost mb-2" style={{ color: 'rgba(245, 240, 232, 0.5)' }}>
                Subscribe for exclusive offers
              </p>
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 rounded-lg text-sm font-jost outline-none min-w-0"
                  style={{
                    background: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(212, 175, 55, 0.2)',
                    color: 'white',
                  }}
                />
                <button
                  type="submit"
                  disabled={subscribing}
                  className="px-3 py-2 rounded-lg transition-all hover:scale-105 disabled:opacity-50"
                  style={{ background: 'linear-gradient(135deg, #D4AF37, #FFD700)' }}
                >
                  {subscribing ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <Send size={14} className="text-white" />
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderColor: 'rgba(212, 175, 55, 0.15)' }}>
          <p className="text-xs font-jost text-center sm:text-left"
            style={{ color: 'rgba(245, 240, 232, 0.5)' }}>
            &copy; {new Date().getFullYear()} {siteName}. All rights reserved. Made with love in India.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/privacy-policy" className="text-xs font-jost hover:text-[#D4AF37] transition-colors"
              style={{ color: 'rgba(245, 240, 232, 0.5)' }}>Privacy Policy</Link>
            <Link to="/terms" className="text-xs font-jost hover:text-[#D4AF37] transition-colors"
              style={{ color: 'rgba(245, 240, 232, 0.5)' }}>Terms of Service</Link>
          </div>
          {/* Payment icons placeholder */}
          <div className="flex items-center gap-2">
            {['UPI', 'Razorpay', 'COD'].map(method => (
              <span key={method} className="text-[10px] px-2 py-1 rounded font-jost"
                style={{
                  background: 'rgba(212, 175, 55, 0.1)',
                  border: '1px solid rgba(212, 175, 55, 0.2)',
                  color: '#D4AF37'
                }}>
                {method}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </footer>
  )
}
