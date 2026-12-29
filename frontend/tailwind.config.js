const gold = { 50:'#faf5e9', 100:'#f0e5cc', 200:'#e4d1a8', 300:'#d9bc83', 400:'#cca966', 500:'#ad8a4c', 600:'#8d6d37', 700:'#70552d', 800:'#554124', 900:'#3d301e', 950:'#292115' };
const charcoal = { 50:'#f3f2ef', 100:'#e8e5df', 200:'#d5d0c7', 300:'#b7afa2', 400:'#998f80', 500:'#786e61', 600:'#5e554a', 700:'#484139', 800:'#35312c', 900:'#272521', 950:'#1b1b19' };
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        orange: gold,
        blue: charcoal,
        purple: charcoal,
        cyan: charcoal,
        indigo: charcoal,
        brand: {
          navy: 'rgb(var(--brand-navy, 30 31 30) / <alpha-value>)',
          navyLight: 'rgb(var(--brand-navy-light, 46 46 42) / <alpha-value>)',
          orange: 'rgb(var(--brand-accent, 204 169 102) / <alpha-value>)',
          orangeHover: 'rgb(var(--brand-accent-hover, 222 191 129) / <alpha-value>)',
          lightGrey: '#F5F6F8',
          darkText: '#252D3A',
          border: '#E2E8F0',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
