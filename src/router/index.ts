import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      name: 'navigation',
      path: '/',
      component: () => import('../nav/navigationview.vue')
    },
    {
      name: 'home',
      path: '/home',
      component: () => import('../pages/homepage.vue')
    },
    {
      name: 'schedule',
      path: '/schedule',
      component: () => import('../pages/schedulepage.vue')
    }
  ]
})

export default router
