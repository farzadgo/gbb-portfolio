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
    class="py-20 px-6 lg:max-w-[700px] mx-auto ml-auto"
  >
    <h1 class="text-3xl font-bold mb-2">
      {{ global.artistName }}
    </h1>

    <div class="prose max-w-none mb-12 text-lg">
      <ContentRenderer :value="page" />
    </div>

    <div>
      <h2 class="text-2xl font-bold mb-4">
        Contact
      </h2>
      <p class="text-lg">
        For inquiries and collaborations, feel free to reach out via email at
        <a
          href="mailto:{{ global.artistEmail }}"
          class="font-semibold hover:italic"
        >
          {{ global.email }}
        </a>
        or check out
      </p>
      <ul class="list-disc list-inside mt-4">
        <li v-if="global.instagram">
          <a
            :href="`https://instagram.com/${global.instagram}`"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:italic"
          >
            Instagram
          </a>
        </li>
        <li v-if="global.soundCloud">
          <a
            :href="`https://soundcloud.com/${global.soundCloud}`"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:italic"
          >
            SoundCloud
          </a>
        </li>
      </ul>
    </div>
  </div>
</template>
