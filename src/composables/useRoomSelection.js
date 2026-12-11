import { selectedRoomIds, saveProgress } from './useCleaningProgress'

function toggleRoom(roomId) {
  if (selectedRoomIds.value.includes(roomId)) {
    selectedRoomIds.value = selectedRoomIds.value.filter((id) => id !== roomId)
  } else {
    selectedRoomIds.value = [...selectedRoomIds.value, roomId]
  }

  saveProgress().catch((error) => {
    console.error('Could not save selected rooms:', error)
  })
}

function reset() {
  selectedRoomIds.value = []
}

export function useRoomSelection() {
  return {
    selectedRooms: selectedRoomIds,
    toggleRoom,
    reset,
  }
}
