<script setup>
import { useRoomSelection } from '@/composables/useRoomSelection'
import { rooms } from '@/data/rooms'
import { useRouter } from 'vue-router'

const router = useRouter()

function continueToSupplies() {
  router.push('/supplies')
}

const { selectedRooms, toggleRoom } = useRoomSelection()
</script>

<template>
  <main
    class="mx-auto flex min-h-dvh w-full flex-col px-6 pt-6 pb-25 md:max-w-6xl lg:justify-center lg:pb-36"
  >
    <div class="lg:flex lg:flex-1 lg:flex-col lg:justify-center">
      <header>
        <h1
          class="mt-3 flex flex-col items-center gap-4 text-center font-['bree-serif-regular'] text-3xl font-medium text-emerald-950"
        >
          Choose Rooms
        </h1>
      </header>
      <div class="mt-6 mb-6 grid grid-cols-2 gap-4 lg:grid-cols-5">
        <button
          v-for="(room, index) in rooms"
          :key="room.id"
          type="button"
          class="flex flex-col items-center gap-2 rounded-xl border p-2"
          :class="[
            rooms.length % 2 === 1 && index === rooms.length - 1
              ? 'col-span-2 mx-auto w-1/2 lg:col-span-1 lg:w-full'
              : 'w-full',
            selectedRooms.includes(room.id)
              ? 'border-amber-600 bg-amber-100'
              : 'border-emerald-950 bg-orange-100',
          ]"
          @click="toggleRoom(room.id)"
        >
          <img
            :src="room.image"
            :alt="room.name + 'illustration'"
            class="h-32 w-full object-contain"
          />
          <span class="font-sans font-medium">{{ room.name }}</span>
        </button>
      </div>
    </div>
    <footer class="mt-auto flex flex-col gap-4 lg:mt-0 lg:items-end">
      <button
        type="button"
        class="rounded-2xl border border-amber-600 bg-amber-500 px-1 py-2 font-sans text-lg font-medium text-emerald-950 transition-transform active:scale-95 lg:w-auto lg:px-12"
        @click="continueToSupplies"
      >
        Continue
      </button>
    </footer>
  </main>
</template>
