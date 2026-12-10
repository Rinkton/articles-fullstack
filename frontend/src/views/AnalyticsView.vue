<template>
  <v-container>
    <h1>Комментарии за период</h1>

    <v-card variant="outlined">
      <v-card-text>
        <v-row>
          <v-col cols="12" sm="5">
            <v-text-field
              v-model="dateFrom"
              label="Дата с"
              type="datetime-local"
              hide-details
            />
          </v-col>
          <v-col cols="12" sm="5">
            <v-text-field
              v-model="dateTo"
              label="Дата по"
              type="datetime-local"
              hide-details
            />
          </v-col>
          <v-col cols="12" sm="2">
            <v-btn
              color="primary"
              block
              :loading="loading"
              :disabled="!dateFrom || !dateTo"
              @click="load"
            >
              Показать
            </v-btn>
          </v-col>
        </v-row>

        <v-alert v-if="error" type="error" :text="error" />
      </v-card-text>
    </v-card>

    <!-- Список, группируемый по статьям -->
    <div v-if="analytics.length">
      <v-card
        v-for="article in analytics"
        :key="article.id"
        variant="outlined"
      >
        <v-card-title>{{ article.title }}</v-card-title>
        <v-divider />
        
        <v-list>
          <v-list-item v-for="comment in article.comments" :key="comment.id">
            <v-list-item-title>{{ comment.text }}</v-list-item-title>
            <v-list-item-subtitle>
              {{ formatDate(comment.createdAt) }}
            </v-list-item-subtitle>
          </v-list-item>
        </v-list>
      </v-card>
    </div>

    <v-alert
      v-else-if="searched"
      type="info"
      text="За указанный период комментариев не найдено"
    />
  </v-container>
</template>

<script>
export default {
  name: 'AnalyticsView',
  data() {
    return {
      dateFrom: '',
      dateTo: '',
      loading: false,
      error: null,
    }
  },
  computed: {
    analytics() {
      return this.$store.state.analytics
    },
  },
  methods: {
    async load() {
      this.error = null
      this.loading = true
      this.searched = false
      
      try {
        await this.$store.dispatch('fetchAnalytics', {
          dateFrom: this.dateFrom,
          dateTo: this.dateTo,
        })
        this.searched = true
      } catch (err) {
        this.error = err.response?.data?.details?.[0] || 'Не удалось загрузить данные'
      } finally {
        this.loading = false
      }
    },
    formatDate(iso) {
      return new Date(iso).toLocaleString('ru-RU')
    },
  },
}
</script>