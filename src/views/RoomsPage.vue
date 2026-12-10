<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { rooms } from '@/data/rooms.js'
import { useRoomProgress } from '@/composables/useRoomProgress'

const route = useRoute()
const router = useRouter()
const { isTaskComplete, toggleTask, resetTasks, finishRoom } = useRoomProgress()

const room = computed(() => rooms.find((item) => item.id === route.params.roomId))

const sortedTasks = computed(() => {
  const tasks = room.value?.tasks ?? []

  return [...tasks].sort((a, b) => Number(isTaskComplete(a.id)) - Number(isTaskComplete(b.id)))
})

const completedTaskCount = computed(
  () => (room.value?.tasks ?? []).filter((task) => isTaskComplete(task.id)).length,
)

const remainingMinutes = computed(() =>
  (room.value?.tasks ?? []).reduce(
    (total, task) => total + (isTaskComplete(task.id) ? 0 : (task.estimatedMinutes ?? 0)),
    0,
  ),
)

function formatTime(totalMinutes) {
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60

  if (hours && minutes) return `${hours} hr ${minutes} min`
  if (hours) return `${hours} hr`
  return `${minutes} min`
}

function finishCurrentRoom() {
  finishRoom(
    room.value.id,
    room.value.tasks.map((task) => task.id),
  )
  router.push('/supplies')
}
</script>

<template>
  <main
    v-if="room"
    class="mx-auto flex min-h-dvh w-full flex-col gap-5 px-6 pt-6 pb-36 text-emerald-950 md:max-w-6xl"
  >
    <header class="text-center">
      <h1
        class="mt-3 flex flex-col items-center gap-4 text-center font-['bree-serif-regular'] text-3xl font-medium text-emerald-950"
      >
        {{ room.name }}
      </h1>
      <p class="mt-1 font-sans">Estimated time: {{ formatTime(room.estimatedMinutes ?? 0) }}</p>
      <p class="font-sans">Time Remaining: {{ formatTime(remainingMinutes) }}</p>
    </header>
    <section class="grid gap-5 lg:h-[55vh] lg:grid-cols-[minmax(16rem,0.75fr)_minmax(0,1.25fr)]">
      <details
        open
        class="rounded-xl border-2 border-emerald-950 p-4 font-sans lg:h-full lg:overflow-hidden"
      >
        <summary class="cursor-pointer font-semibold">Supplies</summary>
        <ul
          class="mt-3 list-disc space-y-1 pl-5 font-sans lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:pr-2"
        >
          <li
            v-for="supply in room.supplies || []"
            :key="supply"
          >
            {{ supply }}
          </li>
        </ul>
      </details>
      <details
        open
        class="rounded-xl border-2 border-emerald-950 p-4 lg:flex lg:h-full lg:min-h-0 lg:flex-col lg:overflow-hidden"
      >
        <summary class="cursor-pointer font-sans font-semibold">
          Cleaning tasks ({{ completedTaskCount }}/{{ room.tasks.length }} complete)
        </summary>
        <button
          type="button"
          class="mt-3 text-sm underline disabled:opacity-50"
          :disabled="completedTaskCount === 0"
          @click="resetTasks(room.tasks.map((task) => task.id))"
        >
          Uncheck all tasks
        </button>
        <ol class="mt-3 space-y-4 font-sans lg:max-h-[42vh] lg:overflow-y-auto lg:pr-2">
          <li
            v-for="task in sortedTasks"
            :key="task.id"
            class="border-b border-emerald-950/20 pb-3"
          >
            <div class="flex items-start gap-3">
              <input
                :id="task.id"
                type="checkbox"
                :checked="isTaskComplete(task.id)"
                class="mt-1 size-5 accent-orange-500"
                @change="toggleTask(task.id)"
              />
              <div>
                <label
                  :for="task.id"
                  class="font-semibold"
                  :class="{
                    'text-emerald-950/60 line-through': isTaskComplete(task.id),
                  }"
                >
                  {{ task.title }}
                </label>

                <p
                  class="mt-1"
                  :class="{ 'text-emerald-950/60 line-through': isTaskComplete(task.id) }"
                >
                  {{ task.instructions }}
                </p>

                <p class="mt-1 text-sm">About {{ task.estimatedMinutes }} min</p>
              </div>
            </div>
          </li>
        </ol>
      </details>
    </section>
    <footer class="mt-auto grid grid-cols-2 gap-3 pt-2">
      <button
        type="button"
        class="rounded-xl border-2 border-emerald-950 py-3 text-emerald-950"
        @click="router.push('/supplies')"
      >
        Back
      </button>

      <button
        type="button"
        :disabled="completedTaskCount !== room.tasks.length"
        class="rounded-xl border border-amber-600 bg-amber-500 py-3 font-sans font-medium text-emerald-950 disabled:cursor-not-allowed disabled:opacity-50"
        @click="finishCurrentRoom"
      >
        Finished
      </button>
    </footer>
  </main>
</template>
