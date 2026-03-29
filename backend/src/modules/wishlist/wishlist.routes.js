const express = require('express');
const router = express.Router();
const wishlistController = require('./wishlist.controller');

// All wishlist routes are public (session-based)
router.get('/', wishlistController.getWishlist);
router.post('/', wishlistController.addToWishlist);
router.delete('/:productId', wishlistController.removeFromWishlist);

module.exports = router;
