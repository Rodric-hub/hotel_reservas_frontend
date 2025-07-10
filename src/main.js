import { createApp } from 'vue'
import App from './App.vue'
import './index.css'
import router from './router'
import store from './store'
import vuetify from './plugins/vuetify'
import { loadFonts } from './plugins/webfontloader'

loadFonts()

store.dispatch('initializeStateFromLocalStorage');

createApp(App)
  .use(router)
  .use(store)
  .use(vuetify)
  .mount('#app')
