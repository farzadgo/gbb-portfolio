<script setup lang="ts">
// Three-column layout component for works pages
</script>

<template>
  <div class="min-h-screen">
    <!-- Mobile: Stacked (default slot) -->
    <div class="lg:hidden pt-4 px-4">
      <slot name="mobile" />
    </div>

    <!-- Desktop: Three columns -->
    <div class="hidden lg:flex fixed top-0 bottom-0 left-0 right-0">
      <!-- Left -->
      <aside class="w-[260px] overflow-y-auto">
        <slot name="list" />
      </aside>

      <!-- Middle -->
      <div class="w-[calc(100%-260px-30%)] overflow-y-auto">
        <slot name="gallery" />
      </div>

      <!-- Right -->
      <div class="w-[30%] overflow-y-auto">
        <slot name="content" />
      </div>
    </div>
  </div>
</template>

<style scoped>
aside::-webkit-scrollbar,
div::-webkit-scrollbar {
  display: none;
}

aside,
div {
  scrollbar-width: none;
}
</style>
