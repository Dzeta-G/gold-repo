/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './components/**/*.{js,ts,jsx,tsx}',
    './styles/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      // Шрифты
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'Times New Roman', 'serif'],
        lugrasimo: ['Lugrasimo', 'Playfair Display', 'Georgia', 'serif'],
        decorative: ['Cinzel Decorative', 'Playfair Display', 'Georgia', 'serif'],
      },
      // Цвета (из design tokens)
      colors: {
        // Stone palette (основная палитра)
        stone: {
          50: '#fafaf9',
          100: '#f5f5f4',
          200: '#e7e5e4',
          300: '#d6d3d1',
          400: '#a8a29e',
          500: '#78716c',
          600: '#57534e',
          700: '#44403c',
          800: '#292524',
          900: '#1c1917',
          950: '#0c0a09',
        },
        // Дополнительные цвета можно добавить здесь
      },
      // Отступы (spacing)
      spacing: {
        // Кастомные отступы при необходимости
      },
      // Border radius
      borderRadius: {
        // Кастомные радиусы при необходимости
      },
      // Shadows
      boxShadow: {
        // Кастомные тени при необходимости
      },
      // Breakpoints (уже есть в Tailwind по умолчанию)
      screens: {
        'xs': '475px',
        // sm: '640px',
        // md: '768px',
        // lg: '1024px',
        // xl: '1280px',
        // '2xl': '1536px',
      },
    },
  },
  plugins: [],
}
