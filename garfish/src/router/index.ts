import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: () => import('../pages/index.vue'),
    },
    {
      path: '/sub/:pathMatch(.*)*',
      name: 'About',
      component: () => import('../pages/about/index.vue'),
    },
    {
      path: '/react-app/:pathMatch(.*)*',
      name: 'ReactApp',
      component: () => import('../pages/react-app/index.vue'),
    },
  ],
})

export default router
