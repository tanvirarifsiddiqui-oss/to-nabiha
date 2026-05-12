/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        sans: ['Inter', 'Poppins', 'system-ui', 'sans-serif'],
      },
      colors: {
        midnight: '#0f0b14',
        plum: '#15111c',
        velvet: '#1a1423',
        blush: '#f8d7da',
        rose: '#ff8fb1',
        orchid: '#c084fc',
      },
      boxShadow: {
        glow: '0 24px 80px rgba(255, 143, 177, 0.16)',
        portrait: '0 28px 90px rgba(0, 0, 0, 0.46)',
      },
    },
  },
  plugins: [],
};
