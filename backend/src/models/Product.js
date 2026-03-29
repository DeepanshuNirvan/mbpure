const { DataTypes } = require('sequelize');

const defineProduct = (sequelize) => {
  const Product = sequelize.define('Product', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: { notEmpty: true }
    },
    slug: {
      type: DataTypes.STRING(300),
      allowNull: false,
      unique: true
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    shortDescription: {
      type: DataTypes.STRING(500),
      allowNull: true
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: { min: 0 }
    },
    comparePrice: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      validate: { min: 0 }
    },
    sku: {
      type: DataTypes.STRING(100),
      allowNull: true,
      unique: true
    },
    stock: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: { min: 0 }
    },
    categoryId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: { model: 'categories', key: 'id' }
    },
    images: {
      type: DataTypes.JSONB,
      defaultValue: []
    },
    tags: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      defaultValue: []
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    isFeatured: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    isBestSeller: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    isNew: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    weight: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true
    },
    unit: {
      type: DataTypes.ENUM('g', 'kg', 'ml', 'l', 'pcs'),
      defaultValue: 'g'
    },
    nutritionalInfo: {
      type: DataTypes.JSONB,
      defaultValue: {}
    },
    metaTitle: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    metaDescription: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    viewCount: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    customBadge: {
      type: DataTypes.STRING(60),
      allowNull: true,
      comment: 'Custom badge text, e.g. "Hot Offer", "Today\'s Pick"'
    },
    badgeColor: {
      type: DataTypes.STRING(20),
      allowNull: true,
      defaultValue: 'gold',
      comment: 'Badge color key: gold, red, green, blue, purple, orange'
    }
  }, {
    tableName: 'products',
    timestamps: true
  });

  Product.associate = (models) => {
    Product.belongsTo(models.Category, { foreignKey: 'categoryId', as: 'category' });
    Product.hasMany(models.OrderItem, { foreignKey: 'productId', as: 'orderItems' });
    Product.hasMany(models.Review, { foreignKey: 'productId', as: 'reviews' });
    Product.hasMany(models.Wishlist, { foreignKey: 'productId', as: 'wishlists' });
  };

  return Product;
};

module.exports = defineProduct;
