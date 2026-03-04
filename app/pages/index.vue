<script setup lang="ts">
const { global } = useAppConfig()

useSeoMeta({
  title: global.artistName,
  ogTitle: global.artistName,
  description: global.artistShortBio,
  ogDescription: global.artistShortBio
})
</script>

<template>
  <div class="py-16 px-8">
    <section class="text-center mb-16">
      <!-- <h1 class="text-5xl md:text-6xl font-bold mb-4">
        {{ global.artistName }}
      </h1> -->
    </section>
    <WorksGallery />
  </div>
</template>
