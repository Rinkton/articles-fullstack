'use strict';

const express = require('express');
const articleController = require('../controllers/article');
const commentController = require('../controllers/comments');

const router = express.Router();

// Маршруты для статей
router.post('/', articleController.create);
router.get('/:id', articleController.getOne);
router.patch('/:id', articleController.update);
router.delete('/:id', articleController.remove);

// Маршруты для комментариев
router.post('/:id/comment/', commentController.create);
router.get('/:id/comment/:commentId/', commentController.getOne);
router.get('/:id/comments/', commentController.list);
router.patch('/:id/comment/:commentId/', commentController.update);
router.delete('/:id/comment/:commentId/', commentController.remove);

module.exports = router;