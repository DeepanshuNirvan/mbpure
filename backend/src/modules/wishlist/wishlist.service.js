const { Wishlist, Product } = require('../../models');

const getWishlist = async (sessionId) => {
  if (!sessionId) {
    throw Object.assign(new Error('Session ID is required'), { status: 400 });
  }

  const items = await Wishlist.findAll({
    where: { sessionId },
    include: [
      {
        model: Product,
        as: 'product',
        attributes: ['id', 'name', 'slug', 'price', 'comparePrice', 'images', 'stock', 'isActive'],
        where: { isActive: true },
        required: false
      }
    ],
    order: [['createdAt', 'DESC']]
  });

  return items;
};

const addToWishlist = async (sessionId, productId) => {
  if (!sessionId) {
    throw Object.assign(new Error('Session ID is required'), { status: 400 });
  }

  // Check product exists
  const product = await Product.findByPk(productId, {
    attributes: ['id', 'name', 'slug', 'price', 'comparePrice', 'images', 'stock', 'isActive']
  });

  if (!product || !product.isActive) {
    throw Object.assign(new Error('Product not found'), { status: 404 });
  }

  // Check if already in wishlist
  const existing = await Wishlist.findOne({ where: { sessionId, productId } });
  if (existing) {
    return { message: 'Product already in wishlist', item: existing };
  }

  const item = await Wishlist.create({ sessionId, productId });
  return { message: 'Added to wishlist', item, product };
};

const removeFromWishlist = async (sessionId, productId) => {
  if (!sessionId) {
    throw Object.assign(new Error('Session ID is required'), { status: 400 });
  }

  const item = await Wishlist.findOne({ where: { sessionId, productId } });

  if (!item) {
    throw Object.assign(new Error('Item not found in wishlist'), { status: 404 });
  }

  await item.destroy();
  return { productId, message: 'Removed from wishlist' };
};

module.exports = { getWishlist, addToWishlist, removeFromWishlist };
