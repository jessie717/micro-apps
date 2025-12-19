import { createRouter, createWebHistory } from 'vue-router'

export function createRouterWithBase(base: string) {
  console.log('base :-------->> ', base)
  return createRouter({
    history: createWebHistory(base),
    routes: [
      {
        path: '/',
        name: 'Index',
        component: () => import('../pages/index.vue'),
      },
      {
        path: '/test',
        name: 'Test',
        component: () => import('../pages/test/index.vue'),
      },
      {
        path: '/about',
        name: 'About',
        component: () => import('../pages/about/index.vue'),
      },
    ],
  })
}
