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
          orange: '#FF6036',
          orangeDark: '#E04A22',
          black: '#151515',
          grayDark: '#232323',
          grayMuted: '#626262',
          grayLight: '#717171',
          border: '#E4E4E4',
          bgLight: '#F7F7F7',
          peach: '#FFF6F3',
          peachBorder: '#FFDDD4'
        }
      },
      fontFamily: {
        sans: ['Roboto', 'system-ui', '-apple-system', 'sans-serif'],
      },
      keyframes: {
        'marquee-left': {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-right': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        'rotate-glow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        }
      },
      animation: {
        'marquee-left': 'marquee-left 32s linear infinite',
        'marquee-right': 'marquee-right 32s linear infinite',
        'rotate-glow': 'rotate-glow 12s linear infinite',
      }
    },
  },
  plugins: [],
}
