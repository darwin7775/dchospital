<template>
  <div class="flex min-h-screen bg-gray-100">
    <!-- Overlay for mobile when sidebar is open -->
    <div
      v-if="sidebarOpen"
      class="fixed inset-0  bg-opacity-50 z-30 lg:hidden"
      @click="sidebarOpen = false"
    ></div>

    <!-- Sidebar -->
    <aside
      :class="[
        'fixed z-40 inset-y-0 left-0 w-64 bg-white shadow-md transform transition-transform duration-300 ease-in-out',
        sidebarOpen ? 'translate-x-0' : '-translate-x-full',
        'lg:translate-x-0 lg:relative lg:z-auto'
      ]"
    >
      <!-- Close button (mobile only) -->
      <div class="flex justify-between items-center px-4 py-3 border-b lg:hidden">
        <h2 class="text-lg font-semibold text-blue-700">DC Hospital</h2>
        <button @click="sidebarOpen = false" class="text-gray-600 hover:text-red-500 cursor-pointer">
          ✕
        </button>
      </div>

      <!-- Navigation -->
      <nav class="mt-6 space-y-2 px-4">
        <h2 v-if="sidebarOpen == false" class="text-lg font-semibold text-blue-700">DC Hospital</h2>
        <hr v-if="sidebarOpen == false" />
        <!-- <router-link 
                  v-for="item in navigation" 
                  :key="item.name" 
                  :to="item.to" 
                  :class="[$route.name === item.to.name ? 'bg-indigo-700 text-white' : 'text-indigo-500 hover:bg-indigo-700 hover:text-white', 'block px-4 py-2 rounded font-medium']" 
                  :aria-current="$route.name === item.to.name ? 'page' : undefined">
                  {{ item.name }} 
        </router-link> -->
        <div v-for="item in navigation" :key="item.name">
          <div v-if="item.children">
            <!-- Dropdown header -->
            <div class="flex items-center justify-between px-4 py-2 font-medium text-indigo-500 hover:bg-indigo-700 hover:text-white cursor-pointer rounded"
              @click="toggleDropdown(item.name)">
              {{ item.name }}
              <ChevronDownIcon
                class="w-5 h-5 transform transition-transform duration-200"
                :class="openDropdown === item.name ? 'rotate-180' : 'rotate-0'"
              />
            </div>

            <!-- Dropdown items -->
            <div v-if="openDropdown === item.name" class="ml-4 space-y-1">
              <router-link
                v-for="child in item.children"
                :key="child.name"
                :to="child.to"
                :class="[
                  $route.name === child.to.name
                    ? 'bg-indigo-700 text-white'
                    : 'text-indigo-500 hover:bg-indigo-700 hover:text-white',
                  'block px-4 py-2 rounded font-medium mt-2'
                ]"
                :aria-current="$route.name === child.to.name ? 'page' : undefined"
              >
                {{ child.name }}
              </router-link>
            </div>
          </div>

          <!-- Regular navigation item -->
          <router-link
            v-else
            :to="item.to"
            :class="[
              $route.name === item.to.name
                ? 'bg-indigo-700 text-white'
                : 'text-indigo-500 hover:bg-indigo-700 hover:text-white',
              'block px-4 py-2 rounded font-medium'
            ]"
            :aria-current="$route.name === item.to.name ? 'page' : undefined"
          >
            {{ item.name }}
          </router-link>
        </div>
        <p @click="logout()" class="block px-4 py-2 rounded hover:bg-indigo-700 hover:text-white text-indigo-500 font-medium cursor-pointer">Logout</p>
        <!-- <a href="#" class="block px-4 py-2 rounded hover:bg-blue-100 text-gray-700 font-medium">Dashboard</a>
        <a href="#" class="block px-4 py-2 rounded hover:bg-blue-100 text-gray-700 font-medium">Patients</a>
        <a href="#" class="block px-4 py-2 rounded hover:bg-blue-100 text-gray-700 font-medium">Appointments</a>
        <a href="#" class="block px-4 py-2 rounded hover:bg-blue-100 text-gray-700 font-medium">Reports</a>
        <a href="#" class="block px-4 py-2 rounded hover:bg-blue-100 text-gray-700 font-medium">Settings</a> -->
      </nav>
    </aside>

    <!-- Main Content -->
    <div class="flex-1 flex flex-col">
      <!-- Topbar -->
      <header class="flex items-center justify-between bg-white shadow px-6 py-4">
        <button
          @click="sidebarOpen = true"
          class="text-gray-600 lg:hidden"
        >
          <!-- Hamburger icon -->
          <svg class="w-6 h-6 cursor-pointer" fill="none" stroke="currentColor" stroke-width="2"
               viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
        </button>
        <h1 class="text-xl font-semibold text-gray-800">{{ $route.name  }}</h1>
      </header>

      <!-- Page Content -->
      <main class="p-6 space-y-6">
        <RouterView/>
      </main>
    </div>
  </div>
    <!-- <RouterView/> -->
</template>

<script setup>
    import { ref } from 'vue';
    import router from "../../router.js";
    import { ChevronDownIcon } from '@heroicons/vue/24/solid';

    const sidebarOpen = ref(false);
    const openDropdown = ref(null);

    const navigation = [
      { name: 'Dashboard', to: { name: 'Dashboard' } },
      { name: 'Appointments', to: { name: 'Appointments' } },
      {
        name: 'Inventory',
        children: [
          { name: 'Equipments', to: { name: 'Equipments' } },
          { name: 'Medicines', to: { name: 'Medicines' } },
        ],
      },
      { name: 'Report', to: { name: 'Report' } },
      { name: 'POS', to: { name: 'POS' } },
    ];

    function toggleDropdown(name) {
      openDropdown.value = openDropdown.value === name ? null : name
    }
    function logout(){
        router.push({name: 'Login'})
    }
</script>