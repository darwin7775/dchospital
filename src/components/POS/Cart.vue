<template>
  <div class="bg-white p-3 rounded h-96">
    <h2 class="text-xl font-bold mb-2 flex">
        Cart
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
        </svg>
    </h2>
    <div class="max-h-96 overflow-y-auto">
        <ul>
        <li
            v-for="(item, index) in pos.cart"
            :key="index"
            class="flex justify-between items-center py-2 border-b"
        >
            <div>
            {{ item.name }} x{{ item.qty }}
            <span class="text-gray-500 text-sm">
                (${{
                (item.price * item.qty).toFixed(2)
                }})
            </span>
            </div>
            <div class="flex items-center gap-2">
            <button
                class="text-blue-500 hover:text-blue-700 text-sm cursor-pointer"
                @click="openEditModal(item)"
            >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                    <path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                </svg>
            </button>
            <button
                class="text-red-500 hover:text-red-700 text-sm cursor-pointer"
                @click="pos.removeFromCart(item.id)"
            >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                    <path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                </svg>
            </button>
            </div>
        </li>
        </ul>
    </div>
    <div class="mt-4 font-semibold">
      Total: ${{ pos.total.toFixed(2) }}
    </div>

    <button
      class="mt-4 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 cursor-pointer w-full"
      @click="checkout"
    >
      Checkout
    </button>

    <!-- Edit Quantity Modal -->
    <div
      v-if="isEditModalOpen"
      class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
    >
      <div class="bg-white p-6 rounded shadow-md w-full max-w-sm">
        <h3 class="text-lg font-bold mb-4">Edit Quantity</h3>
        <p class="mb-2">Product: <strong>{{ selectedItem?.name }}</strong></p>

        <label class="block mb-2">
          Quantity:
          <input
            type="number"
            min="0"
            v-model.number="editedQty"
            class="mt-1 w-full border rounded px-3 py-2"
          />
        </label>

        <div class="flex justify-end gap-2 mt-4">
          <button
            class="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
            @click="closeEditModal"
          >
            Cancel
          </button>
          <button
            class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            @click="confirmUpdateQty"
            :disabled="editedQty < 0"
          >
            Update
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
    import { ref } from 'vue';
    import { usePosStore } from '../../store/posStore';
    import Swal from 'sweetalert2';
    const pos = usePosStore();

    const isEditModalOpen = ref(false);
    const selectedItem = ref(null);
    const editedQty = ref(1);

    function openEditModal(item) {
        selectedItem.value = item;
        editedQty.value = item.qty;
        isEditModalOpen.value = true;
    }

    function closeEditModal() {
        selectedItem.value = null;
        isEditModalOpen.value = false;
    }

    function confirmUpdateQty() {
        if (selectedItem.value) {
            pos.updateCartQuantity(selectedItem.value.id, editedQty.value);
            closeEditModal();
        }
    }

    function checkout() {
        Swal.fire({
            title: "Checked out",
            icon: "success"
        });
        pos.clearCart();
    }
</script>