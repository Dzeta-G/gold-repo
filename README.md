# 🏆 Gold Repo - Золотой репозиторий компонентов

Переиспользуемая библиотека компонентов, стилей, паттернов и утилит для быстрой разработки проектов на **React** и **Next.js** с **Tailwind CSS**.

## 📋 Содержание

- [Структура](#структура)
- [Компоненты](#компоненты)
- [Design Tokens](#design-tokens)
- [Темная тема](#темная-тема)
- [Использование](#использование)

## 🗂️ Структура

```
gold-repo/
├── components/          # Переиспользуемые компоненты
│   ├── ui/             # Базовые UI компоненты
│   ├── layout/         # Layout компоненты
│   ├── blocks/         # Готовые блоки
│   └── patterns/       # Паттерны
├── styles/             # Стили и темы
│   ├── tokens/         # Design tokens
│   ├── typography/     # Типографика
│   └── themes/         # Темы
├── utils/              # Утилиты
│   ├── hooks/          # React хуки
│   ├── helpers/        # Вспомогательные функции
│   └── constants/      # Константы
├── config/             # Конфигурации
└── docs/               # Документация
```

## 🧩 Компоненты

### UI компоненты
- Базовые компоненты из shadcn/ui
- Компоненты из Aceternity UI
- Кастомные компоненты

### Layout компоненты
- Header
- Footer
- Container
- Grid

### Блоки
- Hero секции
- Features
- Testimonials
- CTA блоки

### Паттерны
- Blog/Diary
- Gallery
- Forms
- Navigation

## 🎨 Design Tokens

Все дизайн-токены находятся в `styles/tokens/`:
- Цвета (с поддержкой темной темы)
- Отступы (spacing)
- Типографика
- Breakpoints
- Border radius
- Shadows

## 🌙 Темная тема

Поддержка темной темы реализована через Tailwind CSS с использованием `dark:` префиксов.

## 🛠️ Технологии

- **React** 18+ / **Next.js** 13+
- **TypeScript**
- **Tailwind CSS** 3+
- **Framer Motion** (для анимаций)

## 📖 Использование

### Быстрый старт

См. [GETTING-STARTED.md](./docs/GETTING-STARTED.md) для подробной инструкции по началу работы с React или Next.js.

### Добавление компонентов

Для добавления компонентов из shadcn/ui или Aceternity UI:
1. Скопируйте компоненты в папку `incoming/shadcn/` или `incoming/aceternity/`
2. Напишите: "Обработай компоненты из incoming/"
3. Компоненты будут автоматически обработаны и отсортированы

Подробнее: [incoming/README.md](./incoming/README.md)

### Документация

- [Структура проекта](./STRUCTURE.md) - Подробная структура репозитория
- [Компоненты](./docs/COMPONENTS.md) - Документация всех компонентов
- [Design Tokens](./docs/DESIGN-TOKENS.md) - Документация design tokens
- [Темная тема](./docs/THEME.md) - Руководство по работе с темами
- [Быстрый старт](./docs/GETTING-STARTED.md) - Руководство по началу работы (React и Next.js)
- [Оптимизация изображений](./docs/IMAGE-OPTIMIZATION.md) - Руководство по работе с изображениями

### Примеры конфигурации

- `config/tailwind.config.js` - Базовая конфигурация Tailwind CSS
- `config/nextjs.tailwind.config.example.js` - Пример для Next.js проектов
- `config/react.tailwind.config.example.js` - Пример для React проектов

### Примеры использования

```tsx
// Импорт компонентов
import { Footer, Diary, Pagination } from './components';
import { useTheme } from './utils';

// Использование хука темы
const { theme, toggleTheme } = useTheme();

// Использование компонентов
<Footer
  contacts={{...}}
  hours={{...}}
  copyright="© 2024"
/>
```

## 🚀 Текущие компоненты

### Layout
- ✅ **Footer** - Адаптивный футер с поддержкой темной темы

### Patterns
- ✅ **Diary (Blog)** - Компонент блога с карточками и модальным окном

### UI - Shadcn (31 компонент)
- ✅ **Button, Input, Card, Label, Skeleton, Alert, Tabs, Tooltip, Dialog**
- ✅ **Checkbox, Radio Group, Switch, Select**
- ✅ **Dropdown Menu, Navigation Menu, Breadcrumb, Hover Card**
- ✅ **Popover, Sheet, Alert Dialog**
- ✅ **Avatar, Progress, Scroll Area, Aspect Ratio**
- ✅ **Toggle, Toggle Group, Spinner, Empty, Sonner**
- ✅ И другие...

### UI - Aceternity (17 компонентов)
- ✅ **DirectionAwareHover, HoverBorderGradient, CardHoverEffect**
- ✅ **FocusCards, ThreeDCard, CardSpotlight, CometCard**
- ✅ **DraggableCard, ExpandableCards**
- ✅ **ColorfulText, TextHoverEffect, SVGMaskEffect**
- ✅ **StatefulButton, Timeline, AnimatedTestimonials**
- ✅ **ResizableNavbar, Lens**
- ✅ И другие...

### UI - Базовые
- ✅ **Pagination** - Компонент пагинации
- ✅ **OptimizedImage** - Компонент для оптимизированных изображений

### Utils - Утилиты
- ✅ **Validation Helpers** - Утилиты для валидации типов и значений
- ✅ **Image Helpers** - Клиентские утилиты для работы с изображениями
- ✅ **Server Image Utils** - Серверные утилиты для обработки изображений (sharp)

## 📝 Планы развития

- [x] Добавить компоненты из shadcn/ui (31 компонент)
- [x] Добавить компоненты из Aceternity UI (17 компонентов)
- [ ] Добавить больше блоков (Hero, Features, Testimonials)
- [ ] Добавить больше паттернов (Gallery, Forms, Navigation)
- [ ] Добавить сложные компоненты (Calendar, Date Picker, Carousel, Command)
- [ ] Создать Storybook для документации компонентов

---

**Примечание:** Этот репозиторий находится в активной разработке. Компоненты добавляются по мере необходимости из реальных проектов.
