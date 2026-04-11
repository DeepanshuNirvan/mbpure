const Joi = require('joi');
const { successResponse, errorResponse, paginatedResponse } = require('../../utils/response');
const blogService = require('./blog.service');

const blogSchema = Joi.object({
  title: Joi.string().min(5).max(300).required(),
  content: Joi.string().min(10).required(),
  excerpt: Joi.string().max(500).optional().allow('', null),
  featuredImage: Joi.string().uri().optional().allow('', null),
  author: Joi.string().max(100).optional().allow('', null),
  tags: Joi.array().items(Joi.string()).default([]),
  isPublished: Joi.boolean().default(false),
  metaTitle: Joi.string().max(255).optional().allow('', null),
  metaDescription: Joi.string().optional().allow('', null),
  badgeLabel: Joi.string().max(60).optional().allow('', null)
});

const blogUpdateSchema = blogSchema.fork(['title', 'content'], (f) => f.optional());

const getBlogs = async (req, res, next) => {
  try {
    const adminView = req.user?.role === 'admin' && req.query.adminView === 'true';
    const { blogs, pagination } = await blogService.getBlogs({ ...req.query, adminView });
    return paginatedResponse(res, blogs, pagination, 'Blogs retrieved successfully');
  } catch (err) {
    next(err);
  }
};

const getBlog = async (req, res, next) => {
  try {
    const adminView = req.user?.role === 'admin';
    const blog = await blogService.getBlogBySlug(req.params.slug, adminView);
    return successResponse(res, { blog }, 'Blog retrieved successfully');
  } catch (err) {
    next(err);
  }
};

const createBlog = async (req, res, next) => {
  try {
    const body = { ...req.body };
    // Handle uploaded featured image
    if (req.file) {
      const baseUrl = `${req.protocol}://${req.get('host')}`;
      const relativePath = req.file.path.replace(/\\/g, '/').split('uploads/')[1];
      body.featuredImage = `${baseUrl}/uploads/${relativePath}`;
    }
    // Parse tags from FormData JSON string
    if (typeof body.tags === 'string') {
      try { body.tags = JSON.parse(body.tags); } catch { body.tags = []; }
    }
    // Coerce boolean
    if (body.isPublished !== undefined) body.isPublished = body.isPublished === 'true' || body.isPublished === true;

    const { error, value } = blogSchema.validate(body, { abortEarly: false, allowUnknown: true, stripUnknown: true });
    if (error) {
      const errors = error.details.map((d) => ({ field: d.path.join('.'), message: d.message.replace(/['"]/g, '') }));
      return errorResponse(res, 'Validation failed', 422, errors);
    }

    const blog = await blogService.createBlog(value);
    return successResponse(res, { blog }, 'Blog created successfully', 201);
  } catch (err) {
    next(err);
  }
};

const updateBlog = async (req, res, next) => {
  try {
    const body = { ...req.body };
    // Handle uploaded featured image
    if (req.file) {
      const baseUrl = `${req.protocol}://${req.get('host')}`;
      const relativePath = req.file.path.replace(/\\/g, '/').split('uploads/')[1];
      body.featuredImage = `${baseUrl}/uploads/${relativePath}`;
    }
    // Parse tags from FormData JSON string
    if (typeof body.tags === 'string') {
      try { body.tags = JSON.parse(body.tags); } catch { body.tags = []; }
    }
    // Coerce boolean
    if (body.isPublished !== undefined) body.isPublished = body.isPublished === 'true' || body.isPublished === true;

    const { error, value } = blogUpdateSchema.validate(body, { abortEarly: false, allowUnknown: true, stripUnknown: true });
    if (error) {
      const errors = error.details.map((d) => ({ field: d.path.join('.'), message: d.message.replace(/['"]/g, '') }));
      return errorResponse(res, 'Validation failed', 422, errors);
    }

    const blog = await blogService.updateBlog(req.params.id, value);
    return successResponse(res, { blog }, 'Blog updated successfully');
  } catch (err) {
    next(err);
  }
};

const deleteBlog = async (req, res, next) => {
  try {
    const result = await blogService.deleteBlog(req.params.id);
    return successResponse(res, result, 'Blog deleted successfully');
  } catch (err) {
    next(err);
  }
};

const togglePublish = async (req, res, next) => {
  try {
    const { Blog } = require('../../models');
    const blog = await Blog.findByPk(req.params.id);
    if (!blog) return errorResponse(res, 'Blog not found', 404);
    const isPublished = req.body.isPublished !== undefined ? Boolean(req.body.isPublished) : !blog.isPublished;
    await blog.update({ isPublished, publishedAt: isPublished ? new Date() : null });
    return successResponse(res, { id: blog.id, isPublished }, 'Blog publish status updated');
  } catch (err) {
    next(err);
  }
};

const getBlogById = async (req, res, next) => {
  try {
    const { Blog } = require('../../models');
    const blog = await Blog.findByPk(req.params.id);
    if (!blog) return errorResponse(res, 'Blog not found', 404);
    return successResponse(res, { blog });
  } catch (err) {
    next(err);
  }
};

module.exports = { getBlogs, getBlog, getBlogById, createBlog, updateBlog, deleteBlog, togglePublish };
