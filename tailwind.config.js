/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#FBBF24', // Yellow - Energy
          DEFAULT: '#F59E0B',
          dark: '#B45309',
        },
        secondary: {
          light: '#60A5FA', // Blue - Science
          DEFAULT: '#3B82F6',
          dark: '#1D4ED8',
        },
        neutral: {
          clean: '#FFFFFF',
          dark: '#111827',
        }
      },
      animation: {
        'bounce-slow': 'bounce 3s linear infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'gradient': 'gradient 8s linear infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center'
          },
        },
      }
    },
  },
  plugins: [],
}
