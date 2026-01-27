/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          900: '#0a0a0a',  // bg-primary (main background)
          800: '#141414',  // bg-secondary (cards)
          700: '#1a1a1a',  // bg-tertiary (input, assistant bubbles)
          600: '#1f1f1f',  // bg-active
          500: '#2a2a2a',  // border-subtle
          400: '#3a3a3a',  // border-input
        }
      }
    },
  },
  plugins: [],
}
