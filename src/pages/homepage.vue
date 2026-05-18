<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Hero Image Section with Carousel -->
    <div class="relative w-full h-96 bg-gray-300 overflow-hidden">
      <div class="absolute inset-0 flex transition-opacity duration-1000">
        <img
          :src="heroImages[currentImageIndex]"
          alt="Hero Banner"
          class="w-full h-full object-cover"
        />
      </div>
      
      <!-- Previous Button -->
      <button
        @click="previousImage"
        class="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full z-20 transition-colors"
        aria-label="Previous image"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <!-- Next Button -->
      <button
        @click="nextImage"
        class="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full z-20 transition-colors"
        aria-label="Next image"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <!-- Image Indicators -->
      <div class="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
        <button
          v-for="(_, index) in heroImages"
          :key="index"
          @click="currentImageIndex = index"
          :class="[
            'w-3 h-3 rounded-full transition-colors',
            currentImageIndex === index ? 'bg-white' : 'bg-white/50'
          ]"
          :aria-label="`Go to image ${index + 1}`"
        />
      </div>
    </div>

    <!-- Standings Table Section -->
    <div class="max-w-6xl mx-auto px-4 py-12">
      <div>
        <h1 class="text-4xl font-bold text-gray-800 mb-3 text-center">STANDINGS</h1>
        <div class="w-24 h-1 bg-linear-to-r from-purple-600 to-pink-600 rounded-full mx-auto" style="clip-path: polygon(0 0, 100% 0, 90% 100%, 50% 70%, 10% 100%)"></div>
      </div>
      
      <div class="overflow-x-auto shadow-md rounded-lg pt-5">
        <table class="w-full bg-white">
          <thead>
            <tr class="bg-black text-white">
              <th class="px-6 py-2 text-left font-semibold">Rank</th>
              <th class="px-6 py-2 text-left font-semibold">Team</th>
              <th class="px-6 py-2 text-center font-semibold">Match Points</th>
              <th class="px-6 py-2 text-center font-semibold">Match W-L</th>
              <th class="px-6 py-2 text-center font-semibold">Net Game</th>
              <th class="px-6 py-2 text-center font-semibold">Overall Games W-L</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(team, index) in standings"
              :key="index"
              class="border-b border-gray-200 hover:bg-gray-100 transition-colors"
            >
              <td class="px-6 py-4 font-bold text-gray-800">{{ team.rank }}</td>
              <td class="px-6 py-4 text-gray-800 font-medium">{{ team.team }}</td>
              <td class="px-6 py-4 text-center text-gray-700">{{ team.matchPoints }}</td>
              <td class="px-6 py-4 text-center text-gray-700">{{ team.matchWL }}</td>
              <td class="px-6 py-4 text-center text-gray-700">{{ team.netGame }}</td>
              <td class="px-6 py-4 text-center text-gray-700">{{ team.overallGamesWL }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- News Section -->
    <div class="max-w-6xl mx-auto px-4 py-12">
      <h2 class="text-3xl font-bold text-gray-800 mb-8">Latest News</h2>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="(newsItem, index) in news"
          :key="index"
          class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
        >
          <div class="h-40 bg-gray-300 overflow-hidden">
            <img
              :src="newsItem.image"
              :alt="newsItem.title"
              class="w-full h-full object-cover"
            />
          </div>
          <div class="p-6">
            <h3 class="text-xl font-bold text-gray-800 mb-2">{{ newsItem.title }}</h3>
            <p class="text-gray-600 text-sm mb-4">{{ newsItem.description }}</p>
            <p class="text-gray-500 text-xs">{{ newsItem.date }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import mpl from '../assets/mpl.jpg'
import basketball from '../assets/basketball.jpg'
import laro from '../assets/laro.jpg'

interface Team {
  rank: number
  team: string
  matchPoints: number
  matchWL: string
  netGame: number
  overallGamesWL: string
}

interface NewsItem {
  title: string
  description: string
  date: string
  image: string
}

const heroImages = ref<string[]>([
  mpl,
  basketball,
  laro,
])

const currentImageIndex = ref(0)
let carouselInterval: ReturnType<typeof setInterval> | null = null

const autoRotateImages = () => {
  carouselInterval = setInterval(() => {
    currentImageIndex.value = (currentImageIndex.value + 1) % heroImages.value.length
  }, 5000) // Change image every 5 seconds
}

const nextImage = () => {
  currentImageIndex.value = (currentImageIndex.value + 1) % heroImages.value.length
  resetAutoRotate()
}

const previousImage = () => {
  currentImageIndex.value = (currentImageIndex.value - 1 + heroImages.value.length) % heroImages.value.length
  resetAutoRotate()
}

const resetAutoRotate = () => {
  if (carouselInterval) {
    clearInterval(carouselInterval)
  }
  autoRotateImages()
}

onMounted(() => {
  autoRotateImages()
})

onUnmounted(() => {
  if (carouselInterval) {
    clearInterval(carouselInterval)
  }
})

const standings = ref<Team[]>([
  {
    rank: 1,
    team: 'Team Alpha',
    matchPoints: 45,
    matchWL: '15-2',
    netGame: 120,
    overallGamesWL: '60-15'
  },
  {
    rank: 2,
    team: 'Team Beta',
    matchPoints: 42,
    matchWL: '14-3',
    netGame: 105,
    overallGamesWL: '58-18'
  },
  {
    rank: 3,
    team: 'Team Gamma',
    matchPoints: 39,
    matchWL: '13-4',
    netGame: 92,
    overallGamesWL: '55-21'
  },
  {
    rank: 4,
    team: 'Team Delta',
    matchPoints: 36,
    matchWL: '12-5',
    netGame: 78,
    overallGamesWL: '52-24'
  },
  {
    rank: 5,
    team: 'Team Epsilon',
    matchPoints: 33,
    matchWL: '11-6',
    netGame: 65,
    overallGamesWL: '50-26'
  },
  {
    rank: 6,
    team: 'Team Zeta',
    matchPoints: 30,
    matchWL: '10-7',
    netGame: 52,
    overallGamesWL: '48-28'
  }
])

const news = ref<NewsItem[]>([
  {
    title: 'Team Alpha Wins Championship',
    description: 'Team Alpha has successfully won the tournament with an impressive performance across all matches.',
    date: 'May 15, 2026',
    image: 'https://via.placeholder.com/400x250?text=Team+Alpha+Wins'
  },
  {
    title: 'Upcoming Tournament Announcement',
    description: 'A new championship tournament has been scheduled for next month with exciting prizes and opportunities.',
    date: 'May 10, 2026',
    image: 'https://via.placeholder.com/400x250?text=New+Tournament'
  },
  {
    title: 'Player Spotlight: Rising Star',
    description: 'Meet the player who has been making waves this season with outstanding statistics and remarkable plays.',
    date: 'May 5, 2026',
    image: 'https://via.placeholder.com/400x250?text=Player+Spotlight'
  }
])
</script>

<style scoped>
/* Additional custom styles if needed */
</style>
