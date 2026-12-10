<template>
  <v-card variant="outlined">
    <v-card-title>Добавить комментарий</v-card-title>
    <v-card-text>
      <v-textarea
        v-model="text"
        label="Текст комментария"
        rows="3"
      />
      <v-alert
        v-if="error"
        type="error"
        :text="error"
        closable
        @click:close="error = null"
      />
      <v-btn
        color="primary"
        :loading="loading"
        :disabled="!text.trim() || loading"
        @click="submit"
      >
        Добавить
      </v-btn>
    </v-card-text>
  </v-card>
</template>

<script>
export default {
  name: 'CommentForm',
  props: { articleId: { type: [Number, String], required: true } },
  data() { return { text: '', loading: false, error: null } },
  methods: {
    async submit() {
      this.error = null
      this.loading = true
      try {
        await this.$store.dispatch('createComment', { articleId: this.articleId, text: this.text.trim() })
        this.text = ''
        await this.$store.dispatch('fetchComments', this.articleId)
      } catch (err) {
        this.error = err.response?.data?.error || 'Не удалось добавить комментарий'
      } finally {
        this.loading = false
      }
    }
  }
}
</script>