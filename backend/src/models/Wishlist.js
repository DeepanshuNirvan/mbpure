const { DataTypes } = require('sequelize');

const defineWishlist = (sequelize) => {
  const Wishlist = sequelize.define('Wishlist', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    sessionId: {
      type: DataTypes.STRING(255),
      allowNull: false,
      comment: 'Session ID or phone number'
    },
    productId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'products', key: 'id' }
    }
  }, {
    tableName: 'wishlists',
    timestamps: true,
    updatedAt: false
  });

  Wishlist.associate = (models) => {
    Wishlist.belongsTo(models.Product, { foreignKey: 'productId', as: 'product' });
  };

  return Wishlist;
};

module.exports = defineWishlist;
