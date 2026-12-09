'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    const [articles] = await queryInterface.sequelize.query(
      'SELECT id FROM "Articles" ORDER BY id ASC;'
    );

    if (articles.length === 0) {
      throw new Error('Сначала нужно создать статьи, выполните сид demo-articles');
    }

    const [a1, a2, a3] = articles;
    const day = 24 * 60 * 60 * 1000;

    await queryInterface.bulkInsert('Comments', [
      {
        text: 'Комментарий к первой статье',
        articleId: a1.id,
        createdAt: new Date(Date.now() - 3 * day),
        updatedAt: new Date(Date.now() - 3 * day),
      },
      {
        text: 'И ещё один, тоже к первой',
        articleId: a1.id,
        createdAt: new Date(Date.now() - 2 * day),
        updatedAt: new Date(Date.now() - 2 * day),
      },
      {
        text: 'Комментарий ко второй статье',
        articleId: a2.id,
        createdAt: new Date(Date.now() - 1 * day),
        updatedAt: new Date(Date.now() - 1 * day),
      },
      {
        text: 'Третьестатейный комментарий',
        articleId: a3.id,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Comments', null, {});
  },
};