# Design Tokens

Все дизайн-токены находятся в папке `styles/tokens/`.

## Цвета

Определены в `styles/tokens/colors.js`:

- Stone palette (основная палитра)
- Семантические цвета для светлой темы
- Семантические цвета для темной темы

### Использование

```javascript
import { colors, getThemeColor } from '@/styles/tokens/colors';

// Получить цвет для темы
const bgColor = getThemeColor('dark', 'background', 'primary');
```

## Отступы

Определены в `styles/tokens/spacing.js`:

- Базовые отступы (0-64)
- Семантические отступы (container, section, card, form)

### Использование

```javascript
import { spacing } from '@/styles/tokens/spacing';

// Использовать семантический отступ
const containerPadding = spacing.container.padding;
```

## Типографика

Определена в `styles/tokens/typography.js`:

- Заголовки используют `font-serif` (Playfair Display)
- Основной текст использует `font-sans` (Inter)
- Размеры шрифтов и веса определены в токенах

### Использование

```javascript
import { typography } from '@/styles/tokens/typography';

// Использовать стиль заголовка
const headingStyle = typography.heading.h1;
```

## Правила использования

### Typography
- Используй только шрифты и веса, определенные в токенах
- Никаких произвольных `font-size` значений
- Все размеры должны быть из токенов

### Spacing & Grids
- Придерживайся строгой сетки
- Предпочтение `gap`, `p-`, `m-` кратным 4 (Tailwind стандарт)
- Запрещены "magic numbers" в инлайновых стилях (напр. `h-[342px]`)
- Используй семантические отступы из токенов

### Colors
- Используй только цвета из палитры stone или определенные в токенах
- Все цвета должны поддерживать темную тему через классы `dark:`
- Используй семантические цвета для лучшей поддержки тем

## Примеры

### Правильно ✅

```tsx
// Использование токенов через Tailwind классы
<div className="p-4 md:p-8 bg-stone-50 dark:bg-stone-900">
  <h1 className="font-serif text-2xl md:text-4xl text-stone-900 dark:text-stone-50">
    Заголовок
  </h1>
</div>
```

### Неправильно ❌

```tsx
// Magic numbers и произвольные значения
<div className="p-[17px] bg-[#fafafa]" style={{ fontSize: '23px' }}>
  <h1>Заголовок</h1>
</div>
```
