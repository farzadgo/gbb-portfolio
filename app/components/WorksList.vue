<script setup lang="ts">
// Fetch all works from markdown files
const { data: works } = await useAsyncData('all-works', () =>
  queryCollection('works').order('date', 'DESC').all()
)
</script>

<template>
  <section
    v-if="works && works.length"
    class="px-6 py-4"
  >
    <NuxtLink
      v-for="work in works"
      :key="work.slug"
      :to="`/works/${work.slug}`"
      class="mt-8 hover:bg-gray-100 transition-colors"
    >
      <div class="py-2 px-3">
        <h3 class="text-md font-semibold mb">
          {{ work.title }}
        </h3>
        <p class="text-sm text-gray-500 mb-1">
          {{ work.date }}
        </p>
      </div>
    </NuxtLink>
  </section>
</template>
