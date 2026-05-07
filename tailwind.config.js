/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1a56db',
          dark: '#1e429f',
        },
        accent: '#f59e0b',
        success: '#059669',
        danger: '#dc2626',
        warning: '#d97706',
        'plate-yellow': '#FFD700',
      },
    },
  },
  plugins: [],
}
