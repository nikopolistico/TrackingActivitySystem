<template>
  <div class="py-8">
    <!-- Header -->
    <div class="max-w-xs mx-auto px-4 mb-10 pb-2 flex flex-col items-center">
      <h1 class="text-4xl font-bold text-center text-gray-800 mb-3">TEAMS</h1>
      <div class="w-24 h-1 bg-linear-to-r from-purple-600 to-pink-600 rounded-full" style="clip-path: polygon(0 0, 100% 0, 90% 100%, 50% 70%, 10% 100%)"></div>
    </div>

    <!-- Teams Grid -->
    <div class="max-w-6xl mx-auto px-4">
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <div
          v-for="team in teams"
          :key="team.id"
          class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow flex flex-col items-center text-center"
        >
          <!-- Team Logo -->
          <div class="w-24 h-24 mb-4 bg-gray-300 rounded-lg flex items-center justify-center overflow-hidden border-2 border-gray-400">
            <img
              :src="team.logo"
              :alt="team.name"
              class="w-full h-full object-cover"
            />
          </div>

          <!-- Team Name -->
          <h2 class="text-xl font-bold text-gray-800">{{ team.name }}</h2>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Team {
  id: string
  name: string
  logo: string
}

const teams = ref<Team[]>([
  {
    id: '1',
    name: 'Team Alpha',
    logo: 'https://via.placeholder.com/150?text=Alpha'
  },
  {
    id: '2',
    name: 'Team Beta',
    logo: 'https://via.placeholder.com/150?text=Beta'
  },
  {
    id: '3',
    name: 'Team Gamma',
    logo: 'https://via.placeholder.com/150?text=Gamma'
  },
  {
    id: '4',
    name: 'Team Delta',
    logo: 'https://via.placeholder.com/150?text=Delta'
  },
  {
    id: '5',
    name: 'Team Epsilon',
    logo: 'https://via.placeholder.com/150?text=Epsilon'
  },
  {
    id: '6',
    name: 'Team Zeta',
    logo: 'https://via.placeholder.com/150?text=Zeta'
  }
])
</script>

<style scoped>
/* Custom styles if needed */
</style>
