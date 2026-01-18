# Design Tokens

Все дизайн-токены находятся в папке `styles/tokens/`.

## Цвета

Определены в `styles/tokens/colors.js`:

- Stone palette (основная палитра)
- Семантические цвета для светлой темы
- Семантические цвета для темной темы

### Использование

```javascript
import { colors, getThemeColor } from './styles/tokens/colors';

// Получить цвет для темы
const bgColor = getThemeColor('dark', 'background', 'primary');
```

## Отступы

Определены в `styles/tokens/spacing.js`:

- Базовые отступы (0-64)
- Семантические отступы (container, section, card, form)

### Использование

```javascript
import { spacing, semanticSpacing } from './styles/tokens/spacing';

// Базовый отступ
const padding = spacing[4]; // 16px

// Семантический отступ
const containerPadding = semanticSpacing.container.padding.mobile; // 24px
```

## Типографика

Определена в `styles/tokens/typography.js`:

- Семейства шрифтов
- Размеры шрифтов
- Веса шрифтов
- Letter spacing
- Line height
- Семантические стили (h1, h2, h3, h4, body, small, caption, eyebrow)

### Использование

```javascript
import { typography, textStyles } from './styles/tokens/typography';

// Размер шрифта
const fontSize = typography.fontSize.lg[0]; // 18px

// Стиль заголовка
const h1Style = textStyles.h1;
```

## Breakpoints

Определены в `config/breakpoints.config.js`:

- xs: 475px
- sm: 640px
- md: 768px
- lg: 1024px
- xl: 1280px
- 2xl: 1536px

### Использование

```javascript
import { breakpoints, mediaQueries, useBreakpoint } from './config/breakpoints.config';

// Медиа-запрос
const isDesktop = window.matchMedia(mediaQueries.lg).matches;

// Хук для React
const currentBreakpoint = useBreakpoint();
```
