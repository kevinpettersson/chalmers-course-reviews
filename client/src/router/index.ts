import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import Register from "../components/Register.vue"
import Login  from '@/components/Login.vue'

const routes: RouteRecordRaw[] = [
  {path: '/', component: () => import('../views/HomeView.vue')},
  { path: '/register', component: Register }, // 
  {path: '/login', component: Login },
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
  history: createWebHistory(import.meta.env.VITE_BASE_URL),
  routes,
})

export default router
