<script setup lang="ts">
import { navLinks } from '~/utils/links'
</script>

<template>
  <div class="mx-auto">
    <AppHeader :links="navLinks" />
    <slot />
    <!-- <AppFooter /> -->
  </div>
</template>
