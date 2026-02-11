/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        // ADD THIS LINE BELOW:
        'leora': ['Cinzel', 'serif'], 
      },
      colors: {
        'leora-black': '#0a0a0a',
        'leora-gold': '#D4AF37',
      },
    },
  },
  plugins: [],
}
