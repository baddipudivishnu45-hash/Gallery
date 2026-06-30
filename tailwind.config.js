/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FAF5EE',
        parchment: '#F0E6D3',
        warmBrown: '#7C5C3A',
        mutedGold: '#C9A84C',
        inkBlack: '#1C1410',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'polaroid-warm': '0 4px 24px rgba(28, 20, 16, 0.18)',
        'polaroid-warm-hover': '0 16px 48px rgba(28, 20, 16, 0.28)',
      }
    },
  },
  plugins: [],
}
