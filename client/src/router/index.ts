import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  { path: '/register', component: () => import('./Components/register.vue') }, // Lazy-loaded from router/Components
  { path: '/', component: () => import('./Components/courseList.vue') },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
