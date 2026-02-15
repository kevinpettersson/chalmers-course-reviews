import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {path: '/', component: () => import('../views/HomeView.vue')},
  { path: '/register', component: () => import('../components/Register.vue') }, // Lazy-loaded from router/Components
  {path: '/login', component: () => import('../components/Login.vue') },
  {
    path: '/course/:courseCode',
    name: 'CourseView',
    component: () => import('../views/CourseView.vue'),
    props: true
  },
/*   {
    path: '/course/:id',              
    name: 'CourseDescription',
    component: () => import('../components/CourseDescription.vue'),
    props: true                      
  } */

]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
