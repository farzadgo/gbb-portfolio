<script setup lang="ts">
const route = useRoute()

// Ensure slug is always a string
const slug = Array.isArray(route.params.slug) ? route.params.slug[0] : route.params.slug

const { data: works } = await useAsyncData(`works-${slug}`, () =>
  queryCollection('works')
    .where('slug', '=', slug)
    .first()
)

if (!works.value) {
  throw createError({ statusCode: 404 })
}

// Get images for current works - check for jpg, gif, png
const projectImages = computed(() => {
  if (!works.value) return []

  const base = `/works/${works.value.slug}`
  // Load images 01-05 with different extensions
  const images = []
  for (let i = 1; i <= 5; i++) {
    const num = String(i).padStart(2, '0')
    // Try different extensions
    images.push(`${base}/${num}.jpg`)
  }
  return images
})

useSeoMeta({
  title: works.value.title,
  description: works.value.subtitle || works.value.description
})
</script>

<template>
  <ThreeColumnLayout>
    <!-- Left Column: All works -->
    <template #list>
      <WorksList />
    </template>

    <!-- Middle Column: Image gallery -->
    <template #gallery>
      <div class="p-6 space-y-4">
        <NuxtImg
          v-for="(img, idx) in projectImages"
          :key="idx"
          :src="img"
          :alt="`${works?.title} image ${idx + 1}`"
          class="w-full rounded-lg"
          loading="lazy"
        />
      </div>
    </template>

    <!-- Right Column: Content -->
    <template #content>
      <div
        v-if="works"
        class="p-6"
      >
        <div class="sticky top-0 bg-white pb-4 border-b border-gray-200 mb-6">
          <div class="text-xs text-gray-500 mb-1">
            {{ works.date }}
          </div>
          <h1 class="text-2xl font-bold mb-2">
            {{ works.title }}
          </h1>
          <p
            v-if="works.subtitle"
            class="text-sm text-gray-600"
          >
            {{ works.subtitle }}
          </p>
        </div>

        <div class="prose prose-sm max-w-none">
          <ContentRenderer :value="works" />
        </div>

        <div
          v-if="works.credits"
          class="mt-6 pt-4 border-t border-gray-200"
        >
          <p class="text-xs text-gray-500">
            {{ works.credits }}
          </p>
        </div>
      </div>
    </template>

    <!-- Mobile fallback -->
    <template #mobile>
      <div
        v-if="works"
        class="space-y-6"
      >
        <div class="mb-6">
          <div class="text-sm text-gray-500 mb-1">
            {{ works.date }}
          </div>
          <h1 class="text-3xl font-bold mb-2">
            {{ works.title }}
          </h1>
          <p
            v-if="works.subtitle"
            class="text-gray-600"
          >
            {{ works.subtitle }}
          </p>
        </div>

        <div class="flex gap-3 overflow-x-auto snap-x snap-mandatory -mx-4 px-4 pb-2">
          <NuxtImg
            v-for="(img, idx) in projectImages"
            :key="idx"
            :src="img"
            :alt="`${works.title} image ${idx + 1}`"
            class="w-4/5 flex-shrink-0 rounded-lg snap-center"
            loading="lazy"
          />
        </div>

        <div class="prose max-w-none">
          <ContentRenderer :value="works" />
        </div>

        <div
          v-if="works.credits"
          class="pt-4 border-t border-gray-200"
        >
          <p class="text-xs text-gray-500">
            {{ works.credits }}
          </p>
        </div>
      </div>
    </template>
  </ThreeColumnLayout>
</template>
