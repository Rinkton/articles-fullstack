'use strict';

const express = require('express');
const { sequelize } = require('./models');

const app = express();

app.use(express.json());

const articlesRouter = require('./routes/articles');
const articleRouter = require('./routes/article');
const analyticRouter = require('./routes/analytic');

app.use('/articles', articlesRouter);
app.use('/article', articleRouter);
app.use('/analytic', analyticRouter);

sequelize.authenticate()
  .then(() => console.log('Подрубились'))
  .catch(err => console.error('Ошибка:', err));

const PORT = 3000;
app.listen(PORT, () => console.log(`Listening on ${PORT}`));