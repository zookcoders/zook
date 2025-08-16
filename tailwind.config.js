/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: '1rem',
      margin: '15px'

    },
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'], // Google Fonts orqali ulanadigan font
        inter: ['Inter', 'sans-serif'],  // qo‘shimcha variant
        bitcout: ["Bitcount Prop Double", 'system-ui']
      },
    },
  },
  plugins: [],
}
