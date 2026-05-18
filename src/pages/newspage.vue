<template>
  <div class="py-8">
    <!-- Header -->
    <div class="max-w-xs mx-auto px-4 mb-10 pb-2 flex flex-col items-center">
      <h1 class="text-4xl font-bold text-gray-800 text-center mb-3">NEWS</h1>
      <div class="w-24 h-1 bg-linear-to-r from-purple-600 to-pink-600 rounded-full" style="clip-path: polygon(0 0, 100% 0, 90% 100%, 50% 70%, 10% 100%)"></div>
    </div>

    <!-- News Layout -->
    <div class="max-w-6xl mx-auto px-4">
      <div class="grid grid-cols-3 gap-6">
        <!-- Large Featured Article (Left) -->
        <div class="col-span-2">
          <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow h-full">
            <!-- Featured Image -->
            <div class="h-96 bg-gray-300 overflow-hidden">
              <img
                :src="featuredArticle.image"
                :alt="featuredArticle.title"
                class="w-full h-full object-cover"
              />
            </div>

            <!-- Featured Article Content -->
            <div class="p-6">
              <h2 class="text-2xl font-bold text-gray-800 mb-3">{{ featuredArticle.title }}</h2>
              <p class="text-gray-600 mb-4">{{ featuredArticle.description }}</p>
              <p class="text-gray-500 text-sm">{{ featuredArticle.date }}</p>
            </div>
          </div>
        </div>

        <!-- Small Articles (Right) -->
        <div class="col-span-1 flex flex-col gap-4">
          <div
            v-for="(article, index) in smallArticles"
            :key="index"
            class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow flex flex-col"
          >
            <!-- Small Image -->
            <div class="h-24 bg-gray-300 overflow-hidden">
              <img
                :src="article.image"
                :alt="article.title"
                class="w-full h-full object-cover"
              />
            </div>

            <!-- Small Article Content -->
            <div class="p-4 flex-1 flex flex-col justify-between">
              <div>
                <h3 class="text-sm font-bold text-gray-800 mb-2 line-clamp-2">{{ article.title }}</h3>
                <p class="text-xs text-gray-600 line-clamp-2">{{ article.description }}</p>
              </div>
              <p class="text-xs text-gray-500 mt-2">{{ article.date }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Additional News Grid -->
    <div class="max-w-6xl mx-auto px-4 mt-12">
      <h2 class="text-2xl font-bold text-gray-800 mb-6">More News</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="article in additionalArticles"
          :key="article.id"
          class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
        >
          <!-- Article Image -->
          <div class="h-40 bg-gray-300 overflow-hidden">
            <img
              :src="article.image"
              :alt="article.title"
              class="w-full h-full object-cover"
            />
          </div>

          <!-- Article Content -->
          <div class="p-4">
            <h3 class="text-lg font-bold text-gray-800 mb-2">{{ article.title }}</h3>
            <p class="text-gray-600 text-sm mb-3">{{ article.description }}</p>
            <p class="text-gray-500 text-xs">{{ article.date }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Article {
  id?: string
  title: string
  description: string
  date: string
  image: string
}

const featuredArticle = ref<Article>({
  title: 'Team Alpha Wins Championship Tournament',
  description: 'In an impressive display of skill and teamwork, Team Alpha has claimed victory in the championship tournament. The team demonstrated exceptional performance throughout the competition, securing multiple victories against tough competitors. This historic win marks a significant milestone for the organization.',
  date: 'May 18, 2026',
  image: 'https://via.placeholder.com/600x400?text=Featured+News'
})

const smallArticles = ref<Article[]>([
  {
    title: 'New Season Schedule Released',
    description: 'The official schedule for the upcoming season has been announced with exciting matchups.',
    date: 'May 15, 2026',
    image: 'https://via.placeholder.com/300x200?text=Schedule'
  },
  {
    title: 'Player Spotlight: Rising Star',
    description: 'Meet the player who has been breaking records this season with outstanding statistics.',
    date: 'May 12, 2026',
    image: 'https://via.placeholder.com/300x200?text=Player'
  },
  {
    title: 'Tournament Updates',
    description: 'Latest updates from the ongoing international tournament with scores and standings.',
    date: 'May 10, 2026',
    image: 'https://via.placeholder.com/300x200?text=Tournament'
  },
  {
    title: 'Sponsorship Announcement',
    description: 'Major sponsorship deal announced for the upcoming competitive season.',
    date: 'May 8, 2026',
    image: 'https://via.placeholder.com/300x200?text=Sponsor'
  }
])

const additionalArticles = ref<Article[]>([
  {
    id: '1',
    title: 'Team Training Camp Begins',
    description: 'Teams gather for intensive training camp to prepare for the season.',
    date: 'May 5, 2026',
    image: 'https://via.placeholder.com/400x250?text=Training'
  },
  {
    id: '2',
    title: 'Coach Interview: Season Expectations',
    description: 'Head coach discusses goals and expectations for the upcoming competitive year.',
    date: 'May 3, 2026',
    image: 'https://via.placeholder.com/400x250?text=Coach'
  },
  {
    id: '3',
    title: 'Fan Engagement Event Successful',
    description: 'Thousands of fans participate in annual engagement event with their favorite teams.',
    date: 'April 30, 2026',
    image: 'https://via.placeholder.com/400x250?text=Event'
  }
])
</script>
