/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        // Pulled from the Vamika Digital logo
        brand: {
          DEFAULT: '#F7941E', // logo orange
          dark: '#e07d05',
          light: '#ffb24d',
          soft: '#fef3e5',
        },
        charcoal: {
          DEFAULT: '#333333', // logo charcoal
          900: '#242424',
          800: '#2d2d2d',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
      },
      container: {
        center: true,
        padding: '1.25rem',
        screens: { '2xl': '1140px' },
      },
    },
  },
  plugins: [],
};
