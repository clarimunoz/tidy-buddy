import { ref } from 'vue'

const selectedRooms = ref([])

function toggleRoom(roomId) {
  if (selectedRooms.value.includes(roomId)) {
    selectedRooms.value = selectedRooms.value.filter((id) => id !== roomId)
  } else {
    selectedRooms.value.push(roomId)
  }
}

function reset() {
  selectedRooms.value = []
}

export function useRoomSelection() {
  return { selectedRooms, toggleRoom, reset }
}
