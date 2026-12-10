<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { rooms } from '@/data/rooms.js'
import { useRoomSelection } from '@/composables/useRoomSelection'
import { useRoomProgress } from '@/composables/useRoomProgress'

const { isTaskComplete, isRoomFinished } = useRoomProgress()

const { selectedRooms } = useRoomSelection()
const router = useRouter()

const selectedRoomDetails = computed(() =>
  rooms.filter((room) => selectedRooms.value.includes(room.id)),
)

const totalTime = computed(() =>
  selectedRoomDetails.value.reduce((total, room) => total + (room.estimatedMinutes ?? 0), 0),
)

const timeRemaining = computed(() =>
  selectedRoomDetails.value.reduce(
    (total, room) =>
      total +
      (room.tasks ?? []).reduce(
        (roomRemaining, task) =>
          roomRemaining + (isTaskComplete(task.id) ? 0 : (task.estimatedMinutes ?? 0)),
        0,
      ),
    0,
  ),
)

function continueToRooms(roomId) {
  router.push({ name: 'rooms', params: { roomId } })
}

function formatTime(totalMinutes) {
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60

  if (hours && minutes) return `${hours} hr ${minutes} min`
  if (hours) return `${hours} hr`
  return `${minutes} min`
}
</script>

<template>
  <main class="mx-auto flex min-h-dvh w-full flex-col px-6 pt-6 pb-25 md:max-w-6xl">
    <header>
      <h1
        class="mt-3 flex flex-col items-center gap-4 text-center font-['bree-serif-regular'] text-3xl font-medium text-emerald-950"
      >
        Supplies & Time
      </h1>
    </header>
    <section class="mt-8 grid grid-cols-2 rounded-xl border-2 border-emerald-950 p-4">
      <div class="px-2">
        <h2 class="font-sans font-medium text-emerald-950">Total planned</h2>
        <p class="mt-2 font-['bree-serif-regular'] text-2xl text-emerald-950">
          {{ formatTime(totalTime) }}
        </p>
      </div>

      <div class="border-l border-emerald-950 pl-3">
        <h2 class="font-sans font-medium text-emerald-950">Time remaining</h2>
        <p class="mt-2 font-['bree-serif-regular'] text-2xl text-emerald-950">
          {{ formatTime(timeRemaining) }}
        </p>
      </div>
    </section>

    <section class="mt-6 flex flex-col gap-6 md:grid md:grid-cols-2 md:items-stretch">
      <section
        v-for="room in selectedRoomDetails"
        :key="room.id"
        class="flex h-full gap-3 rounded-xl border-2 border-emerald-950 p-3"
        :class="{ 'opacity-50 grayscale': isRoomFinished(room.id) }"
      >
        <img
          :src="room.image"
          :alt="`${room.name} illustration`"
          class="w-1/3 object-contain"
        />

        <div class="flex min-w-0 flex-1 flex-col border-l border-emerald-950 pl-3">
          <h2 class="text-xl font-bold text-emerald-950">{{ room.name }}</h2>
          <p class="mt-1 font-sans text-emerald-950">
            Estimated time: {{ room.estimatedMinutes ?? '-' }} min
          </p>

          <ul class="list-disc pl-5 font-sans">
            <li
              v-for="supplies in room.supplies || []"
              :key="supplies"
            >
              {{ supplies }}
            </li>
          </ul>
          <button
            type="button"
            class="mt-3 mt-auto rounded-full bg-orange-400 px-8 py-2 text-emerald-950"
            :disabled="isRoomFinished(room.id)"
            @click="continueToRooms(room.id)"
          >
            {{ isRoomFinished(room.id) ? 'Finished' : 'Start' }}
          </button>
        </div>
      </section>
    </section>

    <footer class="mt-auto pt-6">
      <button
        type="button"
        class="w-full rounded-xl border-2 border-emerald-950 py-3 text-emerald-950"
        @click="router.push('/chooserooms')"
      >
        Back
      </button>
    </footer>
  </main>
</template>
