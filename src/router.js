import { createRouter, createWebHistory } from 'vue-router'
import { loadProgress, clearProgress } from '@/composables/useCleaningProgress'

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

router.beforeEach(async (to) => {
  if (to.name === 'home') return true

  const token = localStorage.getItem('tidyBuddyAccessToken')

  if (!token) {
    clearProgress()
    return { name: 'home' }
  }

  try {
    await loadProgress()
    return true
  } catch (error) {
    console.error('Could not load saved progress:', error)
    return { name: 'home' }
  }
})

export default router
