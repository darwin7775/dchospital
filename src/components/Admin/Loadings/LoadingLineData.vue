<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-gray-100">
    <div class="w-full max-w-md space-y-4 p-4">
      <!-- Avatar and text -->
      <div class="flex space-x-4 animate-pulse">
        <div class="rounded-full bg-gray-300 h-12 w-12"></div>
        <div class="flex-1 space-y-2 py-1">
          <div class="h-4 bg-gray-300 rounded w-3/4"></div>
          <div class="h-4 bg-gray-300 rounded w-5/6"></div>
        </div>
      </div>

      <!-- Rectangular content blocks -->
      <div class="h-48 bg-gray-300 rounded-md animate-pulse"></div>
      <div class="h-4 bg-gray-300 rounded w-2/3 animate-pulse"></div>
      <div class="h-4 bg-gray-300 rounded w-1/2 animate-pulse"></div>
    </div>
  </div>
</template>

<script setup>
// No logic required; it's just a visual component
</script>