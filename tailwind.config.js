/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        dark: '#0a2420',
        'dark-2': '#0f3028',
        teal: {
          DEFAULT: '#1D9E75',
          light: '#5DCAA5',
          pale: '#e1f5ee',
          deep: '#085041',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
