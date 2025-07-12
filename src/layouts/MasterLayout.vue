<template>
<v-card class="h-screen">
  <v-layout class="h-full">
            <v-navigation-drawer v-model="drawer" :rail="rail" permanent @click="rail = false" :color="selectedColor"
                class="border-2 border-sky-800 flex flex-col h-screen relative">
                <div class="p-2 py-8 flex items-center justify-center">
                    <img :src="selectedLogo" class="{'rounded-md w-[13rem] logo': true, 'bg-white p-2 rounded-md': !isPNG}" />
                </div>

                <div class="flex-1 overflow-y-auto mb-10 pb-10">
                    <SidebarLayout :itemsNavegation="filteredItems" :rail="rail" />
                </div>

                <div class="absolute bottom-0 w-full">
                    <HeaderLayout :rail="rail" :avatarPath="avatarPath" @action-rail="rail = !rail" />
                </div>
            </v-navigation-drawer>

            <v-main class="flex-grow bg-slate-100 overflow-y-auto">
                <v-app-bar v-if="isMobile" :color="$store.state.color" density="compact">
                    <v-app-bar-nav-icon @click="toggleDrawer"></v-app-bar-nav-icon>
                    <v-toolbar-title>{{ pageTitle }}</v-toolbar-title>
                </v-app-bar>
                <section class="overflow-y-auto section_main pl-2 pr-2">
                    <router-view />
                </section>
            </v-main>
        </v-layout>
    </v-card>
</template>

<script>
import HeaderLayout from "./HeaderLayout.vue";
import SidebarLayout from './SidebarLayout.vue';
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue';
import { useRoute } from 'vue-router';
import store from "@/store";

export default {
  components: {
    HeaderLayout,
    SidebarLayout
  },

  computed: {
    selectedLogo() {
      return store.state.logo;
    },
    selectedColor() {
      return store.state.color;
    },
    isPNG() {
      return this.selectedLogo.endsWith('.png');
    }
  },

  setup() {
    const route = useRoute();
    const drawer = ref(true);
    const rail = ref(false);
    const isMobile = ref(false);
    const isTablet = ref(false);
    const pageTitle = ref('Dashboard');

    const ItemsNavegation = ref([
      {
        icon: "mdi-view-dashboard",
        title: "Dashboard",
        value: "admin-dashboard",
        to: "/admin/dashboard",
        children: []
      },
      {
        icon: "mdi-book-open-page-variant",
        title: "Reservaciones (Admin)",
        value: "admin-books",
        to: "/admin/books",
        children: []
      },
      {
        icon: "mdi-calendar",
        title: "Mis Reservaciones",
        value: "customer-books",
        to: "/customer/books",
        children: []
      },
      {
        icon: "mdi-credit-card",
        title: "Mis Pagos",
        value: "customer-payments",
        to: "/customer/payments",
        children: []
      },
      {
        icon: "mdi-bed",
        title: "Habitaciones",
        value: "admin-rooms",
        to: "/admin/rooms",
        children: []
      },
      {
        icon: "mdi-account-group",
        title: "Clientes",
        value: "admin-customers",
        to: "/admin/customers",
        children: []
      },
      {
        icon: "mdi-credit-card",
        title: "Historial de Pagos",
        value: "admin-payments",
        to: "/admin/payments",
        children: []
      }
    ]);

    const filteredItems = computed(() => {
    const role = store.state.role;
    if (role === 'ADMIN') {
      return ItemsNavegation.value.filter(item =>
      item.to.startsWith('/admin/')
    );
    } else if (role === 'CUSTOMER') {
      return ItemsNavegation.value.filter(item =>
      item.to.startsWith('/customer/')
    );
    } else {
      return [];
    }   
  });

    const updatePageTitle = () => {
      const currentRoute = route.path.split('/').pop();
      for (const item of ItemsNavegation.value) {
        if (item.to === currentRoute) {
          pageTitle.value = item.title;
          return;
        }
      }
      pageTitle.value = 'Dashboard';
    };

    const handleResize = () => {
      const width = window.innerWidth;
      isMobile.value = width < 768;
      isTablet.value = width >= 768 && width < 1250;

      if (isMobile.value) {
        drawer.value = false;
        rail.value = false;
      } else if (isTablet.value) {
        drawer.value = true;
        rail.value = true;
      } else {
        drawer.value = true;
        rail.value = false;
      }
    };

    const toggleDrawer = () => {
      drawer.value = !drawer.value;
    };

    watch(() => route.path, updatePageTitle);

    onMounted(() => {
      console.log("Rol cargado: ", store.state.role);
      handleResize();
      window.addEventListener("resize", handleResize);
      updatePageTitle();
    });

    onBeforeUnmount(() => {
      window.removeEventListener("resize", handleResize);
    });

    return {
      drawer,
      rail,
      isMobile,
      pageTitle,
      filteredItems,
      toggleDrawer
    };
  }
};
</script>
