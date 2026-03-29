import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, ShoppingCart, ChevronDown, Share2, Truck, Shield, RotateCcw, Star } from 'lucide-react'
import { useProduct, useRelatedProducts } from '../hooks/useProducts'
import { useCart } from '../hooks/useCart'
import { useWishlistStore } from '../store/wishlistStore'
import SEOHead from '../components/common/SEOHead'
import Breadcrumb from '../components/common/Breadcrumb'
import ProductImageGallery from '../components/product/ProductImageGallery'
import QuantitySelector from '../components/product/QuantitySelector'
import ReviewSection from '../components/product/ReviewSection'
import ProductCard from '../components/common/ProductCard'
import LoadingSpinner from '../components/common/LoadingSpinner'
import Button from '../components/common/Button'
import toast from 'react-hot-toast'

const formatPrice = (p) => `₹${p?.toLocaleString('en-IN')}`

export default function ProductDetailPage() {
  const { slug } = useParams()
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('description')
  const [addingToCart, setAddingToCart] = useState(false)
  const { data, isLoading, isError } = useProduct(slug)
  const { addItem } = useCart()
  const { toggleItem, isInWishlist } = useWishlistStore()

  const product = data?.product || data

  const { data: relatedData } = useRelatedProducts(
    product?._id,
    product?.category?.slug || product?.category
  )
  const relatedProducts = relatedData?.products || relatedData || []

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center pt-20" style={{ background: 'var(--color-bg)' }}>
      <LoadingSpinner size="lg" />
    </div>
  )

  if (isError || !product) return (
    <div className="min-h-screen flex items-center justify-center pt-20" style={{ background: 'var(--color-bg)' }}>
      <div className="text-center">
        <h2 className="font-bodoni text-2xl mb-2" style={{ color: 'var(--color-text)' }}>Product Not Found</h2>
        <Link to="/products" className="text-[var(--color-accent)] font-jost">← Back to Products</Link>
      </div>
    </div>
  )

  const discount = product.comparePrice > product.price
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
    : 0
  const inWishlist = isInWishlist(product._id)
  const isOutOfStock = product.stock === 0

  const handleAddToCart = async () => {
    if (isOutOfStock) return
    setAddingToCart(true)
    addItem(product, quantity)
    await new Promise(r => setTimeout(r, 600))
    setAddingToCart(false)
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: product.name, url: window.location.href })
    } else {
      navigator.clipboard.writeText(window.location.href)
      toast.success('Link copied!')
    }
  }

  const tabs = ['description', 'nutrition', 'reviews']

  return (
    <>
      <SEOHead
        title={product.name}
        description={product.description?.slice(0, 160)}
        image={product.images?.[0]?.url}
        url={`/products/${slug}`}
        type="product"
      />

      <div className="pt-20 pb-12" style={{ background: 'var(--color-bg)' }}>
        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Breadcrumb items={[
            { label: 'Products', path: '/products' },
            { label: product.category?.name || 'Category', path: `/products?category=${product.category?.slug}` },
            { label: product.name },
          ]} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 mb-16">
            {/* Images */}
            <div>
              <ProductImageGallery images={product.images || []} productName={product.name} />
            </div>

            {/* Product Info */}
            <div>
              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-4">
                {product.isNew && (
                  <span className="px-3 py-1 rounded-full text-xs font-jost font-semibold text-white"
                    style={{ background: 'var(--color-badge-new)' }}>New Arrival</span>
                )}
                {product.isBestSeller && (
                  <span className="px-3 py-1 rounded-full text-xs font-jost font-semibold"
                    style={{ background: 'var(--color-badge-best)', color: '#1a1a1a' }}>Bestseller</span>
                )}
                {discount > 0 && (
                  <span className="px-3 py-1 rounded-full text-xs font-jost font-semibold text-white"
                    style={{ background: 'var(--color-badge-sale)' }}>{discount}% OFF</span>
                )}
              </div>

              {/* Category */}
              {product.category && (
                <Link
                  to={`/products?category=${product.category?.slug || product.category}`}
                  className="text-xs font-jost uppercase tracking-widest hover:opacity-70"
                  style={{ color: 'var(--color-accent)' }}>
                  {product.category?.name || product.category}
                </Link>
              )}

              <h1 className="font-bodoni text-3xl md:text-4xl font-semibold mt-2 mb-4 leading-tight"
                style={{ color: 'var(--color-text)' }}>
                {product.name}
              </h1>

              {/* Rating */}
              {product.rating > 0 && (
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex gap-0.5">
                    {[1,2,3,4,5].map(i => (
                      <Star key={i} size={14} fill={i <= product.rating ? 'var(--color-accent)' : 'none'}
                        style={{ color: 'var(--color-accent)' }} />
                    ))}
                  </div>
                  <span className="text-sm font-jost" style={{ color: 'var(--color-text-muted)' }}>
                    {product.rating.toFixed(1)} ({product.reviewCount || 0} reviews)
                  </span>
                </div>
              )}

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-6">
                <span className="font-bodoni font-bold text-3xl md:text-4xl"
                  style={{ color: 'var(--color-primary)' }}>
                  {formatPrice(product.price)}
                </span>
                {product.comparePrice > product.price && (
                  <span className="font-jost text-lg line-through" style={{ color: 'var(--color-text-light)' }}>
                    {formatPrice(product.comparePrice)}
                  </span>
                )}
                {product.unit && (
                  <span className="text-sm font-jost" style={{ color: 'var(--color-text-muted)' }}>
                    / {product.unit}
                  </span>
                )}
              </div>

              {/* Stock status */}
              <div className="flex items-center gap-2 mb-6">
                <div className={`w-2.5 h-2.5 rounded-full ${isOutOfStock ? 'bg-red-500' : product.stock <= 5 ? 'bg-yellow-500' : 'bg-green-500'}`} />
                <span className="text-sm font-jost"
                  style={{ color: isOutOfStock ? '#e05c4b' : product.stock <= 5 ? '#d97706' : 'var(--color-primary)' }}>
                  {isOutOfStock ? 'Out of Stock' : product.stock <= 5 ? `Only ${product.stock} left!` : 'In Stock'}
                </span>
              </div>

              {/* Short description */}
              {product.shortDescription && (
                <p className="font-jost leading-relaxed mb-6 pb-6 border-b"
                  style={{ color: 'var(--color-text-muted)', borderColor: 'var(--color-border-light)' }}>
                  {product.shortDescription}
                </p>
              )}

              {/* Quantity + Add to cart */}
              {!isOutOfStock && (
                <div className="flex items-center gap-4 mb-6">
                  <QuantitySelector
                    value={quantity}
                    onChange={setQuantity}
                    max={product.stock || 99}
                  />
                  <Button
                    onClick={handleAddToCart}
                    loading={addingToCart}
                    className="flex-1"
                    size="lg"
                    icon={<ShoppingCart size={18} />}
                  >
                    Add to Cart
                  </Button>
                </div>
              )}

              {isOutOfStock && (
                <div className="mb-6 py-3 px-4 rounded-xl text-center"
                  style={{ background: 'var(--color-bg-alt)', border: '1px solid var(--color-border)' }}>
                  <span className="font-jost text-sm" style={{ color: 'var(--color-text-muted)' }}>
                    This product is currently out of stock
                  </span>
                </div>
              )}

              {/* Wishlist + Share */}
              <div className="flex gap-3 mb-8">
                <button
                  onClick={() => toggleItem(product)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-jost font-medium transition-all"
                  style={{
                    background: inWishlist ? 'rgba(212, 175, 55, 0.1)' : 'var(--color-bg-alt)',
                    border: `1px solid ${inWishlist ? 'var(--color-accent)' : 'var(--color-border)'}`,
                    color: inWishlist ? 'var(--color-accent)' : 'var(--color-text-muted)',
                  }}
                >
                  <Heart size={15} fill={inWishlist ? 'var(--color-accent)' : 'none'} />
                  {inWishlist ? 'Saved' : 'Save'}
                </button>
                <button
                  onClick={handleShare}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-jost font-medium transition-all"
                  style={{
                    background: 'var(--color-bg-alt)',
                    border: '1px solid var(--color-border)',
                    color: 'var(--color-text-muted)',
                  }}
                >
                  <Share2 size={15} />
                  Share
                </button>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: Shield, label: 'Authentic & Pure' },
                  { icon: Truck, label: 'Fast Delivery' },
                  { icon: RotateCcw, label: 'Easy Returns' },
                ].map(({ icon: Icon, label }) => (
                  <div key={label}
                    className="flex flex-col items-center gap-2 py-3 rounded-xl text-center"
                    style={{ background: 'var(--color-bg-alt)', border: '1px solid var(--color-border-light)' }}>
                    <Icon size={16} style={{ color: 'var(--color-accent)' }} />
                    <span className="text-[11px] font-jost" style={{ color: 'var(--color-text-muted)' }}>
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="mb-16">
            <div className="flex gap-0 border-b mb-8 overflow-x-auto hide-scrollbar"
              style={{ borderColor: 'var(--color-border)' }}>
              {tabs.map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className="px-6 py-3 text-sm font-jost font-medium capitalize flex-shrink-0 border-b-2 transition-all"
                  style={{
                    borderColor: activeTab === tab ? 'var(--color-accent)' : 'transparent',
                    color: activeTab === tab ? 'var(--color-accent)' : 'var(--color-text-muted)',
                  }}
                >
                  {tab === 'reviews' ? `Reviews (${product.reviewCount || 0})` : tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {activeTab === 'description' && (
                  <div className="prose max-w-none font-jost leading-relaxed"
                    style={{ color: 'var(--color-text-muted)' }}>
                    {product.description || 'No description available.'}
                  </div>
                )}

                {activeTab === 'nutrition' && (
                  <div>
                    {product.nutritionalInfo && Object.keys(product.nutritionalInfo).length > 0 ? (
                      <div className="rounded-2xl overflow-hidden border" style={{ borderColor: 'var(--color-border)' }}>
                        <div className="p-4" style={{ background: 'var(--color-primary)' }}>
                          <h3 className="font-bodoni font-semibold text-lg text-white">Nutritional Information</h3>
                          <p className="text-xs font-jost text-white/60 mt-0.5">Per 100g serving</p>
                        </div>
                        <div className="divide-y" style={{ divideColor: 'var(--color-border-light)' }}>
                          {Object.entries(product.nutritionalInfo).map(([key, value]) => (
                            <div key={key} className="flex justify-between px-4 py-3">
                              <span className="text-sm font-jost capitalize"
                                style={{ color: 'var(--color-text-muted)' }}>{key}</span>
                              <span className="text-sm font-jost font-semibold"
                                style={{ color: 'var(--color-text)' }}>{value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <p className="font-jost" style={{ color: 'var(--color-text-muted)' }}>
                        Nutritional information not available for this product.
                      </p>
                    )}
                  </div>
                )}

                {activeTab === 'reviews' && (
                  <ReviewSection productId={product._id} />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div>
              <h2 className="font-bodoni text-2xl font-semibold mb-6" style={{ color: 'var(--color-text)' }}>
                You May Also <span className="text-gradient-gold">Like</span>
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {relatedProducts.slice(0, 4).map((p, i) => (
                  <ProductCard key={p._id} product={p} index={i} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
