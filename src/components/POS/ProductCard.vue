<template>
  <div class="border p-4 rounded shadow hover:shadow-md transition">
    <h2 class="text-lg font-bold">{{ product.name }}</h2>
    <p class="text-sm text-gray-600">${{ product.price.toFixed(2) }}</p>
    <button
      class="mt-2 px-3 py-1 bg-blue-600 text-white rounded"
      @click="$emit('add-to-cart', product)"
    >
      Add to Cart
    </button>
  </div>
</template>

<script setup>
    defineProps(['product']);
</script>