const express = require('express');
const router = express.Router();
const adminController = require('./admin.controller');
const { authenticate, requireAdmin } = require('../../middleware/auth');

// All admin routes are protected
router.use(authenticate, requireAdmin);

router.get('/dashboard', adminController.getDashboard);
router.get('/dashboard/revenue', adminController.getRevenueChart);
router.get('/orders', adminController.getOrders);
router.get('/products', adminController.getProducts);
router.get('/customers', adminController.getCustomers);
router.put('/settings/bulk', adminController.bulkUpdateSettings);

module.exports = router;
