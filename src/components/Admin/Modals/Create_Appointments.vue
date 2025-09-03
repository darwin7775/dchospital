<template>

  <div
    v-if="modalStore.createAppointMentModal && showAppointmentList"
    class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
  >
    <!-- Modal Content -->
    <div class="bg-white rounded-lg shadow-lg w-full max-w-xl max-h-[95%] overflow-y-auto p-4 sm:p-6 relative">
      <div class="flex items-center justify-between">
        <h2 class="text-lg font-bold">Create Appointment</h2>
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
        <h2 class="text-lg font-bold">Appointment Type:</h2>
        <div class="flex flex-wrap gap-4">
          <label class="flex items-center space-x-2">
            <input
              type="radio"
              name="appointmentType"
              value="1"
              v-model="form.AppointmentType"
              class="form-radio text-blue-600 cursor-pointer"
            />
            <span>Meeting</span>
          </label>

          <label class="flex items-center space-x-2">
            <input
              type="radio"
              name="appointmentType"
              value="2"
              v-model="form.AppointmentType"
              class="form-radio text-yellow-400 cursor-pointer"
            />
            <span>Checkup</span>
          </label>

          <label class="flex items-center space-x-2">
            <input
              type="radio"
              name="appointmentType"
              value="3"
              v-model="form.AppointmentType"
              class="form-radio text-orange-500 cursor-pointer"
            />
            <span>Out of Office</span>
          </label>
        </div>

        <h2 class="text-lg font-bold mt-4">Appointment With:</h2>
        <div class="flex flex-col sm:flex-row sm:space-x-4 mb-4">
          <div class="flex-1 mb-4 sm:mb-0">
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

        <button
          type="submit"
          class="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 cursor-pointer w-full sm:w-auto"
        >
          Submit
        </button>
      </form>
    </div>
  </div>

  <div
    v-if="showAppointmentDetails"
    class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
  >
    <!-- Modal Content -->
    <div class="bg-white rounded-lg shadow-lg w-full max-w-xl max-h-screen overflow-y-auto p-4 sm:p-6 relative">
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
</template>

<script setup>
  import { ref, reactive } from 'vue';
  import { useModalStore } from '../../../store/modalStore';
  const modalStore = useModalStore();

  const showAppointmentList = ref(true);
  const showAppointmentDetails = ref(false);
  const form = reactive({
    first_name: "",
    last_name: "",
    datetime:"",
    remarks: "",
    AppointmentType: "",
  });

  function closeListModal(){
    modalStore.closeModal('createAppointMentModal');
    showAppointmentList.value = true;
    form.AppointmentType = '';
  }

  function viewAppointmentDetails(){
    showAppointmentList.value = false;
    showAppointmentDetails.value = true;
  }

  function closeViewDetailsModal(){
    showAppointmentList.value = true;
    showAppointmentDetails.value = false;
  }
</script>