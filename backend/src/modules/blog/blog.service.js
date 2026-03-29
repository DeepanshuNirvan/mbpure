const { Op } = require('sequelize');
const { Blog } = require('../../models');
const { generateUniqueSlug } = require('../../utils/slugify');

const getBlogs = async ({ page = 1, limit = 10, search, tag, adminView = false } = {}) => {
  const pageNum = Math.max(1, parseInt(page));
  const limitNum = Math.min(50, Math.max(1, parseInt(limit)));
  const offset = (pageNum - 1) * limitNum;

  const where = adminView ? {} : { isPublished: true };

  if (search) {
    where[Op.or] = [
      { title: { [Op.iLike]: `%${search}%` } },
      { excerpt: { [Op.iLike]: `%${search}%` } }
    ];
  }

  if (tag) {
    where.tags = { [Op.contains]: [tag] };
  }

  const { count, rows } = await Blog.findAndCountAll({
    where,
    order: [['publishedAt', 'DESC'], ['createdAt', 'DESC']],
    limit: limitNum,
    offset,
    attributes: adminView
      ? undefined
      : ['id', 'title', 'slug', 'excerpt', 'featuredImage', 'author', 'tags', 'publishedAt', 'viewCount', 'createdAt']
  });

  return {
    blogs: rows,
    pagination: {
      total: count,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(count / limitNum),
      hasNext: pageNum < Math.ceil(count / limitNum),
      hasPrev: pageNum > 1
    }
  };
};

const getBlogBySlug = async (slug, adminView = false) => {
  const where = adminView ? { slug } : { slug, isPublished: true };

  const blog = await Blog.findOne({ where });

  if (!blog) {
    throw Object.assign(new Error('Blog post not found'), { status: 404 });
  }

  // Increment view count (fire and forget)
  Blog.increment('viewCount', { where: { id: blog.id } }).catch(() => {});

  return blog;
};

const getBlogById = async (id) => {
  const blog = await Blog.findByPk(id);
  if (!blog) {
    throw Object.assign(new Error('Blog post not found'), { status: 404 });
  }
  return blog;
};

const createBlog = async (data) => {
  const slug = await generateUniqueSlug(data.title, Blog);

  const publishedAt = data.isPublished ? new Date() : null;

  const blog = await Blog.create({
    title: data.title,
    slug,
    content: data.content,
    excerpt: data.excerpt || null,
    featuredImage: data.featuredImage || null,
    author: data.author || 'MB Pure Team',
    tags: data.tags || [],
    isPublished: data.isPublished || false,
    publishedAt,
    metaTitle: data.metaTitle || null,
    metaDescription: data.metaDescription || null
  });

  return blog;
};

const updateBlog = async (id, data) => {
  const blog = await Blog.findByPk(id);
  if (!blog) {
    throw Object.assign(new Error('Blog post not found'), { status: 404 });
  }

  if (data.title && data.title !== blog.title) {
    data.slug = await generateUniqueSlug(data.title, Blog, id);
  }

  // Set publishedAt if publishing for the first time
  if (data.isPublished && !blog.isPublished && !blog.publishedAt) {
    data.publishedAt = new Date();
  }

  await blog.update(data);
  return blog.reload();
};

const deleteBlog = async (id) => {
  const blog = await Blog.findByPk(id);
  if (!blog) {
    throw Object.assign(new Error('Blog post not found'), { status: 404 });
  }

  await blog.destroy();
  return { id, message: 'Blog post deleted successfully' };
};

module.exports = { getBlogs, getBlogBySlug, getBlogById, createBlog, updateBlog, deleteBlog };
