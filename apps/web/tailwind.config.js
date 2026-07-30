
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        malva: '#8D6679',
        'malva-esc': '#5f4453',
        nude: '#CBBCA5',
        ouro: '#C9A94E',
      },
      fontFamily: {
        sans: ['Jost', 'sans-serif'],
        serif: ['Montserrat', 'serif'],
      }
    },
  },
  plugins: [],
}