/**
 * Пример конфигурации Tailwind CSS для Next.js
 * Скопируйте этот файл в корень вашего Next.js проекта как tailwind.config.ts
 * и адаптируйте под вашу структуру проекта
 */

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    // Добавьте путь к компонентам из gold-repo, если используете напрямую
    // '../gold-repo/components/**/*.{js,ts,jsx,tsx}',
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
      },
      // Отступы, breakpoints и другие настройки из основного config
    },
  },
  plugins: [],
}
