<template>
  <div class="py-8">
    <!-- Header -->
    <div class="max-w-xs mx-auto px-4 mb-10 pb-2 flex flex-col items-center">
      <h1 class="text-4xl font-bold text-gray-800 mb-3">SCHEDULE</h1>
      <div class="w-24 h-1 bg-linear-to-r from-purple-600 to-pink-600 rounded-full" style="clip-path: polygon(0 0, 100% 0, 90% 100%, 50% 70%, 10% 100%)"></div>
    </div>

    <!-- Season Tabs -->
    <div class="max-w-6xl mx-auto px-4 mb-8">
      <div class="flex gap-4 mb-8 justify-between items-center">
        <!-- Season Buttons -->
        <div class="flex gap-4">
          <button
            v-for="season in seasons"
            :key="season.id"
            @click="activeSeason = season.id"
            :class="[
              'px-6 py-3 font-semibold rounded-lg transition-colors shadow-sm',
              activeSeason === season.id
                ? 'bg-linear-to-r from-purple-600 to-pink-600 text-white'
                : 'bg-white text-black hover:bg-gray-50'
            ]"
          >
            {{ season.name }}
          </button>
        </div>

        <!-- Team Filter -->
        <div>
          <select
            v-model="selectedTeam"
            class="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 font-medium hover:border-gray-400 focus:outline-none focus:border-blue-600 transition-colors"
          >
            <option value="">All Teams</option>
            <option v-for="team in allTeams" :key="team" :value="team">
              {{ team }}
            </option>
          </select>
        </div>
      </div>

      <!-- Week Subtabs -->
      <div class="flex gap-2 mb-8 overflow-x-auto pb-2 justify-center bg-white rounded-lg shadow-md">
          <button
            v-for="week in weeks"
            :key="week.id"
            @click="activeWeek = week.id"
            :class="[
              'px-4 py-2 font-medium rounded transition-colors whitespace-nowrap border-b-2',
              activeWeek === week.id
                ? 'border-gradient-purple-pink text-gray-800'
                : 'border-transparent text-gray-700 hover:text-gray-900'
            ]"
            :style="activeWeek === week.id ? {
              borderImage: 'linear-gradient(to right, rgb(147, 51, 234), rgb(236, 72, 153)) 1'
            } : {}"
          >
            {{ week.name }}
          </button>
        </div>

      <!-- Match Cards -->
      <div class="grid grid-cols-3 gap-6">
        <div
          v-for="match in getFilteredMatches()"
          :key="match.id"
          class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
        >
          <div class="flex items-center justify-between">
            <!-- Team 1 -->
            <div class="flex flex-col items-center gap-3">
              <div class="w-24 h-24 bg-gray-300 rounded-lg flex items-center justify-center overflow-hidden border-2 border-gray-400">
                <img
                  :src="match.team1Logo"
                  :alt="match.team1"
                  class="w-full h-full object-cover"
                />
              </div>
              <p class="font-bold text-gray-800 text-center">{{ match.team1 }}</p>
            </div>

            <!-- Match Details -->
            <div class="flex flex-col items-center gap-2">
              <span class="text-lg font-bold text-gray-600">VS</span>
              <div class="text-center">
                <p class="text-gray-700 font-semibold">{{ match.date }}</p>
                <p class="text-blue-600 font-bold text-lg">{{ match.time }}</p>
              </div>
            </div>

            <!-- Team 2 -->
            <div class="flex flex-col items-center gap-3">
              <div class="w-24 h-24 bg-gray-300 rounded-lg flex items-center justify-center overflow-hidden border-2 border-gray-400">
                <img
                  :src="match.team2Logo"
                  :alt="match.team2"
                  class="w-full h-full object-cover"
                />
              </div>
              <p class="font-bold text-gray-800 text-center">{{ match.team2 }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="getFilteredMatches().length === 0" class="text-center py-12">
        <p class="text-gray-500 text-lg">No matches scheduled for this week.</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface Match {
  id: string
  season: string
  week: string
  team1: string
  team2: string
  team1Logo: string
  team2Logo: string
  date: string
  time: string
}

interface Season {
  id: string
  name: string
}

interface Week {
  id: string
  name: string
}

const activeSeason = ref<string>('regular')
const activeWeek = ref<string>('week1')
const selectedTeam = ref<string>('')

const allTeams = [
  'Team Alpha',
  'Team Beta',
  'Team Gamma',
  'Team Delta',
  'Team Epsilon',
  'Team Zeta'
]

const seasons: Season[] = [
  { id: 'regular', name: 'Regular Season' },
  { id: 'playoffs', name: 'Playoffs' },
  { id: 'grandfinals', name: 'Grand Finals' }
]

const weeks: Week[] = [
  { id: 'week1', name: 'Week 1' },
  { id: 'week2', name: 'Week 2' },
  { id: 'week3', name: 'Week 3' },
  { id: 'week4', name: 'Week 4' },
  { id: 'week5', name: 'Week 5' }
]

const matches = ref<Match[]>([
  // Regular Season
  {
    id: '1',
    season: 'regular',
    week: 'week1',
    team1: 'Team Alpha',
    team2: 'Team Beta',
    team1Logo: 'https://via.placeholder.com/100?text=Alpha',
    team2Logo: 'https://via.placeholder.com/100?text=Beta',
    date: 'May 20, 2026',
    time: '19:00'
  },
  {
    id: '2',
    season: 'regular',
    week: 'week1',
    team1: 'Team Gamma',
    team2: 'Team Delta',
    team1Logo: 'https://via.placeholder.com/100?text=Gamma',
    team2Logo: 'https://via.placeholder.com/100?text=Delta',
    date: 'May 20, 2026',
    time: '20:30'
  },
  {
    id: '3',
    season: 'regular',
    week: 'week2',
    team1: 'Team Alpha',
    team2: 'Team Gamma',
    team1Logo: 'https://via.placeholder.com/100?text=Alpha',
    team2Logo: 'https://via.placeholder.com/100?text=Gamma',
    date: 'May 27, 2026',
    time: '19:00'
  },
  {
    id: '4',
    season: 'regular',
    week: 'week2',
    team1: 'Team Beta',
    team2: 'Team Delta',
    team1Logo: 'https://via.placeholder.com/100?text=Beta',
    team2Logo: 'https://via.placeholder.com/100?text=Delta',
    date: 'May 27, 2026',
    time: '20:30'
  },
  // Playoffs
  {
    id: '5',
    season: 'playoffs',
    week: 'week1',
    team1: 'Team Alpha',
    team2: 'Team Delta',
    team1Logo: 'https://via.placeholder.com/100?text=Alpha',
    team2Logo: 'https://via.placeholder.com/100?text=Delta',
    date: 'June 3, 2026',
    time: '19:00'
  },
  {
    id: '6',
    season: 'playoffs',
    week: 'week1',
    team1: 'Team Beta',
    team2: 'Team Gamma',
    team1Logo: 'https://via.placeholder.com/100?text=Beta',
    team2Logo: 'https://via.placeholder.com/100?text=Gamma',
    date: 'June 3, 2026',
    time: '20:30'
  },
  {
    id: '7',
    season: 'playoffs',
    week: 'week2',
    team1: 'Team Alpha',
    team2: 'Team Beta',
    team1Logo: 'https://via.placeholder.com/100?text=Alpha',
    team2Logo: 'https://via.placeholder.com/100?text=Beta',
    date: 'June 10, 2026',
    time: '19:00'
  },
  // Grand Finals
  {
    id: '8',
    season: 'grandfinals',
    week: 'week1',
    team1: 'Team Alpha',
    team2: 'Team Beta',
    team1Logo: 'https://via.placeholder.com/100?text=Alpha',
    team2Logo: 'https://via.placeholder.com/100?text=Beta',
    date: 'June 17, 2026',
    time: '20:00'
  }
])

const getFilteredMatches = () => {
  return matches.value.filter(match => {
    const seasonMatch = match.season === activeSeason.value
    const weekMatch = match.week === activeWeek.value
    const teamMatch = !selectedTeam.value || match.team1 === selectedTeam.value || match.team2 === selectedTeam.value
    return seasonMatch && weekMatch && teamMatch
  })
}
</script>

