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
          blue: {
            DEFAULT: '#008AE5',
            light: '#C1E1FF',
            dark: '#0071DB',
            bright: '#00ADFF',
          },
          dark: {
            DEFAULT: '#003B57',
            deep: '#001D2C',
            gray: 'rgba(20, 74, 109, 0.6)',
            text: '#144A6D',
          }
        }
      },
      fontFamily: {
        sans: ['Nunito Sans', 'sans-serif'],
        display: ['Bricolage Grotesque', 'sans-serif'],
      },
      animation: {
        'scroll': 'scroll 40s linear infinite',
      },
      keyframes: {
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      }
    },
  },
  plugins: [],
}
