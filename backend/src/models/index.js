const { Sequelize } = require('sequelize');
const config = require('../config/database');

const env = process.env.NODE_ENV || 'development';
const dbConfig = config[env];

const sequelize = new Sequelize(
  dbConfig.database,
  dbConfig.username,
  dbConfig.password,
  dbConfig
);

// Import model factory functions
const defineUser = require('./User');
const defineCategory = require('./Category');
const defineProduct = require('./Product');
const defineOrder = require('./Order');
const defineOrderItem = require('./OrderItem');
const defineBlog = require('./Blog');
const defineMedia = require('./Media');
const defineSetting = require('./Setting');
const defineWishlist = require('./Wishlist');
const defineReview = require('./Review');

// Initialize models
const User = defineUser(sequelize);
const Category = defineCategory(sequelize);
const Product = defineProduct(sequelize);
const Order = defineOrder(sequelize);
const OrderItem = defineOrderItem(sequelize);
const Blog = defineBlog(sequelize);
const Media = defineMedia(sequelize);
const Setting = defineSetting(sequelize);
const Wishlist = defineWishlist(sequelize);
const Review = defineReview(sequelize);

const models = {
  User,
  Category,
  Product,
  Order,
  OrderItem,
  Blog,
  Media,
  Setting,
  Wishlist,
  Review,
  sequelize,
  Sequelize
};

// Run associations
Object.values(models).forEach((model) => {
  if (model && typeof model.associate === 'function') {
    model.associate(models);
  }
});

module.exports = models;
