<template>

  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ">
    <div class="flex justify-between items-center bg-white rounded-lg shadow p-4 hover:bg-blue-600 cursor-pointer text-red-600 hover:text-white"
      @click="modalStore.openModal('pendingAppointmentModal')"
    >
      
      <div>
        <h3 class="font-bold text-sm">Pendings:</h3>
        <div class="bg-gray-500 rounded-md animate-pulse h-7" v-if="isLoadingPendings"></div>
        <p class="sm:text-2xl lg:text-2xl md:text-lg font-medium" v-else>7</p>
      </div>
      <div class="">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-10">
          <path stroke-linecap="round" stroke-linejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
        </svg>
      </div>
    </div>
    <div class="flex justify-between items-center bg-white rounded-lg shadow p-4 hover:bg-blue-600 cursor-pointer text-blue-600 hover:text-white"
      @click="modalStore.openModal('createAppointMentModal')"
    >
      <div>
        <h3 class="font-bold text-sm">Create Appointment </h3>
      </div>
      <div class="">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-10">
          <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m3.75 9v6m3-3H9m1.5-12H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
        </svg>
      </div>
    </div>
  </div>
        
  <div class="flex justify-end space-x-0">
    <div class="relative group">
      <button
        :class="`${typeOfView == 1?'bg-blue-800':'bg-blue-500'} px-4 py-2 bg-blue-500 text-white rounded-l-2xl hover:bg-blue-600 cursor-pointer`"
        @click="tabularView"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
          <path stroke-linecap="round" stroke-linejoin="round" d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 0 1-1.125-1.125M3.375 19.5h7.5c.621 0 1.125-.504 1.125-1.125m-9.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-7.5A1.125 1.125 0 0 1 12 18.375m9.75-12.75c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125m19.5 0v1.5c0 .621-.504 1.125-1.125 1.125M2.25 5.625v1.5c0 .621.504 1.125 1.125 1.125m0 0h17.25m-17.25 0h7.5c.621 0 1.125.504 1.125 1.125M3.375 8.25c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125m17.25-3.75h-7.5c-.621 0-1.125.504-1.125 1.125m8.625-1.125c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-17.25 0h7.5m-7.5 0c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125M12 10.875v-1.5m0 1.5c0 .621-.504 1.125-1.125 1.125M12 10.875c0 .621.504 1.125 1.125 1.125m-2.25 0c.621 0 1.125.504 1.125 1.125M13.125 12h7.5m-7.5 0c-.621 0-1.125.504-1.125 1.125M20.625 12c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-17.25 0h7.5M12 14.625v-1.5m0 1.5c0 .621-.504 1.125-1.125 1.125M12 14.625c0 .621.504 1.125 1.125 1.125m-2.25 0c.621 0 1.125.504 1.125 1.125m0 1.5v-1.5m0 0c0-.621.504-1.125 1.125-1.125m0 0h7.5" />
        </svg>
      </button>
      <!-- Tooltip -->
      <div
        class="absolute bottom-full mb-2 left-1/2 -translate-x-1/2
               opacity-0 group-hover:opacity-100
               bg-gray-800 text-white text-xs rounded py-1 px-2
               pointer-events-none transition-opacity duration-200 whitespace-nowrap"
      >
        Tabular View
      </div>
    </div>

    <div class="relative group">
      <button
      :class="`${typeOfView == 2?'bg-blue-800':'bg-blue-500'} px-4 py-2 bg-blue-500 text-white rounded-r-2xl hover:bg-blue-600 cursor-pointer`"
      @click="typeOfView = 2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5m-9-6h.008v.008H12v-.008ZM12 15h.008v.008H12V15Zm0 2.25h.008v.008H12v-.008ZM9.75 15h.008v.008H9.75V15Zm0 2.25h.008v.008H9.75v-.008ZM7.5 15h.008v.008H7.5V15Zm0 2.25h.008v.008H7.5v-.008Zm6.75-4.5h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V15Zm0 2.25h.008v.008h-.008v-.008Zm2.25-4.5h.008v.008H16.5v-.008Zm0 2.25h.008v.008H16.5V15Z" />
        </svg>
      </button>
      <!-- Tooltip -->
      <div
        class="absolute bottom-full mb-2 left-1/2 -translate-x-1/2
               opacity-0 group-hover:opacity-100
               bg-gray-800 text-white text-xs rounded py-1 px-2
               pointer-events-none transition-opacity duration-200 whitespace-nowrap"
      >
        Calendar View
      </div>
    </div>
  </div>

  <div :class="`${typeOfView == 1? 'block':'hidden'} overflow-x-auto`">
    <div class="lg:p-7 p-4 bg-white">
      <div class="mb-4 flex justify-between items-center">
        <input
          v-model="searchTerm"
          type="text"
          placeholder="Search appointments..."
          class="border px-4 py-2 rounded w-full sm:w-1/3"
        />
      </div>

      <div class="w-full overflow-x-auto">
        <table class="min-w-full table-auto border">
          <thead class="bg-gray-100 text-left">
            <tr>
              <th class="px-4 py-2 border">Description</th>
              <th class="px-4 py-2 border">Date and Time</th>
              <th class="px-4 py-2  sm:block hidden">Type</th>
              <th class="px-4 py-2 border"></th>
            </tr>
          </thead>
          <tbody v-if="isLoadingAppointmentTabular">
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
              <td class="px-4 py-2 border">{{ item.description }}</td>
              <td class="px-4 py-2 border">{{ item.datetime }}</td>
              <td class="px-4 py-2 hidden sm:table-cell border">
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
                    'font-bold block sm:hidden'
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
  </div>

  <div :class="`${typeOfView == 2?'block':'hidden'} grid grid-cols-3 gap-4`">
    <div class="lg:col-span-1 col-span-3 gap-4 p-4">
        <h2 class="text-lg font-semibold">Appointments</h2>
        <hr class="mb-3"/>
        <div class="bg-white rounded-lg shadow p-4 mb-3">
          <h3 class="font-bold text-black text-lg">Legend:</h3>
          <p class="text-lg font-medium text-yellow-600 flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                class="h-6 w-6 text-yellow-600"
              >
                <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
              </svg>
            Meeting
          </p>
          <p class="text-lg font-medium text-green-600 flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                class="h-6 w-6 text-green-600"
              >
                <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
              </svg>
            Checkup
          </p>
          <!-- <p class="text-lg font-medium text-blue-600 flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                class="h-6 w-6 text-blue-600"
              >
                <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
              </svg>
            Leave
          </p> -->
          <p class="text-lg font-medium text-red-600 flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                class="h-6 w-6 text-red-600"
              >
                <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
              </svg>
            Out of Office
          </p>
        </div>
        <div v-if="isLoadingAppointmentPanels">
          <div class="bg-gray-500 rounded-md animate-pulse h-10 my-3"></div>
          <div class="bg-gray-500 rounded-md animate-pulse h-10 my-3"></div>
          <div class="bg-gray-500 rounded-md animate-pulse h-10 my-3"></div>
        </div>
        <div v-else class="space-y-2 max-h-96 overflow-y-auto scroll-smooth bg-white p-2">
          <div class="relative group">
            <div class="fc-task bg-green-600 text-white p-2 rounded cursor-pointer font-bold" @click="showModal = true">
              <p>Darwin Coyos knee checkup</p>
              <p class="text-sm">July 7, 2025 (10:30 AM)</p>
            </div>
            <!-- Tooltip Below -->
            <div class="absolute top-full left-1/2 transform -translate-x-1/2 mt-2
                        bg-gray-800 text-white text-xs rounded px-2 py-1
                        opacity-0 group-hover:opacity-100 transition-opacity
                        pointer-events-none whitespace-nowrap z-10">
              View information
            </div>
          </div>
          <div class="relative group">
            <div class="fc-task bg-yellow-600 text-white p-2 rounded cursor-pointer">
              <p>Meeting with Mr. Coyos</p>
              <p class="text-sm">July 21, 2025 (10:30 AM)</p>
            </div>
            <!-- Tooltip ABOVE -->
            <div class="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2
                        bg-gray-800 text-white text-xs rounded px-2 py-1
                        opacity-0 group-hover:opacity-100 transition-opacity
                        pointer-events-none whitespace-nowrap z-10">
              View Information
            </div>
          </div>
          <div class="relative group">
            <div class="fc-task bg-red-600 text-white p-2 rounded cursor-pointer">
              <p>Meeting with Mr. Coyos</p>
              <p class="text-sm">July 28, 2025 (12:00 PM)</p>
            </div>
            <!-- Tooltip ABOVE -->
            <div class="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2
                        bg-gray-800 text-white text-xs rounded px-2 py-1
                        opacity-0 group-hover:opacity-100 transition-opacity
                        pointer-events-none whitespace-nowrap z-10">
              View Information
            </div>
          </div>
          <!-- <div class="relative group">
            <div class="fc-task bg-blue-600 text-white p-2 rounded cursor-pointer">
              <p>Leave</p>
              <p class="text-sm">July 25, 2025</p>
            </div>
            <div class="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2
                        bg-gray-800 text-white text-xs rounded px-2 py-1
                        opacity-0 group-hover:opacity-100 transition-opacity
                        pointer-events-none whitespace-nowrap z-10">
              View Information
            </div>
          </div> -->
        
        </div>
    </div>
    <div v-if="isLoadingAppointmentCalendar" class="lg:col-span-2 col-span-3 gap-4 p-4 md:block hidden bg-white bg-opacity-80">
      <div class="flex items-center justify-center min-h-96">
        <div class="flex flex-col items-center space-y-4 ">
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

    </div>
    <div v-else class="lg:col-span-2 col-span-3 gap-4 p-4 md:block hidden bg-white">
      <FullCalendar :options="calendarOptions" />
    </div>
  </div>

  <!-- Modal Overlay -->
  <div
    v-if="showModal"
    class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
  >
    <!-- Modal Content -->
    <div class="bg-white rounded-lg shadow-lg w-[55%] p-6 relative">
      <div class="flex items-center">
        <h2 class="text-lg font-bold">Appointment Information</h2>
        <!-- Close Button -->
        <p
          class="absolute top-6 right-6 text-gray-500 hover:text-red-500 cursor-pointer"
          @click="showModal = false"
        >
          ✕
        </p>
      </div>
      <hr class="mb-4"/>
      <p><span class="font-bold">Description:</span> This is Darwin Coyos' knee checkup details.</p>
      <p><span class="font-bold">Date and Time:</span> July 7, 2025 (10:30 AM)</p>
      <p class="mt-7"><span class="font-bold">Prepared By:</span> Jhara</p>
      <p class="mt-1 text-lg text-green-600">(Completed)</p>
      <div class="flex items-center mt-2">
        <button @click="confirmAction()" class="bg-blue-600 hover:bg-blue-800 text-white cursor-pointer p-2 rounded">
          Change
        </button>
        <button @click="showModal = false" class="bg-red-600 hover:bg-red-800 text-white cursor-pointer p-2 rounded ml-2">
          Cancel
        </button>
      </div>
    </div>
  </div>

  <Pending_Appointments_Modal/>
  <Create_Appointments_Modal/>
        <!-- Example table -->
        <!-- <div class="bg-white rounded-lg shadow p-6">
          <h2 class="text-lg font-semibold text-gray-800 mb-4">Recent Appointments</h2>
          <div class="overflow-x-auto">
            <table class="w-full table-auto">
              <thead>
                <tr class="bg-gray-100 text-gray-700 text-left">
                  <th class="px-4 py-2">Patient</th>
                  <th class="px-4 py-2">Date</th>
                  <th class="px-4 py-2">Doctor</th>
                  <th class="px-4 py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b hover:bg-gray-50">
                  <td class="px-4 py-2">John Doe</td>
                  <td class="px-4 py-2">June 10, 2025</td>
                  <td class="px-4 py-2">Dr. Smith</td>
                  <td class="px-4 py-2 text-green-600 font-semibold">Confirmed</td>
                </tr>
                <tr class="border-b hover:bg-gray-50">
                  <td class="px-4 py-2">Jane Smith</td>
                  <td class="px-4 py-2">June 11, 2025</td>
                  <td class="px-4 py-2">Dr. Adams</td>
                  <td class="px-4 py-2 text-yellow-600 font-semibold">Pending</td>
                </tr>
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-2">Ali Khan</td>
                  <td class="px-4 py-2">June 12, 2025</td>
                  <td class="px-4 py-2">Dr. Lee</td>
                  <td class="px-4 py-2 text-red-500 font-semibold">Canceled</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div> -->
  <!--Dragable-->
  <!-- <div class="p-6 bg-gray-100 min-h-screen">
    <div class="grid grid-cols-7 gap-4">
      <div
        v-for="day in days"
        :key="day.id"
        class="bg-white rounded shadow p-4"
      >
        <h2 class="font-semibold text-lg mb-2">{{ day.name }}</h2>
        <Draggable
          v-model="day.events"
          :group="{ name: 'events', pull: true, put: true }"
          item-key="id"
          ghost-class="drag-ghost"
          class="space-y-2 min-h-[80px]"
        >
          <template #item="{ element }">
            <div class="bg-blue-100 p-2 rounded cursor-move">
              {{ element.title }}
            </div>
          </template>
        </Draggable>
      </div>
    </div>
  </div> -->

</template>
<style scoped>
  .fc-header-toolbar {
    padding: 0.25rem 0.5rem;
    font-size: 0.9rem;
  }

  .fc-header-toolbar .fc-button {
    height: 2.5rem;
    font-size: 0.85rem;
    padding: 0.3rem 0.6rem;
  }
</style>
<script setup>
  import { ref, onMounted, computed, onUnmounted} from 'vue';
  import FullCalendar from '@fullcalendar/vue3';
  import dayGridPlugin from '@fullcalendar/daygrid';
  import timeGridPlugin from '@fullcalendar/timegrid';
  import interactionPlugin, { Draggable } from '@fullcalendar/interaction';
  import Swal from 'sweetalert2';
  import { useModalStore } from '../../store/modalStore.js';
  import Pending_Appointments_Modal from './Modals/Pending_Appointments.vue';
  import Create_Appointments_Modal from './Modals/Create_Appointments.vue';

  const searchTerm = ref('');
  const currentPage = ref(1);
  const itemsPerPage = 5;
// const search = ref('');
// const open = ref(false);
// const dropdownRef = ref(null);
  const modalStore = useModalStore();
  const showModal = ref(false);
  const dummyData = ref([]);
  const typeOfView = ref(2);

  const isLoadingPendings = ref(true);
  const isLoadingAppointmentPanels = ref(true);
  const isLoadingAppointmentCalendar = ref(true);
  const isLoadingAppointmentTabular = ref(true);
  const calendarOptions = ref({
    plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
    initialView: 'dayGridMonth',
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'dayGridMonth,timeGridWeek,timeGridDay',
    },
    editable: true, // Allow dragging/resizing events
    droppable: true, // Allow external items to be dropped
    events: [
      {
        id: '1',
        title: 'Darwin Coyos knee checkup',
        start: "2025-07-07",
        backgroundColor: '#16a34a', 
        borderColor: '#16a34a',
      },
      {
        id: '2',
        title: 'Meeting with Mr. Coyos',
        start: "2025-07-21",
        backgroundColor: '#ca8a04',
        borderColor: '#ca8a04',
      },
      {
        id: '3',
        title: 'Meeting with Mr. Coyos',
        start: "2025-07-28",
        backgroundColor: '#dc2626',
        borderColor: '#dc2626',
      },
      // {
      //   id: '4',
      //   title: 'Leave',
      //   start: "2025-07-25",
      //   backgroundColor: '#2563eb',
      //   borderColor: '#2563eb',
      // },
    ],
    eventReceive(info) {
      alert(`Dropped "${info.event.title}" on ${info.event.startStr}`)
    },
    eventDrop(info) {
      alert(`Moved "${info.event.title}" to ${info.event.startStr}`)
    },
    eventResize(info) {
      alert(`Resized "${info.event.title}"`)
    },
  })

  // const filteredOptions = computed(() =>
  //   options.filter(o => o.toLowerCase().includes(search.value.toLowerCase()))
  // );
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
  );

  dummyData.value = [
      { description: 'Darwin Coyos knee checkup', datetime: 'July 7, 2025 10:30 AM', typeID:'1' },
      { description: 'Meeting with Mr. Coyos', datetime: 'July 21, 2025 10:30 AM', typeID:'2' },
      { description: 'Meeting with Mr. Coyos', datetime: 'July 28, 2025 12:00 PM', typeID:'3' },
      // { description: 'Leave', datetime: 'July 25, 2025', typeID:'4' }
  ];

  function confirmAction() {
    Swal.fire({
      title: 'Are you sure?',
      text: "Do you really want to proceed?",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes',
      cancelButtonText: 'No',
      confirmButtonColor: '#16a34a', // Tailwind green-600
      cancelButtonColor: '#dc2626'   // Tailwind red-600
    }).then((result) => {
      if (result.isConfirmed) {
        // User clicked "Yes"
        Swal.fire('Confirmed!', 'Your action was successful.', 'success');
      } 
      // else {
      //   // User clicked "No" or dismissed
      //   Swal.fire('Cancelled', 'No changes were made.', 'info');
      // }
    });
  }
  
  function goToPage(page) {
    if (page >= 1 && page <= totalPages.value) {
      currentPage.value = page
    }
  }
  function closeListModal(){
    modalStore.closeModal('pendingAppointmentModal');
    showAppointmentList.value = true;
  }
  function tabularView(){
    typeOfView.value = 1;
    setTimeout(() => {
      isLoadingAppointmentTabular.value = false;
    }, 3000) ;
  }
  // function handleClickOutside(event) {
  //   if (dropdownRef.value && !dropdownRef.value.contains(event.target)) {
  //     open.value = false
  //   }
  // }

  // function selectOption(option) {
  //   search.value = option
  //   open.value = false
  // }
  onMounted(() => {
    // new Draggable(document.getElementById('external-tasks'), {
    //   itemSelector: '.fc-task',
    //   eventData(el) {
    //     return {
    //       title: el.innerText,
    //       duration: '02:00',
    //     }
    //   },
    // });
    setTimeout(() => {
      isLoadingPendings.value = false;
      isLoadingAppointmentPanels.value = false;
      isLoadingAppointmentCalendar.value = false;
    }, 3000) ;
    //  document.addEventListener('click', handleClickOutside);
  });
  onUnmounted(() => {
    // document.removeEventListener('click', handleClickOutside);
  })
</script>