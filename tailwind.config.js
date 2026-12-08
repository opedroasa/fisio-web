/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        fundo: '#0B0B0C',
        superficie: '#151517',
        borda: '#26262A',
        dourado: { DEFAULT: '#C9A24A', claro: '#E3C27A', escuro: '#9C7A2E' },
        creme: '#F5F3EE',
        suave: '#A8A49B',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Oswald', 'Impact', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
