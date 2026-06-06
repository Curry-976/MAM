/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0F1B3D',
          deep: '#0A1230',
          soft: '#1A2A5C',
        },
        yellow: {
          DEFAULT: '#FFD93D',
          deep: '#F5C518',
        },
        cream: '#FFF8E7',
        paper: '#FAF7F0',
        ink: '#0A0A0A',
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        script: ['Instrument Serif', 'serif'],
      },
    },
  },
  plugins: [],
}
