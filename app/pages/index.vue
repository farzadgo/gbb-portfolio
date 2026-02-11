<script setup lang="ts">
useSeoMeta({
  title: 'Artist Portfolio',
  // ogTitle: 'Artist Portfolio',
  description: 'Some about the artist and description goes here...'
  // ogDescription: 'Some about the artist and description goes here...'
})
</script>

<template>
  <div class="py-16 px-8">
    <section class="text-center mb-16">
      <h1 class="text-5xl md:text-6xl font-bold mb-4">
        Gabriela Valdespino
      </h1>
    </section>
    <WorksGallery />
  </div>
</template>
