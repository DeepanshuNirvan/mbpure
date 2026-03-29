const express = require('express');
const router = express.Router();
const orderController = require('./order.controller');
const { authenticate, requireAdmin } = require('../../middleware/auth');

// Public routes
router.post('/', orderController.placeOrder);
router.post('/razorpay/create', orderController.createRazorpayOrder);
router.post('/razorpay/verify', orderController.verifyRazorpayPayment);
router.get('/track/:orderNumber', orderController.trackOrder);
router.get('/my-orders', orderController.getMyOrders);

// Admin routes
router.get('/analytics/summary', authenticate, requireAdmin, orderController.getAnalytics);
router.get('/', authenticate, requireAdmin, orderController.getOrders);
router.get('/:id', authenticate, requireAdmin, orderController.getOrder);
router.patch('/:id/status', authenticate, requireAdmin, orderController.updateOrderStatus);

module.exports = router;
