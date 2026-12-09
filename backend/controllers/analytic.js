'use strict';

const { Op } = require('sequelize');
const { Article, Comment } = require('../models');

const parseTimestamp = (value) => {
  if (!value) return null;
  const date = /^\d+$/.test(value) ? new Date(Number(value)) : new Date(value);
  return isNaN(date.getTime()) ? null : date;
};

exports.commentsByPeriod = async (req, res, next) => {
  try {
    const { dateFrom, dateTo } = req.query;

    if (!dateFrom || !dateTo) {
      return res.status(400).json({
        error: 'Validation error',
        details: ['Необходимы параметры dateFrom и dateTo в query'],
      });
    }

    const from = parseTimestamp(dateFrom);
    const to = parseTimestamp(dateTo);

    if (!from) {
      return res.status(400).json({ error: 'Validation error', details: ['Некорректный dateFrom'] });
    }
    if (!to) {
      return res.status(400).json({ error: 'Validation error', details: ['Некорректный dateTo'] });
    }
    if (from > to) {
      return res.status(400).json({
        error: 'Validation error',
        details: ['dateFrom не может быть больше dateTo'],
      });
    }

    const articles = await Article.findAll({
      include: [
        {
          model: Comment,
          as: 'comments',
          where: { createdAt: { [Op.between]: [from, to] } },
          // Т.о. у нас де факто inner join, 
          // а не left join и у нас не будет в выдаче статья без комментариев
          required: true,
        },
      ],
      order: [
        ['id', 'ASC'],
        [{ model: Comment, as: 'comments' }, 'createdAt', 'ASC'],
      ],
    });

    res.json(articles);
  } catch (err) {
    next(err);
  }
};