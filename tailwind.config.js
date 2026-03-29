/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'heading': ['"Bree Serif"', 'serif'],
        'body': ['Ubuntu', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
