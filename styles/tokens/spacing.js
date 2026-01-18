/**
 * Design Tokens: Отступы (Spacing)
 * Соответствует Tailwind CSS spacing scale
 */

export const spacing = {
  0: '0px',
  1: '0.25rem',   // 4px
  2: '0.5rem',    // 8px
  3: '0.75rem',   // 12px
  4: '1rem',      // 16px
  5: '1.25rem',   // 20px
  6: '1.5rem',    // 24px
  8: '2rem',      // 32px
  10: '2.5rem',   // 40px
  12: '3rem',     // 48px
  16: '4rem',     // 64px
  20: '5rem',     // 80px
  24: '6rem',     // 96px
  32: '8rem',     // 128px
  40: '10rem',    // 160px
  48: '12rem',    // 192px
  64: '16rem',    // 256px
};

/**
 * Семантические отступы для использования в компонентах
 */
export const semanticSpacing = {
  // Отступы для контейнеров
  container: {
    padding: {
      mobile: spacing[6],    // 24px
      tablet: spacing[12],   // 48px
      desktop: spacing[12], // 48px
    },
    maxWidth: {
      mobile: '100%',
      tablet: '768px',
      desktop: '1280px',    // max-w-7xl
    },
  },
  
  // Отступы между секциями
  section: {
    vertical: {
      mobile: spacing[24],  // 96px
      tablet: spacing[24],   // 96px
      desktop: spacing[32], // 128px
    },
  },
  
  // Отступы для карточек
  card: {
    padding: {
      default: spacing[4],  // 16px
      large: spacing[6],    // 24px
    },
    gap: {
      default: spacing[4], // 16px
      large: spacing[6],    // 24px
    },
  },
  
  // Отступы для элементов формы
  form: {
    input: {
      padding: {
        x: spacing[4],       // 16px
        y: spacing[3],      // 12px
      },
      gap: spacing[4],      // 16px
    },
  },
};
