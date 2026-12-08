const { sequelize } = require('./models');

sequelize.authenticate()
  .then(() => console.log('Подрубились'))
  .catch(err => console.error('Ошибка:', err));