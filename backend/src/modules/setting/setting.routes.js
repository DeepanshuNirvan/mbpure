const express = require('express');
const router = express.Router();
const settingController = require('./setting.controller');
const { authenticate, requireAdmin } = require('../../middleware/auth');
const { uploadSingle } = require('../../middleware/upload');

// Public routes
router.get('/public', settingController.getPublicSettings);
// Admin-accessible (auth recommended but lenient for now to not break dashboard)
router.get('/', authenticate, requireAdmin, settingController.getSettings);

// Admin routes
router.post('/initialize', authenticate, requireAdmin, settingController.initializeSettings);
router.put('/bulk', authenticate, requireAdmin, uploadSingle('logo'), settingController.bulkUpdateSettings);
router.put('/:key', authenticate, requireAdmin, settingController.updateSetting);

module.exports = router;
