'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('settings', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false
      },
      key: {
        type: Sequelize.STRING(100),
        allowNull: false,
        unique: true
      },
      value: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      type: {
        type: Sequelize.ENUM('string', 'json', 'boolean', 'number'),
        defaultValue: 'string'
      },
      description: {
        type: Sequelize.STRING(500),
        allowNull: true
      },
      group: {
        type: Sequelize.ENUM('general', 'theme', 'contact', 'social', 'seo', 'payment'),
        defaultValue: 'general'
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

    await queryInterface.addIndex('settings', ['key'], { unique: true });
    await queryInterface.addIndex('settings', ['group']);
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('settings');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_settings_type";');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_settings_group";');
  }
};
