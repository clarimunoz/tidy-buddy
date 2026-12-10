import { createRouter, createWebHistory } from 'vue-router'

import HomePage from '@/views/HomePage.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomePage,
  },
  {
    path: '/chooserooms',
    name: 'chooserooms',
    component: () => import('@/views/ChooseRoomsPage.vue'),
  },
  {
    path: '/supplies',
    name: 'supplies',
    component: () => import('@/views/SuppliesPage.vue'),
  },
  {
    path: '/rooms/:roomId',
    name: 'rooms',
    component: () => import('@/views/RoomsPage.vue'),
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
