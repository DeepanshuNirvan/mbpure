const express = require('express');
const router = express.Router();
const categoryController = require('./category.controller');
const { authenticate, requireAdmin } = require('../../middleware/auth');
const { uploadSingle } = require('../../middleware/upload');

// Public routes
router.get('/', categoryController.getCategories);
router.get('/:slug', categoryController.getCategory);

// Admin routes
router.post('/', authenticate, requireAdmin, uploadSingle('image'), categoryController.createCategory);
router.put('/:id', authenticate, requireAdmin, uploadSingle('image'), categoryController.updateCategory);
router.delete('/:id', authenticate, requireAdmin, categoryController.deleteCategory);

module.exports = router;
