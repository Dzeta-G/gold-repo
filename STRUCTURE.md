# Структура репозитория

> **Технологии:** React 18+ / Next.js 13+ | TypeScript | Tailwind CSS

Этот репозиторий содержит переиспользуемые компоненты для проектов на React и Next.js с Tailwind CSS.

## 📁 Полная структура

```
gold-repo/
├── components/              # Переиспользуемые компоненты
│   ├── ui/                 # Базовые UI компоненты
│   │   ├── Pagination.tsx # Компонент пагинации
│   │   ├── shadcn/         # Компоненты из shadcn/ui (будет добавлено)
│   │   └── aceternity/     # Компоненты из Aceternity UI (будет добавлено)
│   ├── layout/             # Layout компоненты
│   │   └── Footer.tsx      # Футер
│   ├── blocks/             # Готовые блоки (Hero, Features, etc.)
│   └── patterns/           # Паттерны
│       └── Blog/
│           └── Diary.tsx   # Компонент блога
│
├── styles/                 # Стили и темы
│   ├── tokens/             # Design tokens
│   │   ├── colors.js       # Цвета (с поддержкой темной темы)
│   │   ├── spacing.js      # Отступы
│   │   └── typography.js   # Типографика
│   ├── themes/             # Темы
│   │   └── theme.config.js # Конфигурация тем
│   └── typography/         # Типографические утилиты
│
├── utils/                  # Утилиты
│   ├── hooks/              # React хуки
│   │   └── useTheme.js     # Хук для работы с темой
│   ├── helpers/            # Вспомогательные функции (будет добавлено)
│   └── constants/          # Константы (будет добавлено)
│
├── config/                 # Конфигурации
│   ├── tailwind.config.js   # Конфигурация Tailwind CSS
│   ├── fonts.config.js     # Конфигурация шрифтов
│   └── breakpoints.config.js # Конфигурация breakpoints
│
├── docs/                   # Документация
│   ├── GETTING-STARTED.md  # Быстрый старт
│   ├── COMPONENTS.md       # Документация компонентов
│   ├── DESIGN-TOKENS.md    # Документация design tokens
│   └── THEME.md            # Документация темы
│
├── incoming/               # Временная папка для компонентов перед обработкой
│   ├── shadcn/            # Компоненты из shadcn/ui
│   ├── aceternity/        # Компоненты из Aceternity UI
│   └── custom/            # Кастомные компоненты из ваших проектов
│
├── package.json            # Зависимости проекта
├── tsconfig.json           # Конфигурация TypeScript
├── README.md               # Основная документация
├── STRUCTURE.md            # Этот файл
├── ARCHITECTURE-ANALYSIS.md # Анализ архитектуры (из существующих проектов)
└── QUICK-REFERENCE.md      # Быстрая справка
```

## 🎯 Назначение папок

### `components/`
Содержит все переиспользуемые компоненты, разделенные по категориям:
- **ui/** - Базовые UI компоненты (кнопки, инпуты, карточки)
- **layout/** - Компоненты структуры страницы (header, footer, container)
- **blocks/** - Готовые блоки для страниц (hero, features, testimonials)
- **patterns/** - Сложные паттерны (blog, gallery, forms)

### `styles/`
Содержит все стили и дизайн-токены:
- **tokens/** - Design tokens (цвета, отступы, типографика)
- **themes/** - Конфигурация тем (светлая/темная)
- **typography/** - Типографические утилиты

### `utils/`
Вспомогательные функции и хуки:
- **hooks/** - React хуки для переиспользования
- **helpers/** - Вспомогательные функции
- **constants/** - Константы проекта

### `config/`
Конфигурационные файлы:
- **tailwind.config.js** - Конфигурация Tailwind CSS
- **fonts.config.js** - Конфигурация шрифтов
- **breakpoints.config.js** - Конфигурация breakpoints

### `docs/`
Документация проекта:
- **GETTING-STARTED.md** - Руководство по началу работы
- **COMPONENTS.md** - Документация компонентов
- **DESIGN-TOKENS.md** - Документация design tokens
- **THEME.md** - Документация темы

## 📦 Импорт компонентов

### Через индексный файл (рекомендуется)

```tsx
import { Footer, Diary, Pagination } from './components';
```

### Прямой импорт

```tsx
import { Footer } from './components/layout/Footer';
import { Diary } from './components/patterns/Blog/Diary';
```

## 🎨 Design Tokens

Все design tokens находятся в `styles/tokens/` и могут быть импортированы:

```javascript
import { colors, spacing, typography } from './styles/tokens';
```

## 🌙 Темная тема

Поддержка темной темы реализована через:
- Tailwind CSS классы `dark:`
- Хук `useTheme()` из `utils/hooks/useTheme.js`
- Конфигурация в `styles/themes/theme.config.js`

## 🔄 Добавление новых компонентов

### Способ 1: Через папку incoming (рекомендуется)

1. Скопируйте компоненты в `incoming/shadcn/`, `incoming/aceternity/` или `incoming/custom/`
2. Напишите: "Обработай компоненты из incoming/"
3. Компоненты будут автоматически обработаны и отсортированы

Подробнее: [incoming/README.md](./incoming/README.md)

### Способ 2: Прямое добавление

1. Определите категорию компонента (ui, layout, blocks, patterns)
2. Создайте файл в соответствующей папке
3. Добавьте поддержку темной темы
4. Используйте design tokens из `styles/tokens/`
5. Добавьте экспорт в `components/index.ts`
6. Обновите документацию в `docs/COMPONENTS.md`
