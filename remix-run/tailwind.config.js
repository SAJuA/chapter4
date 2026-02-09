/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        industrial: {
          900: '#071627', // deep navy background
          800: '#0f1f2b', // card surface
          600: '#0b3a47'
        },
        primary: {
          DEFAULT: '#06b6d4',
          600: '#04a4b5'
        },
        accent: {
          DEFAULT: '#ff7a59'
        }
      }
    },
  },
  plugins: [],
}