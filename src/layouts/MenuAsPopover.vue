<template>
  <div class="relative">
    <button @click="toggleMenu"
      class="flex items-center justify-center w-8 h-8 rounded-full  focus:outline-none transition-transform duration-300 "
      :class="{ 'transform rotate-180': isOpen } ">
      <i class="mdi mdi-cog-outline text-xl"></i>
    </button>

    <div v-if="isOpen"
      class="absolute bottom-full mb-2 flex flex-col items-center space-y-2 transition-all duration-300">

      <button @click="logout"
        class="flex items-center justify-center w-8 h-8 rounded-full bg-red-300 text-white hover:bg-red-600 transition-colors duration-200 group relative">
        <i class="mdi mdi-power text-sm"></i>
        <span
          class="absolute left-full ml-2 py-1 px-2 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Cerrar sesión
        </span>
      </button>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue';
import { useStore } from 'vuex'; // Importar Vuex

export default {
  setup() {
    const isOpen = ref(false);
    const store = useStore(); // Obtener el estado global de Vuex
    const colorSelect = store.state.color;
    const toggleMenu = () => {
      isOpen.value = !isOpen.value;
    };

    const logout = () => {
        localStorage.clear();
        location.reload();
    };

    return {
      isOpen,
      toggleMenu,
      logout,
      colorSelect
    };
  }
}
</script>
