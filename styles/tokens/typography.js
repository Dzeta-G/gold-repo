/**
 * Design Tokens: Типографика
 * Определяет размеры, веса, line-height для всех текстовых элементов
 */

export const typography = {
  // Семейства шрифтов
  fontFamily: {
    sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
    serif: ['Playfair Display', 'Georgia', 'Times New Roman', 'serif'],
    lugrasimo: ['Lugrasimo', 'Playfair Display', 'Georgia', 'serif'],
    decorative: ['Cinzel Decorative', 'Playfair Display', 'Georgia', 'serif'],
  },
  
  // Размеры шрифтов
  fontSize: {
    xs: ['0.75rem', { lineHeight: '1rem' }],      // 12px
    sm: ['0.875rem', { lineHeight: '1.25rem' }], // 14px
    base: ['1rem', { lineHeight: '1.5rem' }],     // 16px
    lg: ['1.125rem', { lineHeight: '1.75rem' }],  // 18px
    xl: ['1.25rem', { lineHeight: '1.75rem' }],   // 20px
    '2xl': ['1.5rem', { lineHeight: '2rem' }],    // 24px
    '3xl': ['1.875rem', { lineHeight: '2.25rem' }], // 30px
    '4xl': ['2.25rem', { lineHeight: '2.5rem' }], // 36px
    '5xl': ['3rem', { lineHeight: '1.1' }],       // 48px
    '6xl': ['3.75rem', { lineHeight: '1.1' }],    // 60px
    '7xl': ['4.5rem', { lineHeight: '1.1' }],     // 72px
  },
  
  // Веса шрифтов
  fontWeight: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 900,
  },
  
  // Letter spacing
  letterSpacing: {
    tighter: '-0.05em',
    tight: '-0.025em',
    normal: '0em',
    wide: '0.025em',
    wider: '0.05em',
    widest: '0.1em',
  },
  
  // Line height
  lineHeight: {
    none: 1,
    tight: 1.25,
    snug: 1.375,
    normal: 1.5,
    relaxed: 1.625,
    loose: 2,
    custom: {
      '1.1': '1.1',
    },
  },
};

/**
 * Семантические стили для текстовых элементов
 */
export const textStyles = {
  // Заголовки
  h1: {
    fontFamily: typography.fontFamily.serif,
    fontSize: {
      mobile: typography.fontSize['5xl'][0],  // 48px
      tablet: typography.fontSize['6xl'][0],  // 60px
      desktop: typography.fontSize['7xl'][0], // 72px
    },
    lineHeight: typography.lineHeight.custom['1.1'],
    fontWeight: typography.fontWeight.normal,
    color: {
      light: '#1c1917', // stone-900
      dark: '#f5f5f4',  // stone-100
    },
  },
  
  h2: {
    fontFamily: typography.fontFamily.serif,
    fontSize: {
      mobile: typography.fontSize['4xl'][0],  // 36px
      tablet: typography.fontSize['5xl'][0],  // 48px
      desktop: typography.fontSize['5xl'][0], // 48px
    },
    lineHeight: typography.lineHeight.normal,
    fontWeight: typography.fontWeight.normal,
    color: {
      light: '#1c1917', // stone-900
      dark: '#f5f5f4',  // stone-100
    },
  },
  
  h3: {
    fontFamily: typography.fontFamily.serif,
    fontSize: typography.fontSize['2xl'][0],  // 24px
    lineHeight: typography.lineHeight.normal,
    fontWeight: typography.fontWeight.normal,
    color: {
      light: '#1c1917', // stone-900
      dark: '#f5f5f4',  // stone-100
    },
  },
  
  h4: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.base[0],    // 16px
    lineHeight: typography.lineHeight.normal,
    fontWeight: typography.fontWeight.medium,
    letterSpacing: typography.letterSpacing.wide,
    color: {
      light: '#1c1917', // stone-900
      dark: '#f5f5f4',  // stone-100
    },
  },
  
  // Основной текст
  body: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.lg[0],      // 18px
    lineHeight: typography.lineHeight.relaxed, // 1.625
    fontWeight: typography.fontWeight.normal,
    color: {
      light: '#57534e', // stone-600
      dark: '#a8a29e',  // stone-400
    },
  },
  
  // Мелкий текст
  small: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.sm[0],     // 14px
    lineHeight: typography.lineHeight.normal,
    fontWeight: typography.fontWeight.normal,
    color: {
      light: '#57534e', // stone-600
      dark: '#a8a29e',  // stone-400
    },
  },
  
  // Очень мелкий текст
  caption: {
    fontFamily: typography.fontFamily.sans,
    fontSize: typography.fontSize.xs[0],     // 12px
    lineHeight: typography.lineHeight.normal,
    fontWeight: typography.fontWeight.normal,
    color: {
      light: '#78716c', // stone-500
      dark: '#78716c',  // stone-500
    },
  },
  
  // Eyebrow (надзаголовок)
  eyebrow: {
    fontFamily: typography.fontFamily.decorative,
    fontSize: {
      mobile: typography.fontSize.base[0],   // 16px
      tablet: typography.fontSize.lg[0],      // 18px
    },
    lineHeight: typography.lineHeight.normal,
    fontWeight: typography.fontWeight.semibold,
    letterSpacing: typography.letterSpacing.wide,
    color: {
      light: '#78716c', // stone-500
      dark: '#a8a29e',  // stone-400
    },
  },
};
