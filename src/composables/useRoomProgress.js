import { ref } from 'vue'

const completedTasksId = ref([])
const finishedRoomIds = ref([])

function reset() {
  completedTasksId.value = []
  finishedRoomIds.value = []
}

function resetTasks(taskIds) {
  const idsToReset = new Set(taskIds)
  completedTasksId.value = completedTasksId.value.filter((id) => !idsToReset.has(id))
}

function isTaskComplete(taskId) {
  return completedTasksId.value.includes(taskId)
}

function toggleTask(taskId) {
  if (isTaskComplete(taskId)) {
    completedTasksId.value = completedTasksId.value.filter((id) => id !== taskId)
  } else {
    completedTasksId.value = [...completedTasksId.value, taskId]
  }
}

function isRoomFinished(roomId) {
  return finishedRoomIds.value.includes(roomId)
}

function finishRoom(roomId, taskId) {
  finishedRoomIds.value = [...new Set([...finishedRoomIds.value, roomId])]
  completedTasksId.value = [...new Set([...completedTasksId.value, taskId])]
}

export function useRoomProgress() {
  return {
    completedTasksId,
    finishedRoomIds,
    isTaskComplete,
    toggleTask,
    reset,
    resetTasks,
    isRoomFinished,
    finishRoom,
  }
}
