import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getBlog } from '../api/blogs'
import { Calendar, Clock, ArrowLeft, Share2, Tag } from 'lucide-react'
import { format } from 'date-fns'
import SEOHead from '../components/common/SEOHead'
import Breadcrumb from '../components/common/Breadcrumb'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ScrollReveal from '../components/animations/ScrollReveal'
import toast from 'react-hot-toast'

export default function BlogDetailPage() {
  const { slug } = useParams()
  const { data, isLoading, isError } = useQuery({
    queryKey: ['blog', slug],
    queryFn: () => getBlog(slug),
    enabled: !!slug,
  })

  const blog = data?.blog || data

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center pt-20" style={{ background: 'var(--color-bg)' }}>
      <LoadingSpinner size="lg" />
    </div>
  )

  if (isError || !blog) return (
    <div className="min-h-screen flex items-center justify-center pt-20" style={{ background: 'var(--color-bg)' }}>
      <div className="text-center">
        <h2 className="font-bodoni text-2xl mb-4" style={{ color: 'var(--color-text)' }}>Post not found</h2>
        <Link to="/blog" className="text-[var(--color-accent)] font-jost">← Back to Blog</Link>
      </div>
    </div>
  )

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: blog.title, url: window.location.href })
    } else {
      navigator.clipboard.writeText(window.location.href)
      toast.success('Link copied!')
    }
  }

  return (
    <>
      <SEOHead
        title={blog.title}
        description={blog.excerpt}
        image={blog.featuredImage}
        url={`/blog/${slug}`}
        type="article"
      />
      <div className="pt-20 pb-16" style={{ background: 'var(--color-bg)' }}>
        {/* Hero */}
        <div className="relative">
          {blog.featuredImage && (
            <div className="relative h-64 sm:h-80 md:h-96 overflow-hidden">
              <img src={blog.featuredImage} alt={blog.title}
                className="w-full h-full object-cover" />
              <div className="absolute inset-0"
                style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.7) 100%)' }} />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 max-w-4xl mx-auto">
                {blog.tags?.map(tag => (
                  <span key={tag} className="inline-flex items-center gap-1 text-[10px] font-jost px-2 py-0.5 rounded-full mr-2 mb-2"
                    style={{ background: 'rgba(212,175,55,0.3)', color: '#D4AF37', border: '1px solid rgba(212,175,55,0.4)' }}>
                    <Tag size={9} />
                    {tag}
                  </span>
                ))}
                <h1 className="font-bodoni text-2xl sm:text-3xl md:text-4xl font-semibold text-white leading-tight">
                  {blog.title}
                </h1>
              </div>
            </div>
          )}
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-6">
            <Breadcrumb items={[
              { label: 'Blog', path: '/blog' },
              { label: blog.title },
            ]} />
          </div>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 mb-8 pb-6 border-b"
            style={{ borderColor: 'var(--color-border-light)' }}>
            <div className="flex items-center gap-2 text-sm font-jost" style={{ color: 'var(--color-text-muted)' }}>
              <Calendar size={14} />
              {format(new Date(blog.createdAt), 'MMMM d, yyyy')}
            </div>
            {blog.readTime && (
              <div className="flex items-center gap-2 text-sm font-jost" style={{ color: 'var(--color-text-muted)' }}>
                <Clock size={14} />
                {blog.readTime} min read
              </div>
            )}
            <button
              onClick={handleShare}
              className="ml-auto flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-jost"
              style={{ background: 'var(--color-bg-alt)', border: '1px solid var(--color-border)', color: 'var(--color-text-muted)' }}
            >
              <Share2 size={13} />
              Share
            </button>
          </div>

          {/* Content */}
          {!blog.featuredImage && (
            <h1 className="font-bodoni text-3xl md:text-4xl font-semibold mb-6" style={{ color: 'var(--color-text)' }}>
              {blog.title}
            </h1>
          )}

          {blog.excerpt && (
            <p className="font-jost text-lg leading-relaxed mb-8 font-light italic"
              style={{ color: 'var(--color-text-muted)', borderLeft: '3px solid var(--color-accent)', paddingLeft: '1rem' }}>
              {blog.excerpt}
            </p>
          )}

          <div className="font-jost leading-relaxed text-base"
            style={{ color: 'var(--color-text-muted)' }}
            dangerouslySetInnerHTML={{ __html: blog.content || '<p>Content not available.</p>' }}
          />

          {/* Back link */}
          <div className="mt-12 pt-8 border-t" style={{ borderColor: 'var(--color-border-light)' }}>
            <Link to="/blog"
              className="inline-flex items-center gap-2 font-jost text-sm font-medium hover:gap-4 transition-all"
              style={{ color: 'var(--color-accent)' }}>
              <ArrowLeft size={15} />
              Back to Blog
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
