/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [ // Aquí se tiene que especificar la ruta de los archivos donde se utilizará Tailwind CSS
    './src/**/*.{vue,js,ts,jsx,tsx}',
    './public/index.html',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

