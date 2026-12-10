import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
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
  ],
})

export default router
