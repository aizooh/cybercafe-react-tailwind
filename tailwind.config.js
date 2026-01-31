/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cafe-red': '#dc2626',
        'cafe-black': '#000000',
        'cafe-white': '#ffffff',
      },
    },
  },
  plugins: [],
}
