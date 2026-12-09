'use strict';

const { Article } = require('../models');

exports.list = async (req, res, next) => {
  try {
    const articles = await Article.findAll({
      order: [['createdAt', 'DESC']],
    });
    res.json(articles);
  } catch (err) {
    // Пусть express ловит
    next(err);
  }
};