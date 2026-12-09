'use strict';

const { Article, Comment } = require('../models');

// Вспомогательная функция чисто для проверки существования статьи
const findArticle = async (id) => {
  return await Article.findByPk(id);
};

exports.create = async (req, res, next) => {
  try {
    const article = await findArticle(req.params.id);
    if (!article) {
      return res.status(404).json({ error: 'Article not found' });
    }

    const { text } = req.body;
    if (!text) {
      return res.status(400).json({ 
        error: 'Validation error', 
        details: ['Необходим text в теле запроса'] 
      });
    }

    const comment = await Comment.create({
      text,
      // Такая статья точно существует, мы уже проверили её существование выше
      articleId: req.params.id
    });
    
    res.status(201).json(comment);
  } catch (err) {
    next(err);
  }
};

exports.getOne = async (req, res, next) => {
  try {
    const article = await findArticle(req.params.id);
    if (!article) {
      return res.status(404).json({ error: 'Article not found' });
    }

    // Ищем комментарий строго по его ID и по ID статьи
    const comment = await Comment.findOne({
      where: { 
        id: req.params.commentId, 
        articleId: req.params.id 
      }
    });

    if (!comment) {
      return res.status(404).json({ error: 'Comment not found' });
    }

    res.json(comment);
  } catch (err) {
    next(err);
  }
};

exports.list = async (req, res, next) => {
  try {
    const article = await findArticle(req.params.id);
    if (!article) {
      return res.status(404).json({ error: 'Article not found' });
    }

    const comments = await Comment.findAll({
      where: { articleId: req.params.id }
    });
    
    res.json(comments);
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const article = await findArticle(req.params.id);
    if (!article) {
      return res.status(404).json({ error: 'Article not found' });
    }

    const comment = await Comment.findOne({
      where: { 
        id: req.params.commentId, 
        articleId: req.params.id 
      }
    });

    if (!comment) {
      return res.status(404).json({ error: 'Comment not found' });
    }

    const { text } = req.body;
    if (!text) {
      return res.status(400).json({ 
        error: 'Validation error', 
        details: ['Необходим text в теле запроса'] 
      });
    }

    await comment.update({ text });
    res.json(comment);
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const article = await findArticle(req.params.id);
    if (!article) {
      return res.status(404).json({ error: 'Article not found' });
    }

    const comment = await Comment.findOne({
      where: { 
        id: req.params.commentId, 
        articleId: req.params.id 
      }
    });

    if (!comment) {
      return res.status(404).json({ error: 'Comment not found' });
    }

    await comment.destroy();
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};