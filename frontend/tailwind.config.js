/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: 'rgb(var(--brand-navy, 16 29 53) / <alpha-value>)',
          navyLight: 'rgb(var(--brand-navy-light, 25 43 70) / <alpha-value>)',
          orange: 'rgb(var(--brand-accent, 255 122 0) / <alpha-value>)',
          orangeHover: 'rgb(var(--brand-accent-hover, 224 108 0) / <alpha-value>)',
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
