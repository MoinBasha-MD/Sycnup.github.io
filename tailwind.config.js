/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
                50: '#faf5ff',
                100: '#f3e8ff',
                200: '#e9d5ff',
                300: '#d8b4fe',
                400: '#c084fc',
                500: '#a855f7',
                600: '#9333ea',
                700: '#7e22ce',
                800: '#6b21a8',
                900: '#581c87',
                950: '#3b0764',
              },
              ink: {
                50: '#f8f7fc',
                100: '#f1eef9',
                200: '#e2dcf3',
                300: '#c9bfe8',
                400: '#a89ad6',
                500: '#7f6cb8',
                600: '#5f4d99',
                700: '#463a75',
                800: '#2e2650',
                900: '#1b1633',
                950: '#100d21',
              }
            },
            fontFamily: {
              sans: ['Inter', 'sans-serif'],
              display: ['Sora', 'Inter', 'sans-serif'],
            },
    },
  },
  plugins: [],
}
