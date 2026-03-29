import React, { Suspense, lazy, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { useThemeStore } from './store/themeStore'
import { useFontLoader } from './hooks/useFontLoader'
import LoadingSpinner from './components/common/LoadingSpinner'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import MobileBottomNav from './components/layout/MobileBottomNav'

// Lazy load all pages
const HomePage = lazy(() => import('./pages/HomePage'))
const ProductsPage = lazy(() => import('./pages/ProductsPage'))
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage'))
const CartPage = lazy(() => import('./pages/CartPage'))
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'))
const OrderSuccessPage = lazy(() => import('./pages/OrderSuccessPage'))
const TrackOrderPage = lazy(() => import('./pages/TrackOrderPage'))
const BlogsPage = lazy(() => import('./pages/BlogsPage'))
const BlogDetailPage = lazy(() => import('./pages/BlogDetailPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const GalleryPage = lazy(() => import('./pages/GalleryPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const MyOrdersPage = lazy(() => import('./pages/MyOrdersPage'))

// Admin pages
const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'))
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout'))
const Dashboard = lazy(() => import('./pages/admin/Dashboard'))
const AdminProducts = lazy(() => import('./pages/admin/Products'))
const ProductForm = lazy(() => import('./pages/admin/ProductForm'))
const AdminCategories = lazy(() => import('./pages/admin/Categories'))
const AdminOrders = lazy(() => import('./pages/admin/Orders'))
const OrderDetail = lazy(() => import('./pages/admin/OrderDetail'))
const AdminBlogs = lazy(() => import('./pages/admin/Blogs'))
const BlogForm = lazy(() => import('./pages/admin/BlogForm'))
const Media = lazy(() => import('./pages/admin/Media'))
const Settings = lazy(() => import('./pages/admin/Settings'))
const PrivateRoute = lazy(() => import('./pages/admin/PrivateRoute'))

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--color-bg)' }}>
    <LoadingSpinner size="lg" />
  </div>
)

// Public layout wrapper
function PublicLayout({ children }) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        {children}
      </main>
      <Footer />
      <MobileBottomNav />
    </>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname])
  return null
}

export default function App() {
  const { theme } = useThemeStore()
  useFontLoader()

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    if (theme === 'dark' || theme === 'gold') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [theme])

  return (
    <>
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/*" element={
              <Suspense fallback={<PageLoader />}>
                <PrivateRoute>
                  <AdminLayout />
                </PrivateRoute>
              </Suspense>
            }>
              <Route index element={<Dashboard />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="products" element={<AdminProducts />} />
              <Route path="products/new" element={<ProductForm />} />
              <Route path="products/edit/:id" element={<ProductForm />} />
              <Route path="categories" element={<AdminCategories />} />
              <Route path="orders" element={<AdminOrders />} />
              <Route path="orders/:id" element={<OrderDetail />} />
              <Route path="blogs" element={<AdminBlogs />} />
              <Route path="blogs/new" element={<BlogForm />} />
              <Route path="blogs/edit/:id" element={<BlogForm />} />
              <Route path="media" element={<Media />} />
              <Route path="settings" element={<Settings />} />
            </Route>

            {/* Public Routes */}
            <Route path="/" element={
              <PublicLayout>
                <HomePage />
              </PublicLayout>
            } />
            <Route path="/products" element={
              <PublicLayout>
                <ProductsPage />
              </PublicLayout>
            } />
            <Route path="/products/:slug" element={
              <PublicLayout>
                <ProductDetailPage />
              </PublicLayout>
            } />
            <Route path="/cart" element={
              <PublicLayout>
                <CartPage />
              </PublicLayout>
            } />
            <Route path="/checkout" element={
              <PublicLayout>
                <CheckoutPage />
              </PublicLayout>
            } />
            <Route path="/order-success" element={
              <PublicLayout>
                <OrderSuccessPage />
              </PublicLayout>
            } />
            <Route path="/track-order" element={
              <PublicLayout>
                <TrackOrderPage />
              </PublicLayout>
            } />
            <Route path="/blog" element={
              <PublicLayout>
                <BlogsPage />
              </PublicLayout>
            } />
            <Route path="/blog/:slug" element={
              <PublicLayout>
                <BlogDetailPage />
              </PublicLayout>
            } />
            <Route path="/about" element={
              <PublicLayout>
                <AboutPage />
              </PublicLayout>
            } />
            <Route path="/gallery" element={
              <PublicLayout>
                <GalleryPage />
              </PublicLayout>
            } />
            <Route path="/contact" element={
              <PublicLayout>
                <ContactPage />
              </PublicLayout>
            } />
            <Route path="/my-orders" element={
              <PublicLayout>
                <MyOrdersPage />
              </PublicLayout>
            } />
          </Routes>
        </Suspense>
      </AnimatePresence>
    </>
  )
}
