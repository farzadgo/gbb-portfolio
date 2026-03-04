<script setup lang="ts">
defineProps<{
  src: string
  alt?: string
}>()

const loaded = ref(false)
</script>

<template>
  <div class="relative bg-gray-100 overflow-hidden">
    <NuxtImg
      :src="src"
      :alt="alt"
      v-bind="$attrs"
      :class="['transition-opacity duration-500 ease-in-out w-full', loaded ? 'opacity-100' : 'opacity-0']"
      loading="lazy"
      @load="loaded = true"
    />
  </div>
</template>
