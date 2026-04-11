import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, MessageSquare, ChevronDown, Send, Instagram, Facebook } from 'lucide-react'
import SEOHead from '../components/common/SEOHead'
import ScrollReveal from '../components/animations/ScrollReveal'
import Button from '../components/common/Button'
import { useSettings } from '../hooks/useSettings'
import toast from 'react-hot-toast'

const faqs = [
  { q: 'Are your products 100% natural?', a: 'Yes, all MB Pure products are 100% natural with no artificial additives, preservatives, or synthetic chemicals.' },
  { q: 'What is your delivery time?', a: 'We deliver within 3-7 business days across India. Express delivery is available in select cities.' },
  { q: 'Do you offer bulk orders?', a: 'Yes! We offer special pricing for bulk orders. Contact us at info@mbpure.com for bulk pricing.' },
  { q: 'What is your return policy?', a: 'We accept returns within 7 days of delivery for damaged or incorrect products. Contact our support team.' },
  { q: 'Are your products certified organic?', a: 'Select products in our organic range are certified organic. Look for the organic certification badge on product pages.' },
]

export default function ContactPage() {
  const [openFAQ, setOpenFAQ] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const { register, handleSubmit, reset, formState: { errors } } = useForm()
  const { settings } = useSettings()

  const phone = settings?.phone || '+91 XXXXX XXXXX'
  const emailAddr = settings?.email || 'info@mbpure.com'
  const address = settings?.address || 'India'
  const social = settings?.socialLinks || {}

  const onSubmit = async (data) => {
    setSubmitting(true)
    await new Promise(r => setTimeout(r, 1200))
    toast.success('Message sent! We\'ll get back to you within 24 hours.')
    reset()
    setSubmitting(false)
  }

  return (
    <>
      <SEOHead title="Contact Us" url="/contact" />
      <div className="pt-20 pb-16 min-h-screen" style={{ background: 'var(--color-bg)' }}>
        {/* Header */}
        <div className="py-12" style={{ background: 'var(--color-bg-alt)', borderBottom: '1px solid var(--color-border-light)' }}>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <ScrollReveal>
              <p className="text-xs font-jost uppercase tracking-widest mb-2" style={{ color: 'var(--color-accent)' }}>
                Get in Touch
              </p>
              <h1 className="font-bodoni text-3xl sm:text-4xl font-semibold" style={{ color: 'var(--color-text)' }}>
                We'd Love to <span className="text-gradient-gold">Hear From You</span>
              </h1>
            </ScrollReveal>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-4">
              <ScrollReveal>
                {[
                  { icon: Phone, label: 'Phone', value: phone, href: `tel:${phone.replace(/\s/g, '')}` },
                  { icon: Mail, label: 'Email', value: emailAddr, href: `mailto:${emailAddr}` },
                  { icon: MapPin, label: 'Address', value: address, href: null },
                ].map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-4 p-4 rounded-2xl"
                    style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border-light)' }}>
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(212, 175, 55, 0.1)' }}>
                      <Icon size={18} style={{ color: 'var(--color-accent)' }} />
                    </div>
                    <div>
                      <p className="text-xs font-jost" style={{ color: 'var(--color-text-muted)' }}>{label}</p>
                      {href ? (
                        <a href={href} className="font-jost font-medium text-sm hover:text-[var(--color-accent)] transition-colors"
                          style={{ color: 'var(--color-text)' }}>{value}</a>
                      ) : (
                        <p className="font-jost font-medium text-sm" style={{ color: 'var(--color-text)' }}>{value}</p>
                      )}
                    </div>
                  </div>
                ))}

                {/* Social */}
                <div className="p-4 rounded-2xl" style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border-light)' }}>
                  <p className="text-xs font-jost mb-3" style={{ color: 'var(--color-text-muted)' }}>Follow Us</p>
                  <div className="flex gap-3">
                    {[
                      { icon: Instagram, label: 'Instagram', href: social.instagram || '#' },
                      { icon: Facebook, label: 'Facebook', href: social.facebook || '#' },
                    ].map(({ icon: Icon, label, href }) => (
                      <a key={label} href={href} aria-label={label}
                        className="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:scale-110"
                        style={{ background: 'rgba(212, 175, 55, 0.1)', border: '1px solid rgba(212, 175, 55, 0.2)', color: 'var(--color-accent)' }}>
                        <Icon size={16} />
                      </a>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Contact Form */}
            <ScrollReveal delay={0.2} className="lg:col-span-3">
              <form onSubmit={handleSubmit(onSubmit)}
                className="p-6 rounded-2xl"
                style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border)' }}>
                <h2 className="font-bodoni font-semibold text-xl mb-6" style={{ color: 'var(--color-text)' }}>
                  Send a Message
                </h2>
                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  {[
                    { name: 'name', label: 'Your Name *', placeholder: 'Full name' },
                    { name: 'phone', label: 'Phone Number', placeholder: 'Mobile number' },
                  ].map(field => (
                    <div key={field.name}>
                      <label className="block text-xs font-jost mb-1.5" style={{ color: 'var(--color-text-muted)' }}>
                        {field.label}
                      </label>
                      <input
                        {...register(field.name, { required: field.label.includes('*') })}
                        placeholder={field.placeholder}
                        className="premium-input w-full px-3 py-2.5 rounded-xl text-sm font-jost"
                      />
                      {errors[field.name] && (
                        <p className="text-xs mt-1" style={{ color: '#e05c4b' }}>Required</p>
                      )}
                    </div>
                  ))}
                </div>
                <div className="mb-4">
                  <label className="block text-xs font-jost mb-1.5" style={{ color: 'var(--color-text-muted)' }}>
                    Email *
                  </label>
                  <input
                    type="email"
                    {...register('email', { required: true })}
                    placeholder="your@email.com"
                    className="premium-input w-full px-3 py-2.5 rounded-xl text-sm font-jost"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-xs font-jost mb-1.5" style={{ color: 'var(--color-text-muted)' }}>
                    Subject
                  </label>
                  <input
                    {...register('subject')}
                    placeholder="How can we help?"
                    className="premium-input w-full px-3 py-2.5 rounded-xl text-sm font-jost"
                  />
                </div>
                <div className="mb-6">
                  <label className="block text-xs font-jost mb-1.5" style={{ color: 'var(--color-text-muted)' }}>
                    Message *
                  </label>
                  <textarea
                    {...register('message', { required: true })}
                    rows={5}
                    placeholder="Tell us about your query..."
                    className="premium-input w-full px-3 py-2.5 rounded-xl text-sm font-jost resize-none"
                  />
                </div>
                <Button type="submit" loading={submitting} fullWidth icon={<Send size={15} />}>
                  Send Message
                </Button>
              </form>
            </ScrollReveal>
          </div>

          {/* FAQ */}
          <div className="mt-16">
            <ScrollReveal className="text-center mb-10">
              <h2 className="font-bodoni text-2xl sm:text-3xl font-semibold" style={{ color: 'var(--color-text)' }}>
                Frequently Asked <span className="text-gradient-gold">Questions</span>
              </h2>
              <div className="section-divider mt-4" />
            </ScrollReveal>
            <div className="max-w-3xl mx-auto space-y-3">
              {faqs.map((faq, i) => (
                <ScrollReveal key={i} delay={i * 0.06}>
                  <div className="rounded-xl overflow-hidden"
                    style={{ border: '1px solid var(--color-border-light)', background: 'var(--color-bg-card)' }}>
                    <button
                      onClick={() => setOpenFAQ(openFAQ === i ? null : i)}
                      className="flex items-center justify-between w-full p-4 text-left"
                    >
                      <span className="font-jost font-semibold text-sm pr-4" style={{ color: 'var(--color-text)' }}>
                        {faq.q}
                      </span>
                      <ChevronDown
                        size={16}
                        style={{
                          color: 'var(--color-accent)',
                          transform: openFAQ === i ? 'rotate(180deg)' : 'none',
                          transition: 'transform 0.2s',
                          flexShrink: 0,
                        }}
                      />
                    </button>
                    {openFAQ === i && (
                      <motion.div
                        initial={{ height: 0 }} animate={{ height: 'auto' }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4 border-t" style={{ borderColor: 'var(--color-border-light)' }}>
                          <p className="text-sm font-jost pt-3 leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                            {faq.a}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
