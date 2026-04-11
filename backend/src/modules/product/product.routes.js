const express = require('express');
const router = express.Router();
const productController = require('./product.controller');
const { authenticate, requireAdmin } = require('../../middleware/auth');
const { uploadMultiple } = require('../../middleware/upload');

// Public routes
router.get('/', productController.getProducts);
router.get('/featured', productController.getFeaturedProducts);
router.get('/bestsellers', productController.getBestsellers);
router.get('/:slug', productController.getProduct);
router.get('/:id/reviews', productController.getProductReviews);
router.post('/:id/reviews', productController.addReview);

// Admin routes
router.get('/by-id/:id', authenticate, requireAdmin, productController.getProductById);
router.patch('/:id/toggle', authenticate, requireAdmin, productController.toggleField);
router.post('/', authenticate, requireAdmin, uploadMultiple('images', 8), productController.createProduct);
router.put('/:id', authenticate, requireAdmin, uploadMultiple('images', 8), productController.updateProduct);
router.delete('/:id', authenticate, requireAdmin, productController.deleteProduct);
router.post('/:id/images', authenticate, requireAdmin, uploadMultiple('images', 5), productController.uploadProductImages);
router.delete('/:id/images/:imageIndex', authenticate, requireAdmin, productController.removeProductImage);
router.patch('/:id/stock', authenticate, requireAdmin, productController.updateStock);

module.exports = router;
