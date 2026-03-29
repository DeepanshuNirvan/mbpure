import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getBlogs } from '../api/blogs'
import { Search, Calendar, Clock, ArrowRight } from 'lucide-react'
import { format } from 'date-fns'
import SEOHead from '../components/common/SEOHead'
import ScrollReveal from '../components/animations/ScrollReveal'
import LoadingSpinner from '../components/common/LoadingSpinner'

const fallbackBlogs = Array.from({ length: 6 }, (_, i) => ({
  _id: String(i + 1),
  title: ['The Perfect Biryani Spice Guide', 'Health Benefits of Dry Fruits', 'Chai Masala: The Art of Blending',
    'From Farm to Your Kitchen', 'Ayurvedic Spices for Immunity', 'Premium Dry Fruits: A Buying Guide'][i],
  slug: ['biryani-spice-guide', 'dry-fruits-health', 'chai-masala-art', 'farm-to-kitchen', 'ayurvedic-spices', 'dry-fruits-guide'][i],
  excerpt: 'Discover the secrets behind premium quality ingredients that transform your cooking into an extraordinary culinary experience.',
  featuredImage: `https://picsum.photos/seed/blog${i}/600/400`,
  createdAt: new Date(Date.now() - i * 86400000 * 3).toISOString(),
  readTime: 4 + i,
  tags: [['Spices', 'Cooking', 'Health', 'Organic', 'Ayurveda', 'Guide'][i]],
}))

export default function BlogsPage() {
  const [search, setSearch] = useState('')
  const [activeTag, setActiveTag] = useState('')

  const { data, isLoading } = useQuery({
    queryKey: ['blogs', { published: true }],
    queryFn: () => getBlogs({ published: true, limit: 20 }),
  })

  const allBlogs = data?.blogs || data || fallbackBlogs
  const allTags = [...new Set(allBlogs.flatMap(b => b.tags || []))]

  const filtered = allBlogs.filter(blog => {
    const matchSearch = !search || blog.title.toLowerCase().includes(search.toLowerCase())
    const matchTag = !activeTag || blog.tags?.includes(activeTag)
    return matchSearch && matchTag
  })

  return (
    <>
      <SEOHead title="Blog - Recipes & Insights" url="/blog" />
      <div className="pt-20 pb-16 min-h-screen" style={{ background: 'var(--color-bg)' }}>
        {/* Hero */}
        <div className="py-12 md:py-16" style={{ background: 'var(--color-bg-alt)', borderBottom: '1px solid var(--color-border-light)' }}>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <ScrollReveal>
              <p className="text-xs font-jost uppercase tracking-widest mb-2" style={{ color: 'var(--color-accent)' }}>Our Blog</p>
              <h1 className="font-bodoni text-3xl sm:text-4xl md:text-5xl font-semibold mb-4" style={{ color: 'var(--color-text)' }}>
                Recipes, Insights &{' '}
                <span className="text-gradient-gold">Stories</span>
              </h1>
              <p className="font-jost max-w-lg mx-auto mb-6" style={{ color: 'var(--color-text-muted)' }}>
                Explore recipes, health tips, and stories from our farms.
              </p>
            </ScrollReveal>

            {/* Search */}
            <div className="relative max-w-md mx-auto">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: 'var(--color-text-muted)' }} />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search articles..."
                className="premium-input w-full pl-10 pr-4 py-3 rounded-2xl text-sm font-jost"
              />
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Tags Filter */}
          {allTags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-8">
              <button
                onClick={() => setActiveTag('')}
                className="px-4 py-1.5 rounded-full text-xs font-jost font-medium transition-all"
                style={{
                  background: !activeTag ? 'var(--color-accent)' : 'var(--color-bg-card)',
                  color: !activeTag ? 'white' : 'var(--color-text-muted)',
                  border: `1px solid ${!activeTag ? 'var(--color-accent)' : 'var(--color-border)'}`,
                }}
              >
                All
              </button>
              {allTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => setActiveTag(tag === activeTag ? '' : tag)}
                  className="px-4 py-1.5 rounded-full text-xs font-jost font-medium transition-all"
                  style={{
                    background: tag === activeTag ? 'var(--color-accent)' : 'var(--color-bg-card)',
                    color: tag === activeTag ? 'white' : 'var(--color-text-muted)',
                    border: `1px solid ${tag === activeTag ? 'var(--color-accent)' : 'var(--color-border)'}`,
                  }}
                >
                  {tag}
                </button>
              ))}
            </div>
          )}

          {isLoading ? (
            <div className="flex justify-center py-20"><LoadingSpinner size="lg" /></div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((blog, i) => (
                <ScrollReveal key={blog._id} delay={i * 0.08}>
                  <Link to={`/blog/${blog.slug}`} className="block group">
                    <div className="rounded-2xl overflow-hidden h-full"
                      style={{
                        background: 'var(--color-bg-card)',
                        border: '1px solid var(--color-border-light)',
                        transition: 'box-shadow 0.3s, transform 0.3s',
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.boxShadow = '0 12px 40px var(--color-shadow-md)'
                        e.currentTarget.style.transform = 'translateY(-4px)'
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.boxShadow = 'none'
                        e.currentTarget.style.transform = 'none'
                      }}
                    >
                      <div className="aspect-[16/9] overflow-hidden">
                        <img src={blog.featuredImage} alt={blog.title} loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      </div>
                      <div className="p-5">
                        {blog.tags?.[0] && (
                          <span className="text-[10px] font-jost px-2 py-0.5 rounded-full mb-3 inline-block"
                            style={{ background: 'rgba(212,175,55,0.1)', color: 'var(--color-accent)' }}>
                            {blog.tags[0]}
                          </span>
                        )}
                        <h2 className="font-bodoni font-semibold text-lg leading-snug mb-2 group-hover:text-[var(--color-accent)] transition-colors"
                          style={{ color: 'var(--color-text)' }}>
                          {blog.title}
                        </h2>
                        <p className="text-sm font-jost leading-relaxed mb-4 line-clamp-2"
                          style={{ color: 'var(--color-text-muted)' }}>
                          {blog.excerpt}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 text-[11px] font-jost"
                            style={{ color: 'var(--color-text-light)' }}>
                            <span className="flex items-center gap-1">
                              <Calendar size={10} />
                              {format(new Date(blog.createdAt), 'MMM d, yyyy')}
                            </span>
                            {blog.readTime && (
                              <span className="flex items-center gap-1">
                                <Clock size={10} />
                                {blog.readTime} min
                              </span>
                            )}
                          </div>
                          <ArrowRight size={14} style={{ color: 'var(--color-accent)' }}
                            className="group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
