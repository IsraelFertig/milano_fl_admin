/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef5ff',
          100: '#d9e8ff',
          200: '#b3d0ff',
          300: '#85b3ff',
          400: '#5993ff',
          500: '#2f73ff',
          600: '#1d58db',
          700: '#1644aa',
          800: '#11357f',
          900: '#0e2b66'
        }
      },
      boxShadow: {
        soft: '0 10px 30px rgba(0,0,0,0.06)'
      }
    },
  },
  plugins: [],
}
