import React from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getBlogs } from '../../api/blogs'
import { ArrowRight, Calendar, Clock } from 'lucide-react'
import { format } from 'date-fns'
import ScrollReveal from '../animations/ScrollReveal'
import { useSettings } from '../../hooks/useSettings'

const fallbackBlogs = [
  {
    _id: '1', title: 'The Art of Blending Perfect Spices', slug: 'art-of-blending-spices',
    excerpt: 'Learn the ancient techniques of combining spices to create complex, layered flavors that elevate every dish.',
    featuredImage: 'https://images.unsplash.com/photo-1506368083636-6defb67639a5?w=600&auto=format&fit=crop',
    createdAt: new Date().toISOString(), readTime: 5, tags: ['Spices', 'Cooking'],
  },
  {
    _id: '2', title: 'Benefits of Dry Fruits in Your Daily Diet', slug: 'benefits-of-dry-fruits',
    excerpt: 'Discover how incorporating premium dry fruits into your daily routine can transform your health and wellness.',
    featuredImage: 'https://images.unsplash.com/photo-1608797178974-15b35a64ede9?w=600&auto=format&fit=crop',
    createdAt: new Date().toISOString(), readTime: 4, tags: ['Health', 'Nutrition'],
  },
  {
    _id: '3', title: 'From Farm to Fork: Our Sourcing Story', slug: 'farm-to-fork-sourcing',
    excerpt: 'A behind-the-scenes look at how MB Pure carefully selects and sources products from the finest farms.',
    featuredImage: 'https://images.unsplash.com/photo-1562411052-105105232432?w=600&auto=format&fit=crop',
    createdAt: new Date().toISOString(), readTime: 6, tags: ['Story', 'Organic'],
  },
]

export default function BlogPreview() {
  const { data, isLoading } = useQuery({
    queryKey: ['blogs', { limit: 3 }],
    queryFn: () => getBlogs({ limit: 3, published: true }),
    staleTime: 1000 * 60 * 10,
  })
  const { settings } = useSettings()
  const rawTitle = settings?.homepageSectionTitle3 || 'Latest from the Blog'
  const titleParts = rawTitle.split(' ')
  const titlePrefix = titleParts.slice(0, -1).join(' ')
  const titleLast   = titleParts[titleParts.length - 1]

  const blogs = data?.blogs || data || fallbackBlogs

  return (
    <section className="section-padding" style={{ background: 'var(--color-bg)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10 md:mb-14">
          <ScrollReveal>
            <p className="text-xs font-jost uppercase tracking-widest mb-2" style={{ color: 'var(--color-accent)' }}>
              Insights & Recipes
            </p>
            <h2 className="font-bodoni text-3xl sm:text-4xl font-semibold" style={{ color: 'var(--color-text)' }}>
              {titlePrefix && <>{titlePrefix}{' '}</>}
              <span className="text-gradient-gold">{titleLast}</span>
            </h2>
            <div className="section-divider mt-4 ml-0" style={{ margin: '16px 0 0' }} />
          </ScrollReveal>
          <ScrollReveal direction="left">
            <Link to="/blog"
              className="hidden md:flex items-center gap-2 font-jost text-sm font-medium hover:gap-4 transition-all"
              style={{ color: 'var(--color-accent)' }}>
              View All
              <ArrowRight size={16} />
            </Link>
          </ScrollReveal>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {blogs.slice(0, 3).map((blog, i) => (
            <ScrollReveal key={blog.id || blog._id || i} delay={i * 0.12}>
              <Link to={`/blog/${blog.slug}`} className="block group">
                <div className="rounded-2xl overflow-hidden"
                  style={{
                    background: 'var(--color-bg-card)',
                    border: '1px solid var(--color-border-light)',
                    transition: 'box-shadow 0.3s ease, transform 0.3s ease',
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
                  {/* Image */}
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={blog.featuredImage}
                      alt={blog.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    {/* Tags */}
                    {blog.tags?.length > 0 && (
                      <div className="flex gap-2 mb-3">
                        <span className="text-[10px] font-jost px-2 py-0.5 rounded-full"
                          style={{ background: 'rgba(212, 175, 55, 0.1)', color: 'var(--color-accent)' }}>
                          {blog.tags[0]}
                        </span>
                      </div>
                    )}

                    <h3 className="font-bodoni font-semibold text-base leading-snug mb-2 group-hover:text-[var(--color-accent)] transition-colors"
                      style={{ color: 'var(--color-text)' }}>
                      {blog.title}
                    </h3>

                    <p className="text-xs font-jost leading-relaxed mb-4 line-clamp-2"
                      style={{ color: 'var(--color-text-muted)' }}>
                      {blog.excerpt}
                    </p>

                    <div className="flex items-center gap-4 text-[11px] font-jost"
                      style={{ color: 'var(--color-text-light)' }}>
                      <span className="flex items-center gap-1">
                        <Calendar size={11} />
                        {format(new Date(blog.createdAt), 'MMM d, yyyy')}
                      </span>
                      {blog.readTime && (
                        <span className="flex items-center gap-1">
                          <Clock size={11} />
                          {blog.readTime} min read
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        <div className="text-center mt-10 md:hidden">
          <Link to="/blog"
            className="inline-flex items-center gap-2 font-jost text-sm font-medium"
            style={{ color: 'var(--color-accent)' }}>
            View All Articles
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
