const { DataTypes } = require('sequelize');

const defineSetting = (sequelize) => {
  const Setting = sequelize.define('Setting', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    key: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true
    },
    value: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    type: {
      type: DataTypes.ENUM('string', 'json', 'boolean', 'number'),
      defaultValue: 'string'
    },
    description: {
      type: DataTypes.STRING(500),
      allowNull: true
    },
    group: {
      type: DataTypes.ENUM('general', 'theme', 'contact', 'social', 'seo', 'payment'),
      defaultValue: 'general'
    }
  }, {
    tableName: 'settings',
    timestamps: true
  });

  Setting.associate = (models) => {
    // No associations needed
  };

  return Setting;
};

module.exports = defineSetting;
