import { ref } from 'vue'
import { apiRequest } from '@/lib/api'

export const selectedRoomIds = ref([])
export const completedTaskIds = ref([])

const progressLoaded = ref(false)
let saveQueue = Promise.resolve()

function getAccessToken() {
  return localStorage.getItem('tidyBuddyAccessToken')
}

export async function loadProgress() {
  const token = getAccessToken()

  if (!token) {
    selectedRoomIds.value = []
    completedTaskIds.value = []
    progressLoaded.value = false
    return
  }

  await saveQueue.catch(() => {})
  const data = await apiRequest('/progress', { token })

  selectedRoomIds.value = Array.isArray(data?.selectedRoomIds) ? data.selectedRoomIds : []
  completedTaskIds.value = Array.isArray(data?.completedTaskIds) ? data.completedTaskIds : []
  progressLoaded.value = true
}

export function clearProgress() {
  selectedRoomIds.value = []
  completedTaskIds.value = []
  progressLoaded.value = false
}

export function saveProgress() {
  const token = getAccessToken()

  if (!token || !progressLoaded.value) {
    return Promise.resolve()
  }

  const body = {
    selectedRoomIds: [...selectedRoomIds.value],
    completedTaskIds: [...completedTaskIds.value],
  }

  saveQueue = saveQueue
    .catch(() => {})
    .then(() => apiRequest('/progress', { method: 'PUT', body, token }))

  return saveQueue
}
