<script setup>
import { useRoute } from 'vue-router'
import AppHeader from './components/AppHeader.vue'

const route = useRoute()
</script>

<template>
  <div class="relative min-h-dvh bg-orange-100 font-serif">
    <AppHeader v-if="route.name !== 'home'" />
    <RouterView />
  </div>
</template>
