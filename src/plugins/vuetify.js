// Styles
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles';
import { aliases, mdi } from 'vuetify/iconsets/mdi';


// Vuetify
import { createVuetify } from 'vuetify'

const vuetify = createVuetify({
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: { mdi },
  },
  theme: {
    defaultTheme: 'customTheme',
    themes: {
      customTheme: {
        dark: false,
        colors: {
          primary: '#3f51b5',
          secondary: '#649cf4',
          accent: '#ccdcfc',
          background: '#fcfdfd',
        },
      },
    },
  },
});

export default vuetify;
