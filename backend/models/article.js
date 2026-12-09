'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Article extends Model {
    static associate(models) {
      Article.hasMany(models.Comment, {
        foreignKey: 'articleId',
        as: 'comments',
        onDelete: 'CASCADE',
      });
    }
  }

  Article.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      text: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      // ВСё остальное по логике должно быть автоматически добавлено 
      // (дата создания и модификации)
    },
    {
      sequelize,
      modelName: 'Article',
      tableName: 'Articles',
      timestamps: true,
    }
  );

  return Article;
};