<script setup lang="ts">
const route = useRoute()
const activeSlug = computed(() => {
  const s = route.params.slug
  return Array.isArray(s) ? s[0] : s
})

const { data: works } = await useAsyncData('all-works', () =>
  queryCollection('works').order('date', 'DESC').all()
)
</script>

<template>
  <section
    v-if="works && works.length"
    class="px-6 py-16"
  >
    <NuxtLink
      v-for="work in works"
      :key="work.slug"
      :to="`/works/${work.slug}`"
      class="mt-8"
    >
      <div
        class="pb-6 pl-3"
      >
        <h3
          class="text-base/5 mb-2"
          :class="work.slug === activeSlug ? 'italic font-semibold' : ''"
        >
          {{ work.title }}
        </h3>
        <p class="text-sm text-gray-500">
          {{ work.date }}
        </p>
      </div>
    </NuxtLink>
  </section>
</template>
