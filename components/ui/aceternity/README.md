# Aceternity UI Components

Компоненты из [Aceternity UI](https://ui.aceternity.com/), адаптированные под наш дизайн-систему.

## ✅ Реализованные компоненты (17)

### Эффекты наведения
- ✅ **DirectionAwareHover** - Карточка с эффектом наведения в зависимости от направления мыши
- ✅ **HoverBorderGradient** - Кнопка с градиентной рамкой при наведении
- ✅ **CardHoverEffect** - Эффект наведения для карточек
- ✅ **TextHoverEffect** - Эффект наведения для текста

### Карточки
- ✅ **FocusCards** - Карточки с эффектом фокуса
- ✅ **ThreeDCard** - 3D карточка с эффектом перспективы
- ✅ **CardSpotlight** - Карточка с эффектом прожектора
- ✅ **CometCard** - Карточка с эффектом кометы
- ✅ **DraggableCard** - Перетаскиваемая карточка
- ✅ **ExpandableCards** - Расширяемые карточки

### Текст и типографика
- ✅ **ColorfulText** - Текст с градиентной анимацией
- ✅ **SVGMaskEffect** - Эффект маски SVG

### Навигация
- ✅ **ResizableNavbar** - Адаптивная навигационная панель

### Другие компоненты
- ✅ **StatefulButton** - Кнопка с состояниями (idle, loading, success)
- ✅ **Timeline** - Временная шкала
- ✅ **AnimatedTestimonials** - Анимированные отзывы
- ✅ **Lens** - Эффект линзы при наведении

## 🎨 Особенности

Все компоненты адаптированы под наш дизайн-систему:

- ✅ Поддержка темной темы через классы `dark:`
- ✅ Использование цветовой палитры stone
- ✅ Использование design tokens
- ✅ TypeScript типы
- ✅ Анимации через Framer Motion

## 📦 Зависимости

Компоненты используют следующие библиотеки:

- `framer-motion` - Анимации
- `lucide-react` - Иконки
- `clsx` и `tailwind-merge` - Утилиты для классов

## 📖 Использование

```tsx
import { DirectionAwareHover, HoverBorderGradient, StatefulButton } from './components/ui/aceternity';

// Или через главный экспорт
import { DirectionAwareHover, HoverBorderGradient, StatefulButton } from './components';
```

## 🔄 Добавление новых компонентов

При добавлении новых компонентов из Aceternity UI:

1. Скопируйте компонент в `components/ui/aceternity/`
2. Адаптируйте цвета на палитру stone
3. Добавьте поддержку темной темы
4. Добавьте экспорт в `components/ui/aceternity/index.ts`
5. Обновите этот README
