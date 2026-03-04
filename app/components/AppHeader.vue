<script setup lang="ts">
import type { NavigationLink } from '~/utils/links'

const route = useRoute()
const showBackButton = ref(route.path.startsWith('/works'))
// this doesnt update itselft wgen we navigate between pages, so we need to watch the route
watch(() => route.path, (newPath) => {
  showBackButton.value = newPath.startsWith('/works')
})

defineProps<{
  links: NavigationLink[]
}>()
</script>

<template>
  <!-- add gradient background from transparent to half-transparent white -->
  <div class="fixed top-2 z-10">
    <nav class="px-5 py-2 w-full">
      <ul class="flex items-center gap-1">
        <li>
          <NuxtLink
            v-if="showBackButton"
            to="/works"
            class="text-sm mr-auto lg:hidden"
          >
            ← Back to Works
          </NuxtLink>
        </li>
        <li
          v-for="link in links"
          :key="link.to"
        >
          <NuxtLink
            :to="link.to"
            class="px-3 py-2 text-sm hover:italic"
            active-class="font-medium"
          >
            {{ link.label }}
          </NuxtLink>
        </li>
      </ul>
    </nav>
  </div>
</template>
