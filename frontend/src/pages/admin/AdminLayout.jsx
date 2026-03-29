import React, { useState } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Package, FolderOpen, ShoppingBag,
  FileText, Image, Settings, LogOut, Menu, X, ChevronRight, Bell
} from 'lucide-react'
import toast from 'react-hot-toast'

const navItems = [
  { path: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/admin/orders', icon: ShoppingBag, label: 'Orders' },
  { path: '/admin/products', icon: Package, label: 'Products' },
  { path: '/admin/categories', icon: FolderOpen, label: 'Categories' },
  { path: '/admin/blogs', icon: FileText, label: 'Blogs' },
  { path: '/admin/media', icon: Image, label: 'Media' },
  { path: '/admin/settings', icon: Settings, label: 'Settings' },
]

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const navigate = useNavigate()

  const adminUser = (() => {
    try { return JSON.parse(localStorage.getItem('mbpure-admin-user') || '{}') } catch { return {} }
  })()

  const handleLogout = () => {
    localStorage.removeItem('mbpure-admin-token')
    localStorage.removeItem('mbpure-admin-user')
    toast.success('Logged out successfully')
    navigate('/admin/login')
  }

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50" style={{ background: '#f8f9fa' }}>
      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <AnimatePresence>
        <motion.aside
          initial={false}
          animate={{ width: sidebarOpen ? 240 : 64 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative z-40 flex flex-col flex-shrink-0"
          style={{
            background: 'linear-gradient(180deg, #1a4a2e 0%, #0f2d1c 100%)',
            borderRight: '1px solid rgba(212, 175, 55, 0.15)',
          }}
        >
          {/* Header */}
          <div className="flex items-center gap-3 p-4 border-b" style={{ borderColor: 'rgba(212, 175, 55, 0.15)', height: 64 }}>
            <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #D4AF37, #FFD700)' }}>
              <span className="font-bodoni font-bold text-white text-xs">MB</span>
            </div>
            {sidebarOpen && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <p className="font-bodoni font-bold text-sm text-white">MB Pure</p>
                <p className="text-[10px] font-jost" style={{ color: 'rgba(255,255,255,0.4)' }}>Admin Panel</p>
              </motion.div>
            )}
          </div>

          {/* Nav */}
          <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group relative ${
                    isActive ? 'text-white' : 'text-white/50 hover:text-white hover:bg-white/5'
                  }`
                }
                style={({ isActive }) => ({
                  background: isActive ? 'rgba(212, 175, 55, 0.15)' : 'transparent',
                  border: isActive ? '1px solid rgba(212, 175, 55, 0.3)' : '1px solid transparent',
                })}
                title={!sidebarOpen ? item.label : undefined}
              >
                {({ isActive }) => (
                  <>
                    <item.icon size={18} style={{ flexShrink: 0, color: isActive ? '#D4AF37' : 'inherit' }} />
                    {sidebarOpen && (
                      <span className="text-sm font-jost font-medium truncate">{item.label}</span>
                    )}
                    {isActive && sidebarOpen && (
                      <ChevronRight size={14} className="ml-auto" style={{ color: '#D4AF37' }} />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Logout */}
          <div className="p-3 border-t" style={{ borderColor: 'rgba(212, 175, 55, 0.15)' }}>
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl w-full transition-all text-white/50 hover:text-red-400 hover:bg-red-400/5"
            >
              <LogOut size={18} style={{ flexShrink: 0 }} />
              {sidebarOpen && <span className="text-sm font-jost">Logout</span>}
            </button>
          </div>
        </motion.aside>
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="flex items-center justify-between px-5 py-3 bg-white border-b flex-shrink-0"
          style={{ borderColor: '#e5e7eb', height: 64 }}>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {sidebarOpen
              ? <X size={20} className="text-gray-600" />
              : <Menu size={20} className="text-gray-600" />}
          </button>

          <div className="flex items-center gap-3">
            <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors relative">
              <Bell size={18} className="text-gray-600" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                style={{ background: 'linear-gradient(135deg, #1a4a2e, #2a6b43)' }}>
                {adminUser.name?.[0]?.toUpperCase() || 'A'}
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-jost font-semibold text-gray-800 leading-none">{adminUser.name || 'Admin'}</p>
                <p className="text-[11px] font-jost text-gray-500">{adminUser.email || ''}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-5 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
