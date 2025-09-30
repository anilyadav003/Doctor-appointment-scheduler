// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // మీ React ఫైల్స్ ని స్కాన్ చేయమని చెప్పే ముఖ్యమైన లైన్
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}