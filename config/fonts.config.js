/**
 * Конфигурация шрифтов для проекта
 * Используется для подключения Google Fonts и настройки font-family
 */

export const fonts = {
  // Основной шрифт для UI и текста
  sans: {
    family: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
    weights: [300, 400, 500, 600],
    googleFont: 'Inter:wght@300;400;500;600',
  },
  
  // Шрифт для заголовков
  serif: {
    family: ['Playfair Display', 'Georgia', 'Times New Roman', 'serif'],
    weights: [400, 500, 600],
    styles: ['normal', 'italic'],
    googleFont: 'Playfair+Display:ital,wght@0,400;0,500;0,600;1,400',
  },
  
  // Декоративный шрифт
  lugrasimo: {
    family: ['Lugrasimo', 'Playfair Display', 'Georgia', 'serif'],
    weights: [400],
    googleFont: 'Lugrasimo',
  },
  
  // Декоративный шрифт для hero секций
  decorative: {
    family: ['Cinzel Decorative', 'Playfair Display', 'Georgia', 'serif'],
    weights: [400, 700, 900],
    googleFont: 'Cinzel+Decorative:wght@400;700;900',
  },
};

/**
 * Генерирует HTML ссылки для подключения Google Fonts
 */
export const getGoogleFontsLink = () => {
  const fontsList = [
    fonts.sans.googleFont,
    fonts.serif.googleFont,
    fonts.lugrasimo.googleFont,
    fonts.decorative.googleFont,
  ].join('&family=');
  
  return `https://fonts.googleapis.com/css2?family=${fontsList}&display=swap`;
};

/**
 * Preconnect ссылки для оптимизации загрузки
 */
export const googleFontsPreconnect = [
  'https://fonts.googleapis.com',
  'https://fonts.gstatic.com',
];
