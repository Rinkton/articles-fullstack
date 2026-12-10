<template>
  <v-container>
    <v-card max-width="800" class="mx-auto">
      <v-card-title>{{ isEdit ? 'Редактировать' : 'Новая статья' }}</v-card-title>
      <v-card-text>
        <v-form ref="form" v-model="valid" @submit.prevent="submit">
          <v-text-field v-model="form.title" label="Название"
            :rules="[v => !!v || 'Обязательно']" />
          <v-textarea v-model="form.text" label="Текст" rows="8"
            :rules="[v => !!v || 'Обязательно']" />
          <v-alert v-if="error" type="error" :text="error"/>
          <v-btn type="submit" color="primary" :loading="loading" :disabled="!valid">
            {{ isEdit ? 'Сохранить' : 'Создать' }}
          </v-btn>
        </v-form>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script>
import { articlesStore } from '@/stores/articles'

export default {
  data: () => ({ form: { title: '', text: '' }, valid: false, loading: false, error: null }),
  computed: {
    isEdit() { return Boolean(this.$route.params.id) },
  },
  async created() {
    if (!this.isEdit) return
    try {
      const a = await articlesStore.fetchArticle(this.$route.params.id)
      this.form = { title: a.title, text: a.text }
    } catch { this.error = 'Не удалось загрузить' }
  },
  methods: {
    async submit() {
      if (!(await this.$refs.form.validate()).valid) return
      this.loading = true
      this.error = null
      try {
        if (this.isEdit) await articlesStore.updateArticle(this.$route.params.id, this.form)
        else await articlesStore.createArticle(this.form)
      } catch (e) {
        this.error = e.response?.data?.error || e.message || 'Ошибка сохранения'
        this.loading = false
        return
      }
      this.loading = false
      this.$router.push({ name: 'articles/new' })
    }
  },
}
</script>