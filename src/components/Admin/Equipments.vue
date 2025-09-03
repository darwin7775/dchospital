<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ">

    <div class="flex justify-between items-center bg-white rounded-lg shadow p-4 hover:bg-blue-600 cursor-pointer text-blue-600 hover:text-white"
    >
      <div>
        <h3 class="font-bold text-sm">Total of Equipments: </h3>
        <div class="bg-gray-500 rounded-md animate-pulse h-7" v-if="isLoadingTotalEquip"></div>
        <p class="text-2xl font-medium" v-else>21</p>
      </div>
      <div class="">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z" />
        </svg>
      </div>
    </div>

    <div class="flex justify-between items-center bg-white rounded-lg shadow p-4 hover:bg-blue-600 cursor-pointer text-green-600 hover:text-white"
    >
      <div>
        <h3 class="font-bold text-sm">Request Equipments: </h3>
        <div class="bg-gray-500 rounded-md animate-pulse h-7" v-if="isLoadingTotalEquip"></div>
        <p class="text-2xl font-medium" v-else>7</p>
      </div>
      <div class="">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
          <path stroke-linecap="round" stroke-linejoin="round" d="M10.125 2.25h-4.5c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125v-9M10.125 2.25h.375a9 9 0 0 1 9 9v.375M10.125 2.25A3.375 3.375 0 0 1 13.5 5.625v1.5c0 .621.504 1.125 1.125 1.125h1.5a3.375 3.375 0 0 1 3.375 3.375M9 15l2.25 2.25L15 12" />
        </svg>
      </div>
    </div>

    <div class="flex justify-between items-center bg-white rounded-lg shadow p-4 hover:bg-blue-600 cursor-pointer text-cyan-600 hover:text-white"
    >
      <div>
        <h3 class="font-bold text-sm">For Replacement Equipments: </h3>
        <div class="bg-gray-500 rounded-md animate-pulse h-7" v-if="isLoadingTotalEquip"></div>
        <p class="text-2xl font-medium" v-else>7</p>
      </div>
      <div class="">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
          <path stroke-linecap="round" stroke-linejoin="round" d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 0 0 4.486-6.336l-3.276 3.277a3.004 3.004 0 0 1-2.25-2.25l3.276-3.276a4.5 4.5 0 0 0-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437 1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008Z" />
        </svg>
      </div>
    </div>

    <div class="flex justify-between items-center bg-white rounded-lg shadow p-4 hover:bg-blue-600 cursor-pointer text-yellow-600 hover:text-white"
    >
      <div>
        <h3 class="font-bold text-sm">Ordered Equipments: </h3>
        <div class="bg-gray-500 rounded-md animate-pulse h-7" v-if="isLoadingTotalEquip"></div>
        <p class="text-2xl font-medium" v-else>7</p>
      </div>
      <div class="">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
          <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
        </svg>
      </div>
    </div>

    <div class="flex justify-between items-center bg-white rounded-lg shadow p-4 hover:bg-blue-600 cursor-pointer text-blue-600 hover:text-white"
      @click="modalStore.openModal('createEquipmentModal')"
    >
        <div>
          <h3 class="font-bold text-sm">Add New Equipment:</h3>
        </div>
        <div class="">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-10">
            <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m3.75 9v6m3-3H9m1.5-12H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
          </svg>
        </div>
      </div>
  </div>

  <div class="lg:p-7 p-4 bg-white overflow-x-auto w-80 md:w-full">
    <div class="mb-4 flex justify-between items-center">
      <input
        v-model="searchTerm"
        type="text"
        placeholder="Search equipment..."
        class="border px-4 py-2 rounded w-full sm:w-1/3"
      />
    </div>

    <div class="w-full overflow-x-auto">
      <table class="min-w-full table-auto border">
        <thead class="bg-gray-100 text-left">
          <tr>
            <th class="px-4 py-2 border">Name</th>
            <th class="px-4 py-2 border">Serial No.</th>
            <th class="px-4 py-2  sm:block hidden">Status</th>
            <th class="px-4 py-2 border"></th>
          </tr>
        </thead>
        <tbody v-if="isLoadingEquipmentTabular">
          <tr v-for="n in 3" :key="n">
              <td class="px-4 py-2 border">
                <div class="h-4 bg-gray-300 rounded animate-pulse w-3/4"></div>
              </td>
              <td class="px-4 py-2 border">
                <div class="h-4 bg-gray-300 rounded animate-pulse w-2/3"></div>
              </td>
              <td class="px-4 py-2 hidden sm:table-cell border">
                <div class="h-4 bg-gray-300 rounded animate-pulse w-1/2"></div>
              </td>
              <td class="px-4 py-2 border">
                <div class="flex space-x-2 justify-center">
                  <div class="h-6 w-6 bg-gray-300 rounded-full animate-pulse"></div>
                  <div class="h-6 w-6 bg-gray-300 rounded-full animate-pulse"></div>
                </div>
              </td>
            </tr>
        </tbody>
        <tbody v-else>
          <tr
            v-for="(item, index) in paginatedData"
            :key="index"
            class="hover:bg-gray-50"
          >
            <td class="px-4 py-2 border">{{ item.name }}</td>
            <td class="px-4 py-2 border">{{ item.serial_no }}</td>
            <td class="px-4 py-2 hidden sm:table-cell border">
              <span
                :class="[
                  item.statusID == 1
                    ? 'text-green-600'
                    : item.statusID == 2
                    ? 'text-cyan-600'
                    : item.statusID == 3
                    ? 'text-yellow-600'
                    : '',
                  'font-bold'
                ]"
              >
                ({{
                  item.statusID == 1
                    ? 'Requested'
                    : item.statusID == 2
                    ? 'For Replacement'
                    : item.statusID == 3
                    ? 'Ordered'
                    : ''
                }})
              </span>
            </td>
            <td class="px-4 py-2 border">
              <span
                :class="[
                  item.statusID == 1
                    ? 'text-green-600'
                    : item.statusID == 2
                    ? 'text-cyan-600'
                    : item.statusID == 3
                    ? 'text-yellow-600'
                    : '',
                  'font-bold block sm:hidden'
                ]"
              >
                ({{
                  item.statusID == 1
                    ? 'Requested'
                    : item.statusID == 2
                    ? 'For Replacement'
                    : item.statusID == 3
                    ? 'Ordered'
                    : ''
                }})
              </span>
              <div class="flex justify-center items-center space-x-2">
                <!-- View Button -->
                <div class="relative group">
                  <button
                    class="cursor-pointer hover:text-blue-600"
                    @click="showModal = true"
                  >
                    <svg class="size-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                      stroke-width="1.5" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round"
                        d="m15.75 15.75-2.489-2.489m0 0a3.375 3.375 0 1 0-4.773-4.773 3.375 3.375 0 0 0 4.774 4.774ZM21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                    </svg>
                  </button>
                  <div class="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 bg-gray-800 text-white text-xs rounded py-1 px-2 pointer-events-none transition-opacity duration-200 whitespace-nowrap">
                    View Details
                  </div>
                </div>

                <!-- Edit Button -->
                <div class="relative group">
                  <button
                    class="cursor-pointer hover:text-green-600"
                    @click="editEquipmentModal = true"
                  >
                    <svg class="size-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                      stroke-width="1.5" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round"
                        d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                    </svg>
                  </button>
                  <div class="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 bg-gray-800 text-white text-xs rounded py-1 px-2 pointer-events-none transition-opacity duration-200 whitespace-nowrap">
                    Edit Details
                  </div>
                </div>
              </div>
            </td>
          </tr>
          <tr v-if="paginatedData.length === 0">
            <td colspan="4" class="text-center text-gray-500 py-4">No results found.</td>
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

  <div
    v-if="showModal"
    class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
  >
<!-- Modal Content -->
    <div class="bg-white rounded-lg shadow-lg w-[55%] p-6 relative">
      <div class="flex items-center">
        <h2 class="text-lg font-bold">Equipment Details</h2>
        <!-- Close Button -->
        <p
          class="absolute top-6 right-6 text-gray-500 hover:text-red-500 cursor-pointer"
          @click="showModal = false"
        >
          ✕
        </p>
      </div>
      <hr class="mb-4"/>
      <p><span class="font-bold">Machine Name:</span> X-Ray machine</p>
      <p><span class="font-bold">Model:</span> DarwinXXX</p>
      <p><span class="font-bold">Serial No:</span> DarwinXXX</p>
      <p><span class="font-bold">Manufacturer:</span> DarwinXXX</p>
      <p><span class="font-bold">Purchased Date:</span> DarwinXXX</p>
      <p><span class="font-bold">Location:</span> DarwinXXX</p>
      <p><span class="font-bold">Remarks:</span> DarwinXXX</p>
      <p><span class="font-bold mt-2">Documents:</span></p>
      <ul class="list-disc ml-6">
        <li>
          <span class="font-bold">Quotation</span> - 
          <a class="cursor-pointer text-blue-700 underline">sample.xxx</a>
        </li>
      </ul>
      <p class="mt-7"><span class="font-bold">Prepared By:</span> Jhara</p>
      <p class="mt-1 text-lg text-green-600">(Requested)</p>
      <!-- <div class="flex items-center mt-2">
        <button @click="showModal = false" class="bg-red-600 hover:bg-red-800 text-white cursor-pointer p-2 rounded ml-2">
          Close
        </button>
      </div> -->
    </div>
  </div>

  <div
    v-if="editEquipmentModal"
    class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
  >
    <!-- Modal Content -->
    <div class="bg-white rounded-lg shadow-lg w-full max-w-xl max-h-[95%] overflow-y-auto p-4 sm:p-6 relative">
      <div class="flex items-center justify-between">
        <h2 class="text-lg font-bold">Update Equipment Details</h2>
        <!-- Close Button -->
        <p
          class="text-gray-500 hover:text-red-500 cursor-pointer"
          @click="editEquipmentModal = false"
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
            v-model="form.name"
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
            <div  @click="editEquipmentModal = false" class="bg-red-600 hover:bg-red-800 text-white cursor-pointer p-2 rounded ml-2">
              Close
            </div>
          </div>

      </form>
    </div>
  </div>

  <Create_Equipment_Modal/>
</template>

<script setup>
  import { ref, onMounted, computed, onUnmounted, reactive} from 'vue';
  import { useModalStore } from '../../store/modalStore.js';
  import Create_Equipment_Modal from './Modals/Create_Equipments.vue';

  const searchTerm = ref('');
  const currentPage = ref(1);
  const dummyData = ref([]);
  const itemsPerPage = 5;
  const showModal = ref(false);
  const modalStore = useModalStore();

  const editEquipmentModal = ref(false);
  const isOpen = ref(false);
  const selected = ref('');
  const searchQuery = ref('');
  const dropdownRef = ref(null);
  const isLoadingTotalEquip = ref(true);
  const isLoadingEquipmentTabular = ref(true);

  const options = [
    'Caterpillar',
    'HAAS Automation',
    'Komatsu',
    'Ingersoll Rand'
  ];

  const form = reactive({
    model: 'CAT 320D',
    serial_no: 'HX329842',
    name: 'X-Ray machine',
    purchased_date: '2025-01-01',
    location: 'Workshop Floor',
    remarks: 'Request',
    equipment_type: 1,
    file:null
  });

  // File input handler
  const handleFileUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      form.file = file;
    }
  }

  function selectOption(option) {
    selected.value = option;
    isOpen.value = false;
    searchQuery.value = '';
  }

  const filteredOptions = computed(() => {
    return options.filter((opt) =>
      opt.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  });

  const filteredData = computed(() => {
    return dummyData.value.filter(item =>
      item.name.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
      item.serial_no.toLowerCase().includes(searchTerm.value.toLowerCase())
    )
  });

  const paginatedData = computed(() => {
    const start = (currentPage.value - 1) * itemsPerPage
    return filteredData.value.slice(start, start + itemsPerPage)
  });

  const totalPages = computed(() =>
    Math.ceil(filteredData.value.length / itemsPerPage)
  );

  dummyData.value = [
      { name: 'X-Ray machine', serial_no: 'HX329842', statusID:'1' },
      { name: 'Microscope', serial_no: 'CN832749', statusID:'2' },
      { name: 'Printers', serial_no: 'FL347182', statusID:'3' }
  ];

  function goToPage(page) {
    if (page >= 1 && page <= totalPages.value) {
      currentPage.value = page
    }
  }

  onMounted(() => {
    setTimeout(() => {
      isLoadingTotalEquip.value = false;
      isLoadingEquipmentTabular.value = false;
    }, 3000) ;
  });
</script>