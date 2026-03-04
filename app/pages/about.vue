<script setup lang="ts">
const { global } = useAppConfig()

//  page is related to the content collection (about.md <and> content.config.ts)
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

console.log(page.value)

useSeoMeta({
  title: `About – ${global.artistName}`,
  ogTitle: `About – ${global.artistName}`,
  description: global.artistShortBio,
  ogDescription: global.artistShortBio
})
</script>

<template>
  <div
    v-if="page"
    class="py-16 px-8"
  >
    <div class="flex flex-col md:flex-row items-center gap-8 mb-12">
      <div class="flex-1 text-center md:text-left">
        <h1 class="text-4xl font-bold mb-2">
          {{ global.artistName }}
        </h1>
      </div>
    </div>

    <div class="prose max-w-none mb-12 text-xl">
      <ContentRenderer :value="page" />
    </div>

    <div>
      <h2 class="text-2xl font-bold mb-4">
        Contact
      </h2>
      <p class="text-lg">
        For inquiries, collaborations, or just to say hello, feel free to reach out via email at
        <a
          href="mailto:{{ global.artistEmail }}"
          class="text-blue-600 hover:underline"
        >
          {{ global.email }}
        </a>
        or check out
      </p>
      <ul class="list-disc list-inside mt-4">
        <li v-if="global.instagram">
          <a
            :href="`https://instagram.com/${global.instagram}`"
            target="_blank" rel="noopener noreferrer"
            class="text-blue-600 hover:underline"
          >
            Instagram
          </a>
        </li>
        <li v-if="global.soundcloud">
          <a
            :href="`https://soundcloud.com/${global.soundcloud}`"
            target="_blank" rel="noopener noreferrer"
            class="text-blue-600 hover:underline"
          >
            SoundCloud
          </a>
        </li>
      </ul>
    </div>
  </div>
</template>
