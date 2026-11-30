/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    screens: { tablet: '640px', desktop: '1025px' },
    extend: { colors: { emeraldBrand: '#059669', ink: '#183b32', canvas: '#fafaf6' } },
  },
  plugins: [],
};
