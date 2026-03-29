'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('blogs', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false
      },
      title: {
        type: Sequelize.STRING(300),
        allowNull: false
      },
      slug: {
        type: Sequelize.STRING(350),
        allowNull: false,
        unique: true
      },
      content: {
        type: Sequelize.TEXT,
        allowNull: false
      },
      excerpt: {
        type: Sequelize.STRING(500),
        allowNull: true
      },
      featuredImage: {
        type: Sequelize.STRING(500),
        allowNull: true
      },
      author: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      tags: {
        type: Sequelize.ARRAY(Sequelize.STRING),
        defaultValue: []
      },
      isPublished: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
      publishedAt: {
        type: Sequelize.DATE,
        allowNull: true
      },
      metaTitle: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      metaDescription: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      viewCount: {
        type: Sequelize.INTEGER,
        defaultValue: 0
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

    await queryInterface.addIndex('blogs', ['slug'], { unique: true });
    await queryInterface.addIndex('blogs', ['isPublished']);
    await queryInterface.addIndex('blogs', ['publishedAt']);
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('blogs');
  }
};
