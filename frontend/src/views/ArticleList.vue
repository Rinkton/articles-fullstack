<template>
  <v-container>
    <div>
      <h1>Статьи</h1>
      <v-btn color="primary" :to="{ name: 'article-create' }">
        Создать статью
      </v-btn>
    </div>

    <v-data-table
      :headers="headers"
      :items="articles"
      item-value="id"
      no-data-text="Статей пока нет"
    >
      <!-- Форматирование даты в колонке createdAt -->
      <template v-slot:item.createdAt="{ item }">
        {{ formatDate(item.createdAt) }}
      </template>

      <!-- Кнопки действий -->
      <template v-slot:item.actions="{ item }">
        <v-btn
          size="small"
          variant="text"
          color="primary"
          :to="{ name: 'article-view', params: { id: item.id } }"
        >
          Просмотр
        </v-btn>
        <v-btn
          size="small"
          variant="text"
          color="info"
          :to="{ name: 'article-edit', params: { id: item.id } }"
        >
          Изменить
        </v-btn>
        <v-btn
          size="small"
          variant="text"
          color="error"
          @click="remove(item.id)"
        >
          Удалить
        </v-btn>
      </template>
    </v-data-table>
    <v-btn color="secondary" :to="{ name: 'analytics' }">
      Аналитикс
    </v-btn>
  </v-container>
</template>

<script>
export default {
  name: 'ArticleList',
  data() {
    return {
      // Прост описание колонок для v-data-table
      headers: [
        { title: 'ID', key: 'id' },
        { title: 'Название', key: 'title' },
        { title: 'Дата создания', key: 'createdAt' },
        // Отключим sortable иначе будет странно, что таблицу эту можно сортировать
        { title: 'Действия', key: 'actions', sortable: false },
      ],
    }
  },
  computed: {
    articles() {
      return this.$store.state.articles
    },
  },
  async created() {
    await this.$store.dispatch('fetchArticles')
  },
  methods: {
    formatDate(iso) {
      return new Date(iso).toLocaleString('ru-RU')
    },
    async remove(id) {
      if (!confirm('Удалить статью со всеми комментариями?')) return
      
      try {
        await this.$store.dispatch('deleteArticle', id)
        // После удаления сразу перезапрашиваем список, чтоб таблица обновилась
        await this.$store.dispatch('fetchArticles')
      } catch (err) {
        alert('Не удалось удалить статью')
      }
    },
  },
}
</script>