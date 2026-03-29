const express = require('express');
const router = express.Router();
const mediaController = require('./media.controller');
const { authenticate, requireAdmin } = require('../../middleware/auth');
const { uploadSingle } = require('../../middleware/upload');

// All media routes require admin
router.post('/upload', authenticate, requireAdmin, uploadSingle('file'), mediaController.uploadMedia);
router.get('/', authenticate, requireAdmin, mediaController.getMedia);
router.delete('/:id', authenticate, requireAdmin, mediaController.deleteMedia);

module.exports = router;
