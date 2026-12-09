'use strict';

const express = require('express');
const controller = require('../controllers/analytic');

const router = express.Router();

router.get('/comments/', controller.commentsByPeriod);

module.exports = router;