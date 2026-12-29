const warmNeutral = { 50:'#f4f1eb', 100:'#e9e3d9', 200:'#d8cec0', 300:'#c3b39e', 400:'#a89479', 500:'#8e7a61', 600:'#74634d', 700:'#5d503e', 800:'#493f33', 900:'#352f28', 950:'#221e19' };
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        orange: { 50:'#f8f2e8', 100:'#eee1cd', 200:'#e1cba8', 300:'#d5b98d', 400:'#c4a477', 500:'#a78655', 600:'#87683c', 700:'#705431', 800:'#5b442c', 900:'#493726', 950:'#2c2117' },
        blue: warmNeutral,
        purple: warmNeutral,
        indigo: warmNeutral,
        cyan: warmNeutral,
        brand: {
          navy: 'rgb(var(--brand-navy, 27 29 30) / <alpha-value>)',
          navyLight: 'rgb(var(--brand-navy-light, 42 44 44) / <alpha-value>)',
          orange: 'rgb(var(--brand-accent, 196 164 119) / <alpha-value>)',
          orangeHover: 'rgb(var(--brand-accent-hover, 215 184 140) / <alpha-value>)',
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
