<template>

  <div
    v-if="modalStore.pendingAppointmentModal && showAppointmentList"
    class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
  >
    <!-- Modal Content -->
    <div class="bg-white rounded-lg shadow-lg w-full max-w-[95%] max-h-[95%] overflow-y-auto p-4 sm:p-6 relative">
      <div class="flex items-center">
        <h2 class="text-lg font-bold">Pending Appointment List</h2>
        <!-- Close Button -->
        <p
          class="absolute top-6 right-6 text-gray-500 hover:text-red-500 cursor-pointer"
          @click="closeListModal"
        >
          ✕
        </p>
      </div>
      <hr class="mb-4"/>
        <div class="mb-4 flex justify-between items-center">
          <input
            v-model="searchTerm"
            type="text"
            placeholder="Search appointments..."
            class="border px-4 py-2 rounded w-full sm:w-1/3"
          />
        </div>

        <table class="min-w-full table-auto border">
          <thead class="bg-gray-100 text-left">
            <tr>
              <th class="px-4 py-2 border">Description</th>
              <th class="px-4 py-2 border">Date and Time</th>
              <th class="px-4 py-2 border">Type</th>
              <th class="px-4 py-2 border"></th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(item, index) in paginatedData"
              :key="index"
              class="hover:bg-gray-50"
            >
              <td class="px-4 py-2 border">{{ item.description }}</td>
              <td class="px-4 py-2 border">{{ item.datetime }}</td>
              <td class="px-4 py-2 border">
                <span
                  :class="[
                    item.typeID == 1
                      ? 'text-green-600'
                      : item.typeID == 2
                      ? 'text-yellow-600'
                      : item.typeID == 3
                      ? 'text-red-600'
                      : item.typeID == 4
                      ? 'text-blue-600'
                      : '',
                    'font-bold'
                  ]"
                >
                  ({{
                    item.typeID == 1
                      ? 'Checkup'
                      : item.typeID == 2
                      ? 'Meeting'
                      : item.typeID == 3
                      ? 'Out of Office'
                      : item.typeID == 4
                      ? 'Leave'
                      : ''
                  }})
                </span>
              </td>
              <td class="px-4 py-2 border flex justify-center items-center space-x-2">
                <!-- View Button -->
                <div class="relative group">
                  <button
                    class="cursor-pointer hover:text-blue-600"
                    @click="viewAppointmentDetails"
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
                    @click="updateAppointmentDetails"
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
              </td>
            </tr>
            <tr v-if="paginatedData.length === 0">
              <td colspan="4" class="text-center text-gray-500 py-4">No results found.</td>
            </tr>
          </tbody>
        </table>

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

  <div
    v-if="showAppointmentDetails"
    class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
  >
    <!-- Modal Content -->
    <div class="bg-white rounded-lg shadow-lg w-[50%] p-6 relative">
      <p><span class="font-bold">Description:</span> This is Darwin Coyos' knee checkup details.</p>
      <p><span class="font-bold">Date and Time:</span> August 7, 2025 (10:30 AM)</p>
      <p class="mt-7"><span class="font-bold">Prepared By:</span> Jhara</p>
      <p class="mt-1 text-lg text-green-600">(Checkup)</p>
      <div class="flex items-center mt-2">
        <button class="bg-green-600 hover:bg-green-800 text-white cursor-pointer p-2 rounded">
          Confirm
        </button>
        <button @click="closeViewDetailsModal" class="bg-red-600 hover:bg-red-800 text-white cursor-pointer p-2 rounded ml-2">
          Close
        </button>
      </div>
    </div>
  </div>

  <div
    v-if="showAppointmentUpdate"
    class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
  >
    <!-- Modal Content -->
    <div class="bg-white rounded-lg shadow-lg w-full max-w-[95%] max-h-[95%] overflow-y-auto p-4 sm:p-6 relative">
        <form @submit.prevent="submitForm" class="">
          <h2 class="text-lg font-bold">Appointment Type:</h2>
          <div class="flex space-x-6">
            <label class="flex items-center space-x-2">
              <input
                type="radio"
                name="fruit"
                value="1"
                v-model="form.AppointmentType"
                class="form-radio text-blue-600"
              />
              <span>Meeting</span>
            </label>

            <label class="flex items-center space-x-2">
              <input
                type="radio"
                name="fruit"
                value="2"
                v-model="form.AppointmentType"
                class="form-radio text-yellow-400"
              />
              <span>Checkup</span>
            </label>

            <label class="flex items-center space-x-2">
              <input
                type="radio"
                name="fruit"
                value="3"
                v-model="form.AppointmentType"
                class="form-radio text-orange-500"
              />
              <span>Out of Office</span>
            </label>
          </div>

          <h2 class="text-lg font-bold mt-2">Appointment With:</h2>
          <div class="mb-4 flex space-x-4">
            <div class="flex-1">
              <label for="firstName" class="block font-bold mb-2">First Name:</label>
              <input
                id="firstName"
                v-model="form.first_name"
                type="text"
                class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="First Name"
                required
              />
            </div>

            <div class="flex-1">
              <label for="lastName" class="block font-bold mb-2">Last Name:</label>
              <input
                id="lastName"
                v-model="form.last_name"
                type="text"
                class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Last Name"
                required
              />
            </div>
          </div>

          <div class="mb-4">
            <label for="datetime" class="block font-bold mb-2">Select Date and Time</label>
            <input
              id="datetime"
              v-model="form.datetime"
              type="datetime-local"
              class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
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
              Update
            </button>
            <div @click="closeUpdateDetailsModal" class="bg-red-600 hover:bg-red-800 text-white cursor-pointer p-2 rounded ml-2">
              Close
            </div>
          </div>
        </form>
    </div>
  </div>
</template>

<script setup>
  import { ref, reactive, computed } from 'vue';
  import { useModalStore } from '../../../store/modalStore';
  const modalStore = useModalStore();
  const dummyData = ref([]);
  const form = reactive({
    first_name: "Darwin",
    last_name: "Coyos",
    datetime:"2025-07-22T22:30",
    remarks: "Knee Checkup",
    AppointmentType: "2"
  });
  const showAppointmentList = ref(true);
  const showAppointmentDetails = ref(false);
  const showAppointmentUpdate = ref(false);
  const searchTerm = ref('');
  const currentPage = ref(1);
  const itemsPerPage = 5;

  // Filtered data based on search
  const filteredData = computed(() => {
    return dummyData.value.filter(item =>
      item.description.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
      item.datetime.toLowerCase().includes(searchTerm.value.toLowerCase())
    )
  })

  // Paginated data
  const paginatedData = computed(() => {
    const start = (currentPage.value - 1) * itemsPerPage
    return filteredData.value.slice(start, start + itemsPerPage)
  })

  const totalPages = computed(() =>
    Math.ceil(filteredData.value.length / itemsPerPage)
  )

  dummyData.value = [
      { description: 'Darwin Coyos knee checkup', datetime: 'August 7, 2025 10:30 AM', typeID:'1' },
      { description: 'Meeting with Mr. Coyos', datetime: 'July 21, 2025 10:30 AM', typeID:'2' },
      { description: 'Meeting with Mr. Coyos', datetime: 'July 28, 2025 12:00 PM', typeID:'3' },
      { description: 'Meeting with Mr. Coyos', datetime: 'July 28, 2025 12:00 PM', typeID:'3' },
      { description: 'Meeting with Mr. Coyos', datetime: 'July 28, 2025 12:00 PM', typeID:'3' },
      { description: 'Meeting with Mr. Coyos', datetime: 'July 28, 2025 12:00 PM', typeID:'3' },
      { description: 'Meeting with Mr. Coyos', datetime: 'July 28, 2025 12:00 PM', typeID:'3' },
      { description: 'Meeting with Mr. Coyos', datetime: 'July 28, 2025 12:00 PM', typeID:'3' },
      // { description: 'Leave', datetime: 'July 25, 2025', typeID:'4' }
  ];

  function goToPage(page) {
    if (page >= 1 && page <= totalPages.value) {
      currentPage.value = page
    }
  }
  function closeListModal(){
    modalStore.closeModal('pendingAppointmentModal');
    showAppointmentList.value = true;
  }

  function viewAppointmentDetails(){
    showAppointmentList.value = false;
    showAppointmentUpdate.value = false;
    showAppointmentDetails.value = true;
  }
  
  function updateAppointmentDetails(){
    showAppointmentList.value = false;
    showAppointmentUpdate.value = true;
    showAppointmentDetails.value = false;
  }

  function closeViewDetailsModal(){
    showAppointmentList.value = true;
    showAppointmentDetails.value = false;
    showAppointmentUpdate.value = false;
  }

  function closeUpdateDetailsModal(){
    showAppointmentList.value = true;
    showAppointmentDetails.value = false;
    showAppointmentUpdate.value = false;
    clearUpdateForm();
  }

  function clearUpdateForm(){
    form.first_name = "";
    form.last_name = "";
    form.datetime = "";
    form.remarks = "";
    form.AppointmentType = "";
  }
</script>