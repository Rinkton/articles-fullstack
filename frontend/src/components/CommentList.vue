<template>
  <v-card variant="outlined">
    <v-card-title>Комментарии ({{ comments.length }})</v-card-title>
    <v-divider />

    <v-card-text v-if="comments.length === 0">
      Пока нет комментариев
    </v-card-text>

    <v-list v-else>
      <template v-for="(comment, index) in comments" :key="comment.id">
        <v-list-item>
          <!-- Режим редактирования -->
          <template v-if="editingId === comment.id">
            <v-textarea v-model="editText" rows="1" auto-grow hide-details />
            <div>
              <v-btn density="compact" color="primary" :loading="saving" :disabled="!editText.trim()" @click="saveEdit(comment.id)">
                Сохранить
              </v-btn>
              <v-btn density="compact" variant="text" :disabled="saving" @click="cancelEdit">
                Отмена
              </v-btn>
            </div>
          </template>

          <!-- Режим просмотра -->
          <template v-else>
            <v-list-item-title>{{ comment.text }}</v-list-item-title>
            <v-list-item-subtitle>
              {{ formatDate(comment.createdAt) }}
              <span v-if="comment.updatedAt !== comment.createdAt">
                · ред. {{ formatDate(comment.updatedAt) }}
              </span>
            </v-list-item-subtitle>
            
            <div>
              <v-btn size="small" variant="text" color="primary" @click="startEdit(comment)">
                Изменить
              </v-btn>
              <v-btn size="small" variant="text" color="error" @click="remove(comment.id)">
                Удалить
              </v-btn>
            </div>
          </template>
        </v-list-item>
        <v-divider v-if="index < comments.length - 1" />
      </template>
    </v-list>
  </v-card>
</template>

<script>

export default {
  name: 'CommentList',
  props: { articleId: { type: [Number, String], required: true } },
  data() { return { editingId: null, editText: '', saving: false } },
  computed: { comments() { return this.$store.state.comments } },
  async created() { await this.$store.dispatch('fetchComments', this.articleId) },
  methods: {
    formatDate(iso) { return new Date(iso).toLocaleString('ru-RU') },
    startEdit(c) { this.editingId = c.id; this.editText = c.text },
    cancelEdit() { this.editingId = null; this.editText = '' },
    async saveEdit(id) {
      this.saving = true
      try {
        await this.$store.dispatch('updateComment', { 
          articleId: this.articleId, commentId: id, text: this.editText.trim() })
        this.cancelEdit()
      } catch (e) { alert('Ошибка') } finally { this.saving = false }
    },
    async remove(id) {
      if (!confirm('Удалить?')) return
      try { await this.$store.dispatch('deleteComment', { 
        articleId: this.articleId, commentId: id }) } catch (e) { alert('Ошибка') }
    }
  }
}

</script>