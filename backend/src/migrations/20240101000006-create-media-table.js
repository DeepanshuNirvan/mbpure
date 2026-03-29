'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('media', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false
      },
      filename: {
        type: Sequelize.STRING(255),
        allowNull: false
      },
      originalName: {
        type: Sequelize.STRING(255),
        allowNull: false
      },
      mimeType: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      size: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      url: {
        type: Sequelize.STRING(500),
        allowNull: false
      },
      type: {
        type: Sequelize.ENUM('image', 'logo', 'banner', 'product', 'blog', 'other'),
        defaultValue: 'image'
      },
      altText: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false
      }
    });

    await queryInterface.addIndex('media', ['type']);
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('media');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_media_type";');
  }
};
