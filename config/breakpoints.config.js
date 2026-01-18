/**
 * Конфигурация breakpoints для адаптивного дизайна
 * Соответствует Tailwind CSS breakpoints
 */

export const breakpoints = {
  xs: '475px',   // Extra small devices
  sm: '640px',   // Small devices (планшеты в портретной ориентации)
  md: '768px',   // Medium devices (планшеты в альбомной ориентации)
  lg: '1024px',  // Large devices (десктопы)
  xl: '1280px',  // Extra large devices
  '2xl': '1536px', // 2X Extra large devices
};

/**
 * Медиа-запросы для использования в JavaScript
 */
export const mediaQueries = {
  xs: `(min-width: ${breakpoints.xs})`,
  sm: `(min-width: ${breakpoints.sm})`,
  md: `(min-width: ${breakpoints.md})`,
  lg: `(min-width: ${breakpoints.lg})`,
  xl: `(min-width: ${breakpoints.xl})`,
  '2xl': `(min-width: ${breakpoints['2xl']})`,
};

/**
 * Хук для определения текущего breakpoint (для использования в React)
 * Требует реализации с использованием window.matchMedia
 */
export const useBreakpoint = () => {
  if (typeof window === 'undefined') return 'xs';
  
  if (window.matchMedia(mediaQueries['2xl']).matches) return '2xl';
  if (window.matchMedia(mediaQueries.xl).matches) return 'xl';
  if (window.matchMedia(mediaQueries.lg).matches) return 'lg';
  if (window.matchMedia(mediaQueries.md).matches) return 'md';
  if (window.matchMedia(mediaQueries.sm).matches) return 'sm';
  return 'xs';
};
