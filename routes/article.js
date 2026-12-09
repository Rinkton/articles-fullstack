'use strict';

const express = require('express');
const controller = require('../controllers/article');

const router = express.Router();

router.post('/', controller.create);
router.get('/:id', controller.getOne);
router.patch('/:id', controller.update);
router.delete('/:id', controller.remove);

module.exports = router;