import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { Lock, Mail, Eye, EyeOff } from 'lucide-react'
import { adminLogin } from '../../api/admin'
import Button from '../../components/common/Button'
import toast from 'react-hot-toast'

export default function AdminLogin() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()

  const onSubmit = async (data) => {
    try {
      const result = await adminLogin(data)
      localStorage.setItem('mbpure-admin-token', result.token)
      localStorage.setItem('mbpure-admin-user', JSON.stringify(result.admin || {}))
      toast.success('Welcome back!')
      navigate('/admin/dashboard')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Invalid credentials')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4"
      style={{ background: 'linear-gradient(135deg, #0f2d1c 0%, #1a1210 100%)' }}>
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5"
        style={{ backgroundImage: `radial-gradient(circle, #D4AF37 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md relative z-10"
      >
        <div className="p-8 rounded-3xl"
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(212, 175, 55, 0.2)',
            boxShadow: '0 40px 120px rgba(0,0,0,0.5)',
          }}>
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
              style={{ background: 'linear-gradient(135deg, #D4AF37, #FFD700)' }}>
              <span className="font-bodoni font-bold text-white text-lg">MB</span>
            </div>
            <h1 className="font-bodoni font-bold text-2xl text-white">Admin Panel</h1>
            <p className="text-sm font-jost mt-1" style={{ color: 'rgba(255,255,255,0.5)' }}>
              MB Pure Management System
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-xs font-jost mb-1.5" style={{ color: 'rgba(255,255,255,0.6)' }}>
                Email
              </label>
              <div className="relative">
                <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2"
                  style={{ color: 'rgba(255,255,255,0.4)' }} />
                <input
                  type="email"
                  {...register('email', { required: 'Email is required' })}
                  placeholder="admin@mbpure.com"
                  className="w-full pl-9 pr-4 py-3 rounded-xl text-sm font-jost outline-none"
                  style={{
                    background: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    color: 'white',
                  }}
                />
              </div>
              {errors.email && (
                <p className="text-xs mt-1" style={{ color: '#e05c4b' }}>{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-jost mb-1.5" style={{ color: 'rgba(255,255,255,0.6)' }}>
                Password
              </label>
              <div className="relative">
                <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2"
                  style={{ color: 'rgba(255,255,255,0.4)' }} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  {...register('password', { required: 'Password is required' })}
                  placeholder="Enter password"
                  className="w-full pl-9 pr-10 py-3 rounded-xl text-sm font-jost outline-none"
                  style={{
                    background: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    color: 'white',
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: 'rgba(255,255,255,0.4)' }}
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs mt-1" style={{ color: '#e05c4b' }}>{errors.password.message}</p>
              )}
            </div>

            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3.5 rounded-xl font-jost font-semibold text-sm mt-2 disabled:opacity-50 flex items-center justify-center gap-2"
              style={{
                background: 'linear-gradient(135deg, #D4AF37, #FFD700)',
                color: 'white',
                boxShadow: '0 8px 24px rgba(212, 175, 55, 0.3)',
              }}
            >
              {isSubmitting ? (
                <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              ) : 'Sign In'}
            </motion.button>
          </form>

          <p className="text-center text-xs font-jost mt-6" style={{ color: 'rgba(255,255,255,0.3)' }}>
            MB Pure Admin Panel v1.0
          </p>
        </div>
      </motion.div>
    </div>
  )
}
