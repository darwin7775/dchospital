<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-white bg-opacity-80">
    <div class="flex flex-col items-center space-y-4">
      <svg
        class="w-12 h-12 animate-spin text-blue-500"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          class="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          stroke-width="4"
        ></circle>
        <path
          class="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
        ></path>
      </svg>
      <p class="text-gray-700 text-lg font-medium">Loading...</p>
    </div>
  </div>
</template>

<script setup>
// No props needed, but you could add a prop like `message` if you want dynamic text.
</script>

<style scoped>
/* Optional: add a fade-in effect */
</style>