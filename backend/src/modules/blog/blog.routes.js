const express = require('express');
const router = express.Router();
const blogController = require('./blog.controller');
const { authenticate, requireAdmin } = require('../../middleware/auth');

// Public routes
router.get('/', blogController.getBlogs);
router.get('/:slug', blogController.getBlog);

// Admin routes
router.get('/by-id/:id', authenticate, requireAdmin, blogController.getBlogById);
router.patch('/:id/publish', authenticate, requireAdmin, blogController.togglePublish);
router.post('/', authenticate, requireAdmin, blogController.createBlog);
router.put('/:id', authenticate, requireAdmin, blogController.updateBlog);
router.delete('/:id', authenticate, requireAdmin, blogController.deleteBlog);

module.exports = router;
