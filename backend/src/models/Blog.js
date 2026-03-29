const { DataTypes } = require('sequelize');

const defineBlog = (sequelize) => {
  const Blog = sequelize.define('Blog', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    title: {
      type: DataTypes.STRING(300),
      allowNull: false,
      validate: { notEmpty: true }
    },
    slug: {
      type: DataTypes.STRING(350),
      allowNull: false,
      unique: true
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    excerpt: {
      type: DataTypes.STRING(500),
      allowNull: true
    },
    featuredImage: {
      type: DataTypes.STRING(500),
      allowNull: true
    },
    author: {
      type: DataTypes.STRING(100),
      allowNull: true,
      defaultValue: 'MB Pure Team'
    },
    tags: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      defaultValue: []
    },
    isPublished: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    publishedAt: {
      type: DataTypes.DATE,
      allowNull: true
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
    badgeLabel: {
      type: DataTypes.STRING(60),
      allowNull: true,
      comment: 'Overlay badge label, e.g. "Featured", "Trending"'
    }
  }, {
    tableName: 'blogs',
    timestamps: true
  });

  Blog.associate = (models) => {
    // No associations needed
  };

  return Blog;
};

module.exports = defineBlog;
