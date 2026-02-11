<script setup lang="ts">
import type { NuxtError } from '#app'
import { navLinks } from '~/utils/links'

defineProps({
  error: {
    type: Object as PropType<NuxtError>,
    required: true
  }
})

useHead({
  htmlAttrs: {
    lang: 'en'
  }
})

useSeoMeta({
  title: 'Page not found',
  description: 'We are sorry but this page could not be found.'
})
</script>

<template>
  <div class="min-h-screen bg-white">
    <AppHeader :links="navLinks" />

    <main class="max-w-7xl mx-auto px-4">
      <div class="py-32 text-center">
        <h1 class="text-6xl font-bold mb-4">
          {{ error.statusCode }}
        </h1>
        <p class="text-xl text-gray-600 mb-8">
          {{ error.statusMessage }}
        </p>
        <NuxtLink
          to="/"
          class="inline-block px-6 py-3 bg-gray-900 text-white rounded-lg hover:opacity-90 transition-opacity"
        >
          Go back home
        </NuxtLink>
      </div>
    </main>

    <AppFooter />
  </div>
</template>
