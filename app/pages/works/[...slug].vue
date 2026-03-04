<script setup lang="ts">
const route = useRoute()
const { global } = useAppConfig()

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

const { data: projectImages } = await useFetch(`/api/works-images/${slug}`)

useSeoMeta({
  title: `${works.value.title} – ${global.artistName}`,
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
      <div class="py-16 space-y-6">
        <FadeImage
          v-for="(img, idx) in projectImages"
          :key="idx"
          :src="img"
          :alt="`${works?.title} image ${idx + 1}`"
        />
      </div>
    </template>

    <!-- Right Column: Content -->
    <template #content>
      <div
        v-if="works"
        class="px-6 py-16"
      >
        <div class="top-0 bg-white pb-4 border-gray-200 mb-6">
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
          <FadeImage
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
