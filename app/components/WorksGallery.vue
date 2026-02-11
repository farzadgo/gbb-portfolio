<script setup lang="ts">
// Fetch all works from markdown files
const { data: works } = await useAsyncData('all-works', () =>
  queryCollection('works').order('date', 'DESC').all()
)
</script>

<template>
  <section
    v-if="works && works.length"
    class="grid md:grid-cols-2 gap-8"
  >
    <NuxtLink
      v-for="work in works"
      :key="work.slug"
      :to="`/works/${work.slug}`"
      class="group block overflow-hidden border border-gray-200 hover:border-gray-400 transition-colors"
    >
      <div class="aspect-video bg-gray-100 overflow-hidden">
        <!-- class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" -->
        <NuxtImg
          v-if="work.thumb"
          :src="`/works/${work.thumb.replace('./', '')}`"
          :alt="work.title"
          class="w-full h-full object-cover"
        />
      </div>
      <div class="p-6">
        <div class="text-sm text-gray-500 mb-1">
          {{ work.date }}
        </div>
        <h3 class="text-xl font-semibold mb-2">
          {{ work.title }}
        </h3>
        <p
          v-if="work.subtitle"
          class="text-gray-600"
        >
          {{ work.subtitle }}
        </p>
      </div>
    </NuxtLink>
  </section>
</template>
