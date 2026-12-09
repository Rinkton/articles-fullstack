'use strict';

const express = require('express');
const controller = require('../controllers/articles');

const router = express.Router();

// Список всех статей
router.get('/', controller.list);

module.exports = router;