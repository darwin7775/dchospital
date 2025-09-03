<template>

  <div
    v-if="modalStore.createEquipmentModal"
    class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
  >
    <!-- Modal Content -->
    <div class="bg-white rounded-lg shadow-lg w-full max-w-xl max-h-[95%] overflow-y-auto p-4 sm:p-6 relative">
      <div class="flex items-center justify-between">
        <h2 class="text-lg font-bold">Create Equipment</h2>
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
        <h2 class="text-lg font-bold">Type:</h2>
        <div class="flex flex-wrap gap-4 mb-4">
          <label class="flex items-center space-x-2">
            <input
              type="radio"
              name="equipment_type"
              value="1"
              v-model="form.equipment_type"
              class="form-radio text-blue-600 cursor-pointer"
            />
            <span>Request</span>
          </label>

          <label class="flex items-center space-x-2">
            <input
              type="radio"
              name="equipment_type"
              value="2"
              v-model="form.equipment_type"
              class="form-radio text-yellow-400 cursor-pointer"
            />
            <span>For Replacement</span>
          </label>

          <label class="flex items-center space-x-2">
            <input
              type="radio"
              name="equipment_type"
              value="3"
              v-model="form.equipment_type"
              class="form-radio text-orange-500 cursor-pointer"
            />
            <span>Ordered</span>
          </label>

          <label class="flex items-center space-x-2">
            <input
              type="radio"
              name="equipment_type"
              value="0"
              v-model="form.equipment_type"
              class="form-radio text-orange-500 cursor-pointer"
            />
            <span>None</span>
          </label>
        </div>

        <div class="mb-4">
          <label for="model" class="block font-bold mb-2">Model:</label>
          <input
            id="model"
            v-model="form.model"
            type="text"
            class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Model"
          />
        </div>

        <div class="mb-4">
          <label for="serial_no" class="block font-bold mb-2">Serial No:</label>
          <input
            id="serial_no"
            v-model="form.serial_no"
            type="text"
            class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Serial No"
          />
        </div>

        <div class="mb-4">
          <label for="name" class="block font-bold mb-2">Name:</label>
          <input
            id="name"
            v-model="form.first_name"
            type="text"
            class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Name"
            required
          />
        </div>

        <div class="mb-4">
          <label for="datetime" class="block font-bold mb-2">Manufacturer:</label>
          <div class="relative w-full" ref="dropdownRef">
            <!-- Dropdown Toggle -->
            <button
              @click="isOpen = !isOpen"
              class="w-full px-4 py-2 text-left bg-white border border-gray-300 rounded shadow"
            >
              {{ selected || 'Select an Manufacturer' }}
            </button>

            <!-- Dropdown Menu -->
            <div
                v-if="isOpen"
                class="absolute z-10 w-full mt-1 bg-white border rounded shadow max-h-60 overflow-auto"
              >
                <!-- Search Input -->
                <input
                  v-model="searchQuery"
                  type="text"
                  placeholder="Search..."
                  class="w-full px-3 py-2 border-b focus:outline-none"
                />

                <!-- Filtered Options -->
                <ul>
                  <li
                    v-for="option in filteredOptions"
                    :key="option"
                    @click="selectOption(option)"
                    class="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  >
                    {{ option }}
                  </li>
                  <li v-if="filteredOptions.length === 0" class="px-4 py-2 text-gray-500">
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
          <label for="location" class="block font-bold mb-2">Location:</label>
          <input
            id="location"
            v-model="form.location"
            type="text"
            class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Location"
            required
          />
        </div>

        <div class="mb-4">
          <label for="file" class="block font-bold mb-2">Upload File:</label>
          <input
            id="file"
            type="file"
            @change="handleFileUpload"
            class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div class="mb-6">
          <label for="remarks" class="block font-bold mb-2">Remarks</label>
          <textarea
            id="remarks"
            v-model="form.remarks"
            rows="4"
            class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Remarks..."
            required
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

  const isOpen = ref(false);
  const selected = ref('');
  const searchQuery = ref('');
  const dropdownRef = ref(null);

  const form = reactive({
    model: '',
    serial_no: '',
    first_name: '',
    purchased_date: '',
    location: '',
    remarks: '',
    equipment_type: "",
    file:null
  });

  const options = [
    'Caterpillar',
    'HAAS Automation',
    'Komatsu',
    'Ingersoll Rand'
  ]

  const filteredOptions = computed(() => {
    return options.filter((opt) =>
      opt.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  });

  // File input handler
  const handleFileUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      form.file = file
    }
  }

  function selectOption(option) {
    selected.value = option;
    isOpen.value = false;
    searchQuery.value = '';
  }

  function closeListModal(){
    modalStore.closeModal('createEquipmentModal');
    form.equipment_type = '';
  }
  
  function handleClickOutside(event) {
    if (dropdownRef.value && !dropdownRef.value.contains(event.target)) {
      isOpen.value = false
    }
  }

  onMounted(() => {
    document.addEventListener('click', handleClickOutside)
  })

  onBeforeUnmount(() => {
    document.removeEventListener('click', handleClickOutside)
  })
</script>