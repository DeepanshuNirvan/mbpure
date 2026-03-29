'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('wishlists', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false
      },
      sessionId: {
        type: Sequelize.STRING(255),
        allowNull: false
      },
      productId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'products', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false
      }
    });

    await queryInterface.addIndex('wishlists', ['sessionId']);
    await queryInterface.addIndex('wishlists', ['productId']);
    await queryInterface.addIndex('wishlists', ['sessionId', 'productId'], { unique: true });
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('wishlists');
  }
};
