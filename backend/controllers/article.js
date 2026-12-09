'use strict';

const { Article } = require('../models');

exports.getOne = async (req, res, next) => {
  try {
    const article = await Article.findByPk(req.params.id);
    if (!article) {
      return res.status(404).json({ error: 'Article not found' });
    }
    res.json(article);
  } catch (err) {
    next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    const { title, text } = req.body;

    if (!title || !text) {
      return res.status(400).json({
        error: 'Validation error',
        details: ['Необходимы title и text в теле запроса'],
      });
    }

    const article = await Article.create({ title, text });
    res.status(201).json(article);
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const article = await Article.findByPk(req.params.id);
    if (!article) {
      return res.status(404).json({ error: 'Article not found' });
    }

    const { title, text } = req.body;

    const patch = {};
    if (title !== undefined) patch.title = title;
    if (text !== undefined) patch.text = text;

    if (Object.keys(patch).length === 0) {
      return res.status(400).json({
        error: 'Validation error',
        details: ['Должно быть передано хотя бы одно из двух в теле запроса (title и/или text)'],
      });
    }

    await article.update(patch);
    res.json(article);
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const article = await Article.findByPk(req.params.id);
    if (!article) {
      return res.status(404).json({ error: 'Article not found' });
    }
    await article.destroy();
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};