<template>
  <div class="grid grid-cols-3 gap-4 p-4">
    <!-- Product Table -->
    <div class="col-span-3 md:col-span-2">
        <div class="lg:p-7 p-4 bg-white overflow-x-auto w-80 md:w-full">
            <h2 class="text-xl font-bold mb-4">Products</h2>
            <div class="mb-4 flex justify-between items-center">
            <input
                v-model="searchTerm"
                type="text"
                placeholder="Search product..."
                class="border px-4 py-2 rounded w-full sm:w-1/3"
            />
            </div>

            <div class="w-full overflow-x-auto">
            <table class="min-w-full table-auto border">
                <thead class="bg-gray-100 text-left">
                <tr>
                    <th class="p-2">Name</th>
                    <th class="p-2">Price</th>
                    <th class="p-2">Stock</th>
                    <th class="p-2 text-center"></th>
                </tr>
                </thead>
                <tbody>
                <tr
                    v-for="(product, index) in paginatedData"
                    :key="product.id"
                    class="border-t hover:bg-gray-50"
                >
                    <td class="p-2">{{ product.name }}</td>
                    <td class="p-2">${{ product.price.toFixed(2) }}</td>
                    <td class="p-2">{{ product.stock }}</td>
                    <td class="p-2 text-center">
                    <button
                        class="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 cursor-pointer"
                        @click="openModal(product)"
                    >
                        Add
                    </button>
                    </td>
                </tr>
                </tbody>
            </table>
            </div>

            <!-- Pagination Controls -->
            <div class="mt-4 flex justify-between items-center">
            <p class="text-sm text-gray-600">
                Page {{ currentPage }} of {{ totalPages }}
            </p>
            <div class="flex space-x-2">
                <button
                class="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 cursor-pointer"
                :disabled="currentPage === 1"
                @click="goToPage(currentPage - 1)"
                >
                Prev
                </button>
                <button
                class="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 cursor-pointer"
                :disabled="currentPage === totalPages"
                @click="goToPage(currentPage + 1)"
                >
                Next
                </button>
            </div>
            </div>
        </div>
    </div>

    <!-- Cart -->
    <div class="col-span-3 md:col-span-1 mt-5 md:mt-0 bg-blue-500 p-5 rounded">
      <Cart />
    </div>

    <!-- Add to Cart Modal -->
    <div
      v-if="isModalOpen"
      class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
    >
      <div class="bg-white p-6 rounded shadow-md w-full max-w-sm">
        <h3 class="text-lg font-bold mb-4">Add to Cart</h3>
        <p class="mb-1">Product: <strong>{{ selectedProduct?.name }}</strong></p>
        <p class="text-sm text-gray-500 mb-2">Available: {{ selectedProduct?.stock }}</p>

        <label class="block mb-2">
          Quantity:
          <input
            type="number"
            min="1"
            :max="selectedProduct?.stock"
            v-model.number="quantity"
            class="mt-1 w-full border rounded px-3 py-2"
          />
        </label>

        <div class="flex justify-end gap-2 mt-4">
          <button
            class="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 cursor-pointer"
            @click="closeModal"
          >
            Cancel
          </button>
          <button
            class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 cursor-pointer"
            @click="confirmAddToCart"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
    import Cart from './Cart.vue';
    import { usePosStore } from '../../store/posStore';
    import { ref, computed } from 'vue';
    import Swal from 'sweetalert2';

    const pos = usePosStore();

    const isModalOpen = ref(false);
    const selectedProduct = ref(null);
    const quantity = ref(1);

    const searchTerm = ref('');
    const currentPage = ref(1);
    const itemsPerPage = 5;
    const filteredData = computed(() => {
        return pos.products.filter(item =>
            item.name.toLowerCase().includes(searchTerm.value.toLowerCase())
        );
    });

    const paginatedData = computed(() => {
        const start = (currentPage.value - 1) * itemsPerPage
        return filteredData.value.slice(start, start + itemsPerPage)
    });

    const totalPages = computed(() =>
        Math.ceil(filteredData.value.length / itemsPerPage)
    );

    function openModal(product) {
        selectedProduct.value = product;
        quantity.value = 1;
        isModalOpen.value = true;
    }

    function closeModal() {
        isModalOpen.value = false;
        selectedProduct.value = null;
    }

    function confirmAddToCart() {
        if (quantity.value < 1) {
            return Swal.fire({
                title: "Invalid quantity",
                icon: "error"
            });
        }

        if (quantity.value > selectedProduct.value.stock) {
            return Swal.fire({
            title: "Not enough stock",
            text: `Only ${selectedProduct.value.stock} available.`,
            icon: "warning"
            });
        }

        if (selectedProduct.value && quantity.value > 0) {
            pos.addToCart(selectedProduct.value, quantity.value);
            closeModal()
        }
    }
</script>