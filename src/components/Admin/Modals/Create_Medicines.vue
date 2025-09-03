<template>

  <div
    v-if="modalStore.createMedicineModal"
    class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
  >
    <!-- Modal Content -->
    <div class="bg-white rounded-lg shadow-lg w-full max-w-xl max-h-[95%] overflow-y-auto p-4 sm:p-6 relative">
      <div class="flex items-center justify-between">
        <h2 class="text-lg font-bold">Create Medicine</h2>
        <!-- Close Button -->
        <p
          class="text-gray-500 hover:text-red-500 cursor-pointer"
          @click="closeListModal"
        >
          ✕
        </p>
      </div>
      <hr class="mb-4"/>

      <form @submit.prevent="submitForm">
        <h2 class="text-lg font-bold">Medicine Form:</h2>
        <div class=" mb-4 grid grid-cols-3 gap-6">
          <div
            v-for="(column, colIndex) in chunkedForms"
            :key="'col-' + colIndex"
            class="space-y-2"
          >
            <div
              v-for="form in column"
              :key="form"
              class="flex items-center space-x-2"
            >
              <input
                type="checkbox"
                :value="form"
                v-model="form.selectedForms"
                class="form-checkbox h-5 w-5 text-blue-600 cursor-pointer"
              />
              <label class="text-gray-800">{{ form }}</label>
            </div>
          </div>
        </div>

        <div class="mb-4">
          <label for="name" class="block font-bold mb-2">Name:</label>
          <input
            id="name"
            v-model="form.name"
            type="text"
            class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Generic and branded name"
          />
        </div>

        <div class="mb-4">
          <label for="strength" class="block font-bold mb-2">Strength:</label>
          <input
            id="strength"
            v-model="form.strength"
            type="text"
            class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g. 500 mg, 10 ml"
          />
        </div>

        <div class="mb-4">
          <label for="quantity" class="block font-bold mb-2">Quantity:</label>
          <input
            id="quantity"
            v-model="form.quantity"
            type="number"
            min="1"
            class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Quantity"
          />
        </div>

        <div class="mb-4">
          <label for="minimum_qnty_stocks" class="block font-bold mb-2">Minimum Stock Level:</label>
          <input
            id="minimum_qnty_stocks"
            v-model="form.minimum_qnty_stocks"
            type="number"
            min="1"
            class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Minimum quantity before reordering"
          />
        </div>

        <div class="mb-4">
          <label for="batch" class="block font-bold mb-2">Batch:</label>
          <input
            id="batch"
            v-model="form.batch"
            type="text"
            class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Minimum quantity before reordering"
          />
        </div>

        <div class="mb-4">
          <label for="expiry_date" class="block font-bold mb-2">Expiry Date:</label>
          <input
            id="expiry_date"
            v-model="form.expiry_date"
            type="date"
            class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Minimum quantity before reordering"
          />
        </div>

        <div class="mb-4">
          <label for="supplier" class="block font-bold mb-2">Supplier:</label>
          <div class="relative w-full" ref="dropdownSupplierRef">
            <!-- Dropdown Toggle -->
            <button
              @click="isSupplierOpen = !isSupplierOpen"
              class="w-full px-4 py-2 text-left bg-white border border-gray-300 rounded shadow"
            >
              {{ selectedSupplier || 'Select an Supplier' }}
            </button>

            <!-- Dropdown Menu -->
            <div
                v-if="isSupplierOpen"
                class="absolute z-10 w-full mt-1 bg-white border rounded shadow max-h-60 overflow-auto"
              >
                <!-- Search Input -->
                <input
                  v-model="form.supplier"
                  type="text"
                  placeholder="Search..."
                  class="w-full px-3 py-2 border-b focus:outline-none"
                />

                <!-- Filtered Options -->
                <ul>
                  <li
                    v-for="option in filteredSupplierOptions"
                    :key="option"
                    @click="selectSupplierOption(option)"
                    class="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  >
                    {{ option }}
                  </li>
                  <li v-if="filteredSupplierOptions.length === 0" class="px-4 py-2 text-gray-500">
                    No results found.
                  </li>
                </ul>
            </div>
          </div>
        </div>

        <div class="mb-4">
          <label for="purchased_date" class="block font-bold mb-2">Purchased Date:</label>
          <input
            id="purchased_date"
            v-model="form.purchased_date"
            type="date"
            class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div class="mb-4">
          <label for="price" class="block font-bold mb-2">Cost Price:</label>
          <input
            id="price"
            v-model="form.price"
            type="number"
            min="1"
            class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Price"
          />
        </div>

        <div class="mb-4">
          <label for="selling_price" class="block font-bold mb-2">Selling Price:</label>
          <input
            id="selling_price"
            v-model="form.selling_price"
            type="number"
            min="1"
            class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Selling Price"
          />
        </div>

        <div class="mb-4">
          <label for="location" class="block font-bold mb-2">Location:</label>
          <div class="relative w-full" ref="dropdownLocationRef">
            <!-- Dropdown Toggle -->
            <button
              @click="isLocationOpen = !isLocationOpen"
              class="w-full px-4 py-2 text-left bg-white border border-gray-300 rounded shadow"
            >
              {{ selectedLocation || 'Select an Location' }}
            </button>

            <!-- Dropdown Menu -->
            <div
                v-if="isLocationOpen"
                class="absolute z-10 w-full mt-1 bg-white border rounded shadow max-h-60 overflow-auto"
              >
                <!-- Search Input -->
                <input
                  v-model="form.location"
                  type="text"
                  placeholder="Search..."
                  class="w-full px-3 py-2 border-b focus:outline-none"
                />

                <!-- Filtered Options -->
                <ul>
                  <li
                    v-for="option in filteredLocationOptions"
                    :key="option"
                    @click="selectLocationOption(option)"
                    class="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  >
                    {{ option }}
                  </li>
                  <li v-if="filteredLocationOptions.length === 0" class="px-4 py-2 text-gray-500">
                    No results found.
                  </li>
                </ul>
            </div>
          </div>
        </div>

        <div class="mb-6">
          <label for="usage_instruction" class="block font-bold mb-2">Usage Instruction: </label>
          <textarea
            id="usage_instruction"
            v-model="form.usage_instruction"
            rows="4"
            class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Dosage and frequency, if needed for labeling..."
          ></textarea>
        </div>

        <div class="flex items-center mt-2">
            <button class="bg-green-600 hover:bg-green-800 text-white cursor-pointer p-2 rounded">
              Submit
            </button>
            <div @click="closeListModal" class="bg-red-600 hover:bg-red-800 text-white cursor-pointer p-2 rounded ml-2">
              Close
            </div>
          </div>

      </form>
    </div>
  </div>

</template>

<script setup>
  import { ref, reactive, computed, onMounted, onBeforeUnmount } from 'vue';
  import { useModalStore } from '../../../store/modalStore';
  const modalStore = useModalStore();

  const isSupplierOpen = ref(false);
  const isLocationOpen = ref(false);
  const selectedSupplier = ref('');
  const selectedLocation = ref('');
  const dropdownSupplierRef = ref(null);
  const dropdownLocationRef = ref(null);

  const form = reactive({
    selectedForms: '',
    name: '',
    strength: '',
    quantity: 1,
    minimum_qnty_stocks: '',
    batch: '',
    expiry_date: "",
    purchased_date: "",
    price: 1,
    selling_price: 1,
    location: '',
    supplier: "",
    usage_instruction: ""
  });

  const medicineForms = [
      'Tablet',
      'Capsule',
      'Syrup',
      'Injection',
      'Cream',
      'Inhaler',
      'Patch',
      'Suppository',
      'Drops',
  ];

  const supplierOptions = [
    'Caterpillar',
    'HAAS Automation',
    'Komatsu',
    'Ingersoll Rand'
  ];

  const locationOptions = [
    'Warehouse A',
    'Warehouse B',
    'Warehouse C',
    'Warehouse D'
  ];

  const filteredSupplierOptions = computed(() => {
    return supplierOptions.filter((opt) =>
      opt.toLowerCase().includes(form.supplier.toLowerCase())
    )
  });

  const filteredLocationOptions = computed(() => {
    return locationOptions.filter((opt) =>
      opt.toLowerCase().includes(form.location.toLowerCase())
    )
  });

  const chunkedForms = computed(() => {
      const chunkSize = 5;
      const chunks = [];
      for (let i = 0; i < medicineForms.length; i += chunkSize) {
        chunks.push(medicineForms.slice(i, i + chunkSize));
      }
      return chunks;
  });

  function selectSupplierOption(option) {
    selectedSupplier.value = option;
    isSupplierOpen.value = false;
    form.supplier = '';
  }

  function selectLocationOption(option) {
    selectedLocation.value = option;
    isLocationOpen.value = false;
    form.location = '';
  }

  function closeListModal(){
    modalStore.closeModal('createMedicineModal');
    form.equipment_type = '';
  }
  
  function handleClickOutside(event) {
    if (dropdownSupplierRef.value && !dropdownSupplierRef.value.contains(event.target)) {
      isSupplierOpen.value = false;
    }
    if (dropdownLocationRef.value && !dropdownLocationRef.value.contains(event.target)) {
      isLocationOpen.value = false;
    }
  }

  onMounted(() => {
    document.addEventListener('click', handleClickOutside)
  })

  onBeforeUnmount(() => {
    document.removeEventListener('click', handleClickOutside)
  })
</script>