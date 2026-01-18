/**
 * Design Tokens: Цвета
 * Поддержка светлой и темной темы
 */

export const colors = {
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
  
  // Семантические цвета для светлой темы
  light: {
    background: {
      primary: '#fafaf9',      // stone-50
      secondary: '#f5f5f4',    // stone-100
      tertiary: '#ffffff',      // white
    },
    text: {
      primary: '#1c1917',      // stone-900
      secondary: '#57534e',    // stone-600
      tertiary: '#78716c',     // stone-500
      muted: '#a8a29e',        // stone-400
    },
    border: {
      default: '#e7e5e4',      // stone-200
      hover: '#d6d3d1',        // stone-300
    },
  },
  
  // Семантические цвета для темной темы
  dark: {
    background: {
      primary: '#0c0a09',      // stone-950
      secondary: '#1c1917',    // stone-900
      tertiary: '#292524',     // stone-800
    },
    text: {
      primary: '#f5f5f4',      // stone-100
      secondary: '#a8a29e',    // stone-400
      tertiary: '#78716c',     // stone-500
      muted: '#57534e',        // stone-600
    },
    border: {
      default: '#292524',      // stone-800
      hover: '#44403c',        // stone-700
    },
  },
};

/**
 * Получить цвет для текущей темы
 * @param {string} theme - 'light' | 'dark'
 * @param {string} category - 'background' | 'text' | 'border'
 * @param {string} variant - 'primary' | 'secondary' | 'tertiary' | 'muted' | 'hover'
 */
export const getThemeColor = (theme, category, variant) => {
  return colors[theme]?.[category]?.[variant] || colors.light[category]?.[variant];
};
