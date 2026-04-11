const express = require('express');
const router = express.Router();
const blogController = require('./blog.controller');
const { authenticate, requireAdmin, optionalAuth } = require('../../middleware/auth');
const { uploadSingle } = require('../../middleware/upload');

// Public routes
router.get('/', optionalAuth, blogController.getBlogs);
router.get('/:slug', optionalAuth, blogController.getBlog);

// Admin routes
router.get('/by-id/:id', authenticate, requireAdmin, blogController.getBlogById);
router.patch('/:id/publish', authenticate, requireAdmin, blogController.togglePublish);
router.post('/', authenticate, requireAdmin, uploadSingle('featuredImageFile'), blogController.createBlog);
router.put('/:id', authenticate, requireAdmin, uploadSingle('featuredImageFile'), blogController.updateBlog);
router.delete('/:id', authenticate, requireAdmin, blogController.deleteBlog);

module.exports = router;
