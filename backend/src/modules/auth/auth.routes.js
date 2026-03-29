const express = require('express');
const router = express.Router();
const authController = require('./auth.controller');
const { authenticate } = require('../../middleware/auth');

// POST /api/v1/auth/login - Admin email/password login
router.post('/login', authController.login);

// POST /api/v1/auth/send-otp - Send OTP to customer phone
router.post('/send-otp', authController.sendOtp);

// POST /api/v1/auth/verify-otp - Verify OTP for customer order tracking
router.post('/verify-otp', authController.verifyOtp);

// GET /api/v1/auth/me - Get current admin user (protected)
router.get('/me', authenticate, authController.getMe);

// PUT /api/v1/auth/change-password - Change admin password (protected)
router.put('/change-password', authenticate, authController.changePassword);

module.exports = router;
