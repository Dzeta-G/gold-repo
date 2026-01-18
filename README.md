# 🏆 Gold Repo - Золотой репозиторий компонентов

[![GitHub](https://img.shields.io/badge/GitHub-Dzeta--G%2Fgold--repo-blue)](https://github.com/Dzeta-G/gold-repo)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2+-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18+-61dafb)](https://reactjs.org/)
[![Next.js](https://img.shields.io/badge/Next.js-13+-000000)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3+-38b2ac)](https://tailwindcss.com/)

Переиспользуемая библиотека компонентов, стилей, паттернов и утилит для быстрой разработки проектов на **React** и **Next.js** с **Tailwind CSS**.

> **Репозиторий:** [github.com/Dzeta-G/gold-repo](https://github.com/Dzeta-G/gold-repo)

## ✨ Особенности

- 🎨 **48+ готовых компонентов** из shadcn/ui и Aceternity UI
- 🎯 **TypeScript** - полная типизация всех компонентов и хуков
- 🌙 **Темная тема** - встроенная поддержка dark mode
- 📦 **Design Tokens** - централизованная система дизайн-токенов
- 🎭 **Анимации** - плавные анимации на Framer Motion
- 🪝 **React Hooks** - набор полезных хуков для scroll, transitions, floating UI
- ⚡ **SSR Ready** - полная совместимость с Next.js Server-Side Rendering
- 🎪 **KISS принцип** - простота и чистота кода

## 📋 Содержание

- [Быстрый старт](#-быстрый-старт)
- [Структура](#-структура)
- [Компоненты](#-компоненты)
- [React Hooks](#-react-hooks)
- [Design Tokens](#-design-tokens)
- [Темная тема](#-темная-тема)
- [Документация](#-документация)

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

## 🚀 Быстрый старт

### Установка

```bash
# Клонируйте репозиторий
git clone https://github.com/Dzeta-G/gold-repo.git

# Установите зависимости
npm install
# или
yarn install
```

### Использование в проекте

1. Скопируйте нужные компоненты в ваш проект
2. Убедитесь, что установлены все зависимости из `package.json`
3. Настройте Tailwind CSS согласно примерам в `config/`

Подробнее: [GETTING-STARTED.md](./docs/GETTING-STARTED.md)

## 🛠️ Технологии

- **React** 18+ / **Next.js** 13+
- **TypeScript** 5.2+
- **Tailwind CSS** 3.3+
- **Framer Motion** 10+ (для анимаций)
- **Radix UI** (для доступных компонентов)
- **Lucide React** (для иконок)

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
- ✅ **Floating UI Helpers** - Утилиты для позиционирования элементов

## 🪝 React Hooks

### Scroll Hooks (7 хуков)
- ✅ **useScrollReveal** - Анимация появления элементов при скролле
- ✅ **useScrollPin** - Фиксация элементов на определенной позиции
- ✅ **useScrollParallax** - Эффект параллакса
- ✅ **useScrollVelocity** - Анимации с Velocity.js
- ✅ **useScrollGSAP** - Анимации с GSAP
- ✅ **useScrollController** - Контроллер для управления scroll-анимациями
- ✅ **useScrollReveal** - Расширенная версия reveal с дополнительными опциями

### Transition Hooks (4 хука)
- ✅ **usePageTransition** - Плавные переходы между страницами
- ✅ **usePageView** - Отслеживание просмотров страниц
- ✅ **usePrefetch** - Предзагрузка ресурсов
- ✅ **useTransitionRules** - Правила для переходов

### Floating UI Hooks
- ✅ **useFloatingPosition** - Позиционирование элементов относительно других элементов
- ✅ **Interactions** - Click, Hover, Focus, Dismiss
- ✅ **Middleware** - Arrow, Flip, Hide, Offset, Shift

### DevTool Hooks
- ✅ **useDisableDevtool** - Защита от открытия DevTools

### Theme Hook
- ✅ **useTheme** - Управление темной/светлой темой

Подробнее: [Scroll Hooks](./utils/hooks/scroll/README.md) | [Transition Hooks](./utils/hooks/transitions/README.md) | [Floating UI](./utils/hooks/floating/README.md)

## 📝 Планы развития

- [x] Добавить компоненты из shadcn/ui (31 компонент)
- [x] Добавить компоненты из Aceternity UI (17 компонентов)
- [x] Добавить систему scroll-анимаций
- [x] Добавить хуки для transitions и floating UI
- [ ] Добавить больше блоков (Hero, Features, Testimonials)
- [ ] Добавить больше паттернов (Gallery, Forms, Navigation)
- [ ] Добавить сложные компоненты (Calendar, Date Picker, Carousel, Command)
- [ ] Создать Storybook для документации компонентов
- [ ] Добавить unit-тесты для компонентов

## 🤝 Вклад в проект

Мы приветствуем вклад в развитие проекта! См. [CONTRIBUTING.md](./CONTRIBUTING.md) для подробной информации.

## 📄 Лицензия

MIT License - см. файл LICENSE для подробностей.

---

**Примечание:** Этот репозиторий находится в активной разработке. Компоненты добавляются по мере необходимости из реальных проектов.

**Создано с ❤️ командой WEB ARTISANS**
