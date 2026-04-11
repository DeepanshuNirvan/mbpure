'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const tableDescription = await queryInterface.describeTable('products');

    if (!tableDescription.customBadge) {
      await queryInterface.addColumn('products', 'customBadge', {
        type: Sequelize.STRING(60),
        allowNull: true,
        after: 'viewCount'
      });
    }

    if (!tableDescription.badgeColor) {
      await queryInterface.addColumn('products', 'badgeColor', {
        type: Sequelize.STRING(20),
        allowNull: true,
        defaultValue: 'gold',
        after: 'customBadge'
      });
    }
  },

  down: async (queryInterface) => {
    await queryInterface.removeColumn('products', 'customBadge').catch(() => {});
    await queryInterface.removeColumn('products', 'badgeColor').catch(() => {});
  }
};
