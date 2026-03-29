const { DataTypes } = require('sequelize');

const defineMedia = (sequelize) => {
  const Media = sequelize.define('Media', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    filename: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    originalName: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    mimeType: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    size: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    url: {
      type: DataTypes.STRING(500),
      allowNull: false
    },
    type: {
      type: DataTypes.ENUM('image', 'logo', 'banner', 'product', 'blog', 'other'),
      defaultValue: 'image'
    },
    altText: {
      type: DataTypes.STRING(255),
      allowNull: true
    }
  }, {
    tableName: 'media',
    timestamps: true
  });

  Media.associate = (models) => {
    // No associations needed
  };

  return Media;
};

module.exports = defineMedia;
