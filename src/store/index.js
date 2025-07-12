import { createStore } from 'vuex';

const localStorageKey = "hotel-api-key-auth";

export default createStore({
  state: {
    isAuthenticated: false,
    token: "",
    role: "",
    username: "",
    color: "#3f51b5",
    // logo: require('@/assets/login/logo-hotel.png')
    logo: require('@/assets/login/logo-fondo.jpeg')
  },
  getters: {
    isAuthenticated: state => state.isAuthenticated,
    isAdmin: state => state.role === 'ADMIN',
    isCustomer: state => state.role === 'CUSTOMER'
  },
  mutations: {
    setToken(state, value) {
      state.token = value;
      localStorage.setItem(localStorageKey, JSON.stringify(state));
    },
    setRole(state, value) {
      state.role = value;
      localStorage.setItem(localStorageKey, JSON.stringify(state));
    },
    setIsAuthenticated(state, value) {
      state.isAuthenticated = value;
      localStorage.setItem(localStorageKey, JSON.stringify(state));
    },
    setUsername(state, value) {
      state.username = value;
      localStorage.setItem(localStorageKey, JSON.stringify(state));
    },
    setNotificationViewers(state, value) {
      state.notificationViewers = value;
      localStorage.setItem(localStorageKey, JSON.stringify(state));
    },
    setAuthentication(state, status) {
      state.isAuthenticated = status;
    },
    initializeStateFromLocalStorage(state) {
      const storedState = localStorage.getItem(localStorageKey);
      if (storedState) {
        Object.assign(state, JSON.parse(storedState));
      }
    },
  },
  actions: {
    initializeStateFromLocalStorage({ commit }) {
      commit("initializeStateFromLocalStorage");
    }
  }
});