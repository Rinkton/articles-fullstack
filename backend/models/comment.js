'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Comment extends Model {
    static associate(models) {
    // На всякий случай, чтобы всё точно нормально заинициализировалось..
      Comment.belongsTo(models.Article, { 
        foreignKey: 'articleId',
        as: 'article',
        onDelete: 'CASCADE',
      });
    }
  }

  Comment.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      text: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      articleId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Articles',
          key: 'id',
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      },
    },
    {
      sequelize,
      modelName: 'Comment',
      tableName: 'Comments',
      timestamps: true,
      indexes: [
        { fields: ['articleId'] },
        { fields: ['createdAt'] },
        /*
        Они полезны, когда мы хотим быстро получить все комментарии к статье (по articleId) 
        или отсортировать их по дате создания - типа у нас будет такой запрос:
        GET /analytic/comments/?dateFrom=#timestamp#&dateTo=#timestamp#
        */
      ],
    }
  );

  return Comment;
};