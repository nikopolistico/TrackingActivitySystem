<template>
  <div>
    <!-- Icons Section (Logo & Social Media) -->
    <div class="bg-gray-800 text-white px-6 py-4 flex items-center justify-between">
      <div class="flex items-center gap-6">
        <!-- Logo -->
        <div class="text-2xl font-bold">
          <span class="bg-blue-600 px-3 py-1 rounded">Logo</span>
        </div>
      </div>

      <!-- Social Media Icons -->
      <div class="flex items-center gap-4">
        <!-- Facebook Icon -->
        <a href="https://facebook.com" target="_blank" class="hover:text-blue-400 transition-colors">
          <svg
            class="w-6 h-6"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
            />
          </svg>
        </a>

        <!-- Instagram Icon -->
        <a href="https://instagram.com" target="_blank" class="hover:text-pink-400 transition-colors">
          <svg
            class="w-6 h-6"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm4.441 7.313c.04.632.04 2.524.04 2.524s0 2.728-.04 3.359a2.04 2.04 0 01-.381 1.24 2.149 2.149 0 01-1.37.84c-.911.063-4.69.063-4.69.063s-3.778 0-4.69-.063a2.167 2.167 0 01-1.37-.84 2.084 2.084 0 01-.381-1.24c-.032-.632-.032-2.728-.032-3.359s0-1.892.032-2.524a2.066 2.066 0 01.383-1.239 2.167 2.167 0 011.37-.84c.912-.063 4.69-.063 4.69-.063s3.78 0 4.69.063a2.15 2.15 0 011.37.84c.239.399.31.808.38 1.239z"
            />
          </svg>
        </a>
      </div>
    </div>

    <!-- Navigation Bar -->
    <nav class="sticky top-0 z-50  backdrop-blur-xs shadow-md">
      <div class="max-w-7xl mx-auto px-6">
        <ul class="flex items-center justify-center gap-8 py-4">
          <li v-for="tab in tabs" :key="tab.id">
            <button
              @click="activeTab = tab.id"
              :class="[
                'text-current font-medium transition-colors py-2 px-2',
                activeTab === tab.id
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'hover:text-blue-600'
              ]"
            >
              {{ tab.label }}
            </button>
          </li>
        </ul>
      </div>
    </nav>

    <!-- Content Section -->
    <div class="max-w-7xl mx-auto px-6 py-8 pb-48">
      <component
        v-for="tab in tabs"
        v-show="activeTab === tab.id"
        :key="tab.id"
        :is="tab.component"
      />
    </div>

    <!-- Footer -->
    <footer class="fixed bottom-0 left-0 right-0 bg-gray-800 text-white py-2">
      <div class="max-w-6xl mx-auto px-2">
        <div class="text-center border-t border-gray-700 pt-2">
          <p class="mb-4">Copyright © 2026 Moonton. All rights reserved.</p>
          <div class="flex items-center justify-center gap-4">
            <a href="#" class="hover:text-blue-400 transition-colors">Privacy Policy</a>
            <span class="text-gray-500">|</span>
            <a href="#" class="hover:text-blue-400 transition-colors">Terms of Services</a>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, markRaw, type Component } from 'vue'
import Homepage from '../pages/homepage.vue'
import SchedulePage from '../pages/schedulepage.vue'
import TeamsPage from '../pages/teamspage.vue'
import NewsPage from '../pages/newspage.vue'
import AboutPage from '../pages/aboutpage.vue'

interface Tab {
  id: string
  label: string
  component: Component
}

const tabs: Tab[] = [
  {
    id: 'home',
    label: 'HOME',
    component: markRaw(Homepage)
  },
  {
    id: 'schedule',
    label: 'SCHEDULE',
    component: markRaw(SchedulePage)
  },
  {
    id: 'teams',
    label: 'TEAMS',
    component: markRaw(TeamsPage)
  },
  {
    id: 'news',
    label: 'NEWS',
    component: markRaw(NewsPage)
  },
  {
    id: 'about',
    label: 'ABOUT',
    component: markRaw(AboutPage)
  }
]

const activeTab = ref<string>('home')
</script>

