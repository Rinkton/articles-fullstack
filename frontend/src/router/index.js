import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // Из корня редиректим в articles, это у нас главная страница будет
    { path: '/', redirect: { name: 'articles' } },
  {
    path: '/articles',
    name: 'articles',
    component: () => import('@/views/ArticleList.vue'),
  },
  {
    path: '/articles/new',
    name: 'article-create',
    component: () => import('@/views/ArticleForm.vue'),
  },
  {
    path: '/articles/:id/edit',
    name: 'article-edit',
    component: () => import('@/views/ArticleForm.vue'),
  },
  {
    path: '/articles/:id',
    name: 'article-view',
    component: () => import('@/views/ArticleView.vue'),
  },
  {
    path: '/analytics',
    name: 'analytics',
    component: () => import('@/views/AnalyticsView.vue'),
  },
  ],
})

export default router
