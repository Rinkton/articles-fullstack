'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('Articles', [
      {
        title: 'Первая статья',
        text: 'А бэ вэ',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        title: 'Вторая статья',
        text: 'Гэ дэ е',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        title: 'Третья статья',
        text: 'Жэ Зэ и И КРАТКОЕ',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Articles', null, {});
  },
};
