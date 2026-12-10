<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" md="8">
        <v-card>
          <v-card-title>
            {{ isEdit ? 'Редактирование статьи' : 'Новая статья' }}
          </v-card-title>

          <v-card-text>
            <v-form ref="form" v-model="valid" @submit.prevent="submit">
              <v-text-field
                v-model="form.title"
                label="Название"
                :rules="[v => !!v || 'Название обязательно']"
                required
              />

              <v-textarea
                v-model="form.text"
                label="Текст статьи"
                :rules="[v => !!v || 'Текст обязателен']"
                rows="10"
                required
              />

              <v-alert
                v-if="error"
                type="error"
                :text="error"
                closable
                @click:close="error = null"
              />

              <v-btn
                type="submit"
                color="primary"
                :loading="loading"
                :disabled="!valid || loading"
              >
                {{ isEdit ? 'Сохранить' : 'Создать' }}
              </v-btn>

              <v-btn variant="text" @click="$router.back()">
                Отмена
              </v-btn>
            </v-form>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  name: 'ArticleForm',

  data() {
    return {
      form: { title: '', text: '' },
      valid: false,
      loading: false,
      error: null,
    }
  },

  computed: {
    isEdit() {
      return Boolean(this.$route.params.id)
    },
  },

  async created() {
    if (!this.isEdit) return

    this.loading = true
    try {
      const article = await this.$store.dispatch('fetchArticle', this.$route.params.id)
      this.form.title = article.title
      this.form.text = article.text
    } catch (err) {
      this.error = err.response?.status === 404
        ? 'Статья не найдена'
        : 'Не удалось загрузить статью'
    } finally {
      this.loading = false
    }
  },

  methods: {
    async submit() {
      this.error = null

      const { valid } = await this.$refs.form.validate()
      if (!valid) return

      this.loading = true
      try {
        if (this.isEdit) {
          await this.$store.dispatch('updateArticle', {
            id: this.$route.params.id,
            ...this.form,
          })
        } else {
          await this.$store.dispatch('createArticle', this.form)
        }

        this.$router.push({ name: 'articles' })
      } catch (err) {
        this.error = err.response?.data?.error || 'Ошибка сохранения'
      } finally {
        this.loading = false
      }
    },
  },
}
</script>