import { completedTaskIds, saveProgress } from './useCleaningProgress'
import { rooms } from '@/data/rooms'

function reset() {
  completedTaskIds.value = []
}

function resetTasks(taskIds) {
  const idsToReset = new Set(taskIds)
  completedTaskIds.value = completedTaskIds.value.filter((id) => !idsToReset.has(id))

  saveProgress().catch((error) => {
    console.error('Could not save task progress:', error)
  })
}

function isTaskComplete(taskId) {
  return completedTaskIds.value.includes(taskId)
}

function isRoomFinished(roomOrId) {
  const room = typeof roomOrId === 'string' ? rooms.find((item) => item.id === roomOrId) : roomOrId

  const tasks = room?.tasks ?? []
  return tasks.length > 0 && tasks.every((task) => isTaskComplete(task.id))
}

function toggleTask(taskId) {
  if (isTaskComplete(taskId)) {
    completedTaskIds.value = completedTaskIds.value.filter((id) => id !== taskId)
  } else {
    completedTaskIds.value = [...completedTaskIds.value, taskId]
  }

  saveProgress().catch((error) => {
    console.error('Could not save task progress:', error)
  })
}

export function useRoomProgress() {
  return {
    completedTasksId: completedTaskIds,
    isTaskComplete,
    toggleTask,
    reset,
    resetTasks,
    isRoomFinished,
  }
}
