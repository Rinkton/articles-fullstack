import { reactive } from 'vue'
import axios from 'axios'

const api = axios.create({ baseURL: '/api' })

export const articlesStore = reactive({
  articles: [],
  currentArticle: null,

  async fetchArticles() {
    this.articles = (await api.get('/articles/')).data
  },
  async fetchArticle(id) {
    this.currentArticle = (await api.get(`/article/${id}/`)).data
    return this.currentArticle
  },
  async createArticle(payload) {
    return (await api.post('/article/', payload)).data
  },
  async updateArticle(id, payload) {
    return (await api.patch(`/article/${id}/`, payload)).data
  },
  async deleteArticle(id) {
    await api.delete(`/article/${id}/`)
  },
})