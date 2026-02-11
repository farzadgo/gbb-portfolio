<script setup lang="ts">
const { data: page } = await useAsyncData('about', () => {
  return queryCollection('about').first()
})

if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true
  })
}

const { global } = useAppConfig()

useSeoMeta({
  title: page.value?.seo?.title || page.value?.title,
  ogTitle: page.value?.seo?.title || page.value?.title,
  description: page.value?.seo?.description || page.value?.description,
  ogDescription: page.value?.seo?.description || page.value?.description
})
</script>

<template>
  <div
    v-if="page"
    class="py-16"
  >
    <div class="flex flex-col md:flex-row items-center gap-8 mb-12">
      <div class="relative">
        <NuxtImg
          v-if="global.picture?.light"
          :src="global.picture.light"
          :alt="global.picture.alt || 'Profile picture'"
          class="w-36 h-36 rounded-lg ring-4 ring-gray-200 ring-offset-4 ring-offset-white object-cover transform rotate-3"
        />
      </div>
      <div class="flex-1 text-center md:text-left">
        <h1 class="text-4xl font-bold mb-3">
          {{ page.title }}
        </h1>
        <p
          v-if="page.description"
          class="text-xl text-gray-600"
        >
          {{ page.description }}
        </p>
      </div>
    </div>

    <!-- Content -->
    <div class="prose max-w-none mb-12">
      <ContentRenderer :value="page" />
    </div>
  </div>
</template>
