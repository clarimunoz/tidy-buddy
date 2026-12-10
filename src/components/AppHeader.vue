<script setup>
import { useRouter } from 'vue-router'
import { useRoomProgress } from '@/composables/useRoomProgress'
import { useRoomSelection } from '@/composables/useRoomSelection'

const router = useRouter()
const { reset: resetProgress } = useRoomProgress()
const { reset: resetSelection } = useRoomSelection()

function logout() {
  resetSelection()
  resetProgress()
  router.replace('/')
}
</script>

<template>
  <header class="absolute top-4 right-4 z-50">
    <button
      type="button"
      aria-label="Log out"
      title="Log out"
      class="p-2 text-emerald-950"
      @click="logout"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="2em"
        height="2em"
        viewBox="0 0 24 24"
      >
        <path
          d="M0 0h24v24H0z"
          fill="none"
        />
        <path
          fill="currentColor"
          d="M12 18.25a.75.75 0 0 0 0 1.5h6A1.75 1.75 0 0 0 19.75 18V6A1.75 1.75 0 0 0 18 4.25h-6a.75.75 0 0 0 0 1.5h6a.25.25 0 0 1 .25.25v12a.25.25 0 0 1-.25.25z"
        />
        <path
          fill="currentColor"
          fill-rule="evenodd"
          d="M14.503 14.365c.69 0 1.25-.56 1.25-1.25v-2.24c0-.69-.56-1.25-1.25-1.25H9.89l-.02-.22l-.054-.556a1.227 1.227 0 0 0-1.751-.988a15 15 0 0 0-4.368 3.164l-.099.103a1.253 1.253 0 0 0 0 1.734l.1.103a15 15 0 0 0 4.367 3.164a1.227 1.227 0 0 0 1.751-.988l.054-.556l.02-.22zm-5.308-1.5a.75.75 0 0 0-.748.704q-.028.435-.07.871l-.016.162a13.6 13.6 0 0 1-3.516-2.607a13.6 13.6 0 0 1 3.516-2.607l.016.162q.042.435.07.871a.75.75 0 0 0 .748.704h5.058v1.74z"
          clip-rule="evenodd"
        />
      </svg>
    </button>
  </header>
</template>
