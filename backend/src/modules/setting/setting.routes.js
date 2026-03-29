const express = require('express');
const router = express.Router();
const settingController = require('./setting.controller');
const { authenticate, requireAdmin } = require('../../middleware/auth');

// Public routes
router.get('/public', settingController.getPublicSettings);
router.get('/', settingController.getSettings);

// Admin routes
router.post('/initialize', authenticate, requireAdmin, settingController.initializeSettings);
router.put('/bulk', authenticate, requireAdmin, settingController.bulkUpdateSettings);
router.put('/:key', authenticate, requireAdmin, settingController.updateSetting);

module.exports = router;
