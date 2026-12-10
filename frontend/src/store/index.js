import { createStore } from 'vuex'
import axios from 'axios'

const api = axios.create({ baseURL: '/api' })

export default createStore({
  state: {
    articles: [],
    currentArticle: null,
    comments: [],
    analytics: [],
  },

  getters: {
    getArticleById: (state) => (id) => state.articles.find(a => a.id === Number(id)),
  },

  mutations: {
    // Статьи
    SET_ARTICLES(state, articles) {
      state.articles = articles
    },
    SET_CURRENT_ARTICLE(state, article) {
      state.currentArticle = article
    },

    // Комментарии
    SET_COMMENTS(state, comments) {
      state.comments = comments
    },
    UPDATE_COMMENT_IN_LIST(state, updatedComment) {
      const idx = state.comments.findIndex(c => c.id === updatedComment.id)
      if (idx !== -1) state.comments.splice(idx, 1, updatedComment)
    },
    REMOVE_COMMENT_FROM_LIST(state, commentId) {
      state.comments = state.comments.filter(c => c.id !== commentId)
    },

    // Аналитикс
    SET_ANALYTICS(state, data) {
      state.analytics = data
    },
  },

  actions: {
    // Статьи
    async fetchArticles({ commit }) {
      const { data } = await api.get('/articles/')
      commit('SET_ARTICLES', data)
    },

    async fetchArticle({ commit }, id) {
      const { data } = await api.get(`/article/${id}/`)
      commit('SET_CURRENT_ARTICLE', data)
      return data
    },

    async createArticle(_, payload) {
      const { data } = await api.post('/article/', payload)
      return data
    },

    async updateArticle(_, { id, ...payload }) {
      const { data } = await api.patch(`/article/${id}/`, payload)
      return data
    },

    async deleteArticle(_, id) {
      await api.delete(`/article/${id}/`)
    },

    // Комментарии
    async fetchComments({ commit }, articleId) {
      const { data } = await api.get(`/article/${articleId}/comments/`)
      commit('SET_COMMENTS', data)
    },

    async createComment(_, { articleId, text }) {
      const { data } = await api.post(`/article/${articleId}/comment/`, { text })
      return data
    },

    async updateComment({ commit }, { articleId, commentId, text }) {
      const { data } = await api.patch(
        `/article/${articleId}/comment/${commentId}/`,
        { text }
      )
      commit('UPDATE_COMMENT_IN_LIST', data)
      return data
    },

    async deleteComment({ commit }, { articleId, commentId }) {
      await api.delete(`/article/${articleId}/comment/${commentId}/`)
      commit('REMOVE_COMMENT_FROM_LIST', commentId)
    },

    //Аналитикс
    async fetchAnalytics({ commit }, { dateFrom, dateTo }) {
      const { data } = await api.get('/analytic/comments/', {
        params: { dateFrom, dateTo }
      })
      commit('SET_ANALYTICS', data)
    },
  },
})