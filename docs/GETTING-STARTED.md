# Быстрый старт

## 🚀 Выбор фреймворка

Этот репозиторий поддерживает использование компонентов в проектах на **React** и **Next.js**. Выберите подходящий раздел ниже.

---

## ⚛️ React проект

### Установка зависимостей

```bash
npm install react react-dom framer-motion lucide-react
npm install -D tailwindcss postcss autoprefixer typescript @types/react @types/react-dom
```

### Настройка Tailwind CSS

1. Инициализируйте Tailwind CSS:
```bash
npx tailwindcss init -p
```

2. Скопируйте конфигурацию из `config/tailwind.config.js` или обновите ваш `tailwind.config.js`:

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './styles/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      // Скопируйте настройки из config/tailwind.config.js
    },
  },
  plugins: [],
}
```

3. Добавьте Tailwind директивы в ваш CSS файл (например, `src/index.css`):

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

---

## 🚀 Next.js проект

### Установка зависимостей

```bash
npx create-next-app@latest my-app --typescript --tailwind --app
cd my-app
npm install framer-motion lucide-react
```

### Настройка Tailwind CSS

1. Обновите `tailwind.config.ts` (или `tailwind.config.js`):

```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    // Добавьте путь к компонентам из gold-repo
    '../gold-repo/components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      // Скопируйте настройки из config/tailwind.config.js
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'Times New Roman', 'serif'],
        lugrasimo: ['Lugrasimo', 'Playfair Display', 'Georgia', 'serif'],
        decorative: ['Cinzel Decorative', 'Playfair Display', 'Georgia', 'serif'],
      },
      colors: {
        // Используйте цвета из styles/tokens/colors.js
      },
    },
  },
  plugins: [],
}
export default config
```

2. Tailwind CSS уже настроен в Next.js, просто убедитесь, что используете правильные пути в `content`.

### Использование компонентов в Next.js

#### Вариант 1: Копирование компонентов
Скопируйте нужные компоненты из `gold-repo/components/` в ваш проект.

#### Вариант 2: Символическая ссылка (для разработки)
```bash
# В корне вашего Next.js проекта
ln -s ../gold-repo/components ./components-gold
```

#### Вариант 3: Монorepo структура
Используйте монорепозиторий для совместного использования компонентов.

---

## Подключение шрифтов

### Для React (index.html)

Добавьте в `public/index.html` или `index.html`:

```html
<!-- Preconnect для оптимизации -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

<!-- Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&family=Lugrasimo&family=Cinzel+Decorative:wght@400;700;900&display=swap" rel="stylesheet">
```

### Для Next.js (app/layout.tsx или _app.tsx)

В `app/layout.tsx` (App Router) или `pages/_app.tsx` (Pages Router):

```tsx
import { Inter, Playfair_Display, Lugrasimo, Cinzel_Decorative } from 'next/font/google'

const inter = Inter({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
})

const lugrasimo = Lugrasimo({ 
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-lugrasimo',
})

const cinzel = Cinzel_Decorative({ 
  subsets: ['latin'],
  weight: ['400', '700', '900'],
  variable: '--font-cinzel',
})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${inter.variable} ${playfair.variable} ${lugrasimo.variable} ${cinzel.variable}`}>
      <body>{children}</body>
    </html>
  )
}
```

И обновите `tailwind.config.ts`:

```typescript
theme: {
  extend: {
    fontFamily: {
      sans: ['var(--font-inter)', 'sans-serif'],
      serif: ['var(--font-playfair)', 'serif'],
      lugrasimo: ['var(--font-lugrasimo)', 'serif'],
      decorative: ['var(--font-cinzel)', 'serif'],
    },
  },
}
```

## Подключение шрифтов

Добавьте в `index.html`:

```html
<!-- Preconnect для оптимизации -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

<!-- Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&family=Lugrasimo&family=Cinzel+Decorative:wght@400;700;900&display=swap" rel="stylesheet">
```

Или используйте функцию из `config/fonts.config.js`:

```javascript
import { getGoogleFontsLink } from './config/fonts.config';
```

## Инициализация темы

### Для React

В корневом компоненте вашего приложения (`src/App.tsx` или `src/index.tsx`):

```tsx
import { useEffect } from 'react';
import { initTheme } from './styles/themes/theme.config';

function App() {
  useEffect(() => {
    initTheme();
  }, []);

  return (
    // Ваш контент
  );
}
```

### Для Next.js

#### App Router (app/layout.tsx)

```tsx
'use client'

import { useEffect } from 'react'
import { initTheme } from './styles/themes/theme.config'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    initTheme()
  }, [])

  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  )
}
```

#### Pages Router (pages/_app.tsx)

```tsx
import { useEffect } from 'react'
import { initTheme } from '../styles/themes/theme.config'
import type { AppProps } from 'next/app'

export default function App({ Component, pageProps }: AppProps) {
  useEffect(() => {
    initTheme()
  }, [])

  return <Component {...pageProps} />
}
```

## Использование компонентов

### Footer

```tsx
import { Footer } from './components/layout/Footer';

<Footer
  doctorName="Dr. Serine Adamyan"
  description="Описание врача"
  socialLinks={[
    { name: 'Instagram', url: 'https://instagram.com/...' }
  ]}
  contacts={{
    address1: 'Адрес 1',
    address2: 'Адрес 2',
    phone: '670-03-03',
    emails: ['email1@mail.ru', 'email2@gmail.com']
  }}
  hours={{
    title: 'Часы работы',
    schedule: 'По записи'
  }}
  copyright="© 2024 Все права защищены"
  developerLink="https://webartisans.codes"
/>
```

### Blog (Diary)

```tsx
import { Diary, BlogPost } from './components/patterns/Blog/Diary';

const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: { ru: 'Заголовок', en: 'Title' },
    description: { ru: 'Описание', en: 'Description' },
    src: '/image.jpg',
    date: { ru: '1 января 2024', en: 'January 1, 2024' },
    content: () => <div>Контент статьи</div>
  }
];

<Diary
  posts={blogPosts}
  language="ru"
  postsPerPage={3}
  title="Дневник"
  subtitle="Записи и мысли"
  readMoreText="Читать"
/>
```

### Pagination

```tsx
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from './components/ui/Pagination';

const [currentPage, setCurrentPage] = useState(1);
const totalPages = 10;

<Pagination>
  <PaginationContent>
    <PaginationItem>
      <PaginationPrevious
        onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
        disabled={currentPage === 1}
      />
    </PaginationItem>
    {[...Array(totalPages)].map((_, i) => (
      <PaginationItem key={i}>
        <PaginationLink
          onClick={() => setCurrentPage(i + 1)}
          isActive={currentPage === i + 1}
        >
          {i + 1}
        </PaginationLink>
      </PaginationItem>
    ))}
    <PaginationItem>
      <PaginationNext
        onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
        disabled={currentPage === totalPages}
      />
    </PaginationItem>
  </PaginationContent>
</Pagination>
```

## Использование хука useTheme

```tsx
import { useTheme } from './utils/hooks/useTheme';

function ThemeToggle() {
  const { theme, toggleTheme, setTheme } = useTheme();

  return (
    <div>
      <p>Текущая тема: {theme}</p>
      <button onClick={toggleTheme}>Переключить</button>
      <button onClick={() => setTheme('dark')}>Темная</button>
      <button onClick={() => setTheme('light')}>Светлая</button>
    </div>
  );
}
```

## Использование Design Tokens

### Цвета

```javascript
import { colors, getThemeColor } from './styles/tokens/colors';

// Получить цвет для темы
const bgColor = getThemeColor('dark', 'background', 'primary');
```

### Отступы

```javascript
import { spacing, semanticSpacing } from './styles/tokens/spacing';

// Базовый отступ
const padding = spacing[4]; // 16px

// Семантический отступ
const containerPadding = semanticSpacing.container.padding.mobile; // 24px
```

### Типографика

```javascript
import { typography, textStyles } from './styles/tokens/typography';

// Размер шрифта
const fontSize = typography.fontSize.lg[0]; // 18px

// Стиль заголовка
const h1Style = textStyles.h1;
```

## Добавление компонентов из shadcn/ui

1. Установите shadcn/ui CLI (если еще не установлен)
2. Скопируйте нужные компоненты в `components/ui/shadcn/`
3. Адаптируйте под наш дизайн-систему (цвета, отступы)
4. Добавьте поддержку темной темы
5. Обновите документацию

## Добавление компонентов из Aceternity UI

1. Скопируйте компоненты в `components/ui/aceternity/`
2. Адаптируйте под наш дизайн-систему
3. Добавьте поддержку темной темы
4. Обновите документацию
