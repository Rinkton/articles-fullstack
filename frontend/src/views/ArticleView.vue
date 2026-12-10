<template>
  <v-container>
    <v-progress-linear v-if="loading" indeterminate />

    <template v-else-if="article">
      <v-card>
        <v-card-title>
          {{ article.title }}
          <v-btn
            variant="text"
            color="primary"
            :to="{ name: 'article-edit', params: { id: article.id } }"
          >
            Редактировать
          </v-btn>
          <v-btn
            variant="text"
            color="error"
            @click="removeArticle"
          >
            Удалить
          </v-btn>
        </v-card-title>
        
        <v-card-text style="white-space: pre-wrap">{{ article.text }}</v-card-text>
        
        <v-card-subtitle>
          Создано: {{ formatDate(article.createdAt) }}
          <span v-if="article.updatedAt !== article.createdAt">
            · Изменено: {{ formatDate(article.updatedAt) }}
          </span>
        </v-card-subtitle>
      </v-card>

      <comment-list :article-id="article.id" />
      <comment-form :article-id="article.id" />
    </template>

    <v-alert v-else type="error" :text="error || 'Статья не найдена'" />
  </v-container>
</template>

<script>
import CommentList from '@/components/CommentList.vue'
import CommentForm from '@/components/CommentForm.vue'

export default {
  name: 'ArticleView',
  components: { CommentList, CommentForm },
  data() { return { loading: true, error: null } },
  computed: { article() { return this.$store.state.currentArticle } },
  async created() {
    try {
      await this.$store.dispatch('fetchArticle', this.$route.params.id)
    } catch (err) {
      this.error = err.response?.status === 404 ? 'Статья не найдена' : 'Ошибка загрузки'
    } finally {
      this.loading = false
    }
  },
  methods: {
    formatDate(iso) { return new Date(iso).toLocaleString('ru-RU') },
    async removeArticle() {
      if (!confirm('Удалить статью?')) return
      try {
        await this.$store.dispatch('deleteArticle', this.article.id)
        this.$router.push({ name: 'articles' })
      } catch (err) { alert('Не удалось удалить') }
    }
  }
}
</script>