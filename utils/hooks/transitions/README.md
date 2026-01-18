# Page Transitions

Система переходов между страницами для Next.js, основанная на концепциях Barba.js, но адаптированная для современного React с использованием хуков и TypeScript.

## Возможности

- ✅ **Page Transitions** - lifecycle хуки для переходов между страницами
- ✅ **Prefetch** - предзагрузка страниц при наведении или видимости
- ✅ **Transition Rules** - правила выбора переходов на основе маршрутов
- ✅ **Page Views** - view-based логика для конкретных страниц/namespace
- ✅ **TypeScript** - полная типизация всех хуков
- ✅ **Next.js Integration** - работает с App Router и Pages Router

## Установка

Хуки уже включены в проект. Просто импортируйте их:

```tsx
import { usePageTransition, usePrefetch, usePageView } from '@/utils';
```

## Базовое использование

### usePageTransition

Lifecycle хуки для переходов между страницами:

```tsx
'use client';

import { usePageTransition } from '@/utils';

export default function Layout({ children }) {
  usePageTransition({
    beforeLeave: () => {
      console.log('Уходим со страницы');
      // Анимация ухода
    },
    afterEnter: () => {
      console.log('Пришли на страницу');
      // Инициализация новой страницы
    },
  });

  return <>{children}</>;
}
```

### usePrefetch

Предзагрузка страниц при наведении:

```tsx
'use client';

import { usePrefetch } from '@/utils';

export default function Navigation() {
  usePrefetch({
    selector: 'a[href]',
    onHover: true,
    delay: 100, // Задержка 100мс перед prefetch
    onPrefetched: (url) => {
      console.log(`Страница ${url} предзагружена`);
    },
  });

  return (
    <nav>
      <a href="/about">О нас</a>
      <a href="/blog">Блог</a>
    </nav>
  );
}
```

### usePageView

View-based логика для конкретных страниц:

```tsx
'use client';

import { usePageView } from '@/utils';

export default function BlogPage() {
  usePageView({
    namespace: 'blog',
    onEnter: () => {
      console.log('Вошли в блог');
      // Инициализация блога
    },
    onLeave: () => {
      console.log('Вышли из блога');
      // Очистка
    },
    onUpdate: () => {
      console.log('Обновили страницу блога');
      // Обновление данных
    },
  });

  return <div>Blog content</div>;
}
```

### useTransitionRules

Правила выбора переходов:

```tsx
'use client';

import { useTransitionRules } from '@/utils';

export default function TransitionManager() {
  useTransitionRules({
    rules: [
      { from: '/', to: '/about', priority: 10 },
      { from: '/blog', to: '/blog/*', priority: 5 },
    ],
    defaultTransition: 'fade',
    onTransitionSelected: (transition, context) => {
      console.log(`Выбран переход: ${transition}`, context);
    },
  });

  return null;
}
```

## Продвинутое использование

### Комбинирование хуков

```tsx
'use client';

import { usePageTransition, usePrefetch, usePageView } from '@/utils';

export default function AppLayout({ children }) {
  // Глобальные переходы
  usePageTransition({
    beforeLeave: async () => {
      // Анимация fade out
      document.body.style.opacity = '0';
    },
    afterEnter: async () => {
      // Анимация fade in
      document.body.style.opacity = '1';
    },
  });

  // Prefetch для всех ссылок
  usePrefetch({
    onHover: true,
    delay: 200,
  });

  // View для конкретной страницы
  usePageView({
    namespace: 'home',
    onEnter: () => {
      // Инициализация главной страницы
    },
  });

  return <>{children}</>;
}
```

### Кастомные переходы с анимациями

```tsx
'use client';

import { usePageTransition } from '@/utils';
import { gsap } from 'gsap';

export default function AnimatedLayout({ children }) {
  usePageTransition({
    beforeLeave: async () => {
      // GSAP анимация ухода
      await gsap.to('.page-content', {
        opacity: 0,
        y: -20,
        duration: 0.3,
      });
    },
    afterEnter: async () => {
      // GSAP анимация входа
      await gsap.from('.page-content', {
        opacity: 0,
        y: 20,
        duration: 0.3,
      });
    },
  });

  return (
    <div className="page-content">
      {children}
    </div>
  );
}
```

### Prefetch с Intersection Observer

```tsx
'use client';

import { usePrefetch } from '@/utils';

export default function BlogList() {
  usePrefetch({
    selector: 'a.blog-link',
    onVisible: true, // Prefetch когда ссылка видна
    onPrefetched: (url) => {
      console.log(`Предзагружено: ${url}`);
    },
  });

  return (
    <div>
      {posts.map((post) => (
        <a key={post.id} href={`/blog/${post.slug}`} className="blog-link">
          {post.title}
        </a>
      ))}
    </div>
  );
}
```

### Namespace-based переходы

```tsx
'use client';

import { usePageTransition } from '@/utils';

export default function HomePage() {
  usePageTransition({
    namespace: 'home',
    rules: [
      { from: '/', to: '/about' }, // Только переход с главной на "О нас"
    ],
    beforeLeave: () => {
      console.log('Уходим с главной страницы');
    },
  });

  return <div>Home</div>;
}
```

## API Reference

### usePageTransition

**Параметры:**

- `beforeLeave` - callback перед уходом со страницы
- `leave` - callback во время ухода
- `afterLeave` - callback после ухода
- `beforeEnter` - callback перед входом на страницу
- `enter` - callback во время входа
- `afterEnter` - callback после входа
- `onError` - callback при ошибке перехода
- `namespace` - namespace для привязки к конкретным страницам
- `rules` - правила для выбора этого перехода

**Возвращает:**

- `performTransition` - функция для программного перехода
- `isTransitioning` - флаг, идет ли переход
- `currentPage` - информация о текущей странице

### usePrefetch

**Параметры:**

- `selector` - селектор ссылок для prefetch (по умолчанию `'a[href]'`)
- `onHover` - prefetch при наведении (по умолчанию `true`)
- `onVisible` - prefetch при видимости ссылки
- `delay` - задержка перед prefetch в мс (по умолчанию `0`)
- `onPrefetch` - callback при начале prefetch
- `onPrefetched` - callback при завершении prefetch
- `onPrefetchError` - callback при ошибке prefetch

**Возвращает:**

- `prefetchPage` - функция для программного prefetch
- `cache` - кэш предзагруженных страниц

### useTransitionRules

**Параметры:**

- `rules` - массив правил для выбора переходов
- `defaultTransition` - дефолтный переход (по умолчанию `'fade'`)
- `onTransitionSelected` - callback при выборе перехода

**Возвращает:**

- `getTransition` - функция для получения перехода по контексту
- `selectTransition` - функция для выбора перехода по маршрутам
- `currentTransition` - текущий выбранный переход

### usePageView

**Параметры:**

- `namespace` - namespace страницы (обязательно)
- `onEnter` - callback при входе на страницу
- `onLeave` - callback при выходе со страницы
- `onUpdate` - callback при обновлении страницы

**Возвращает:**

- `namespace` - namespace страницы
- `currentPath` - текущий путь
- `matches` - соответствует ли текущий путь namespace

## Примеры из Barba.js

### Простой fade переход

```tsx
usePageTransition({
  beforeLeave: async () => {
    document.body.style.opacity = '0';
    await new Promise(resolve => setTimeout(resolve, 300));
  },
  afterEnter: async () => {
    document.body.style.opacity = '1';
  },
});
```

### Slide переход

```tsx
usePageTransition({
  beforeLeave: async () => {
    await gsap.to('.page-wrapper', {
      x: '-100%',
      duration: 0.5,
    });
  },
  afterEnter: async () => {
    gsap.set('.page-wrapper', { x: '100%' });
    await gsap.to('.page-wrapper', {
      x: '0%',
      duration: 0.5,
    });
  },
});
```

### Prefetch для улучшения UX

```tsx
usePrefetch({
  selector: 'nav a',
  onHover: true,
  delay: 150, // Небольшая задержка для экономии трафика
  onPrefetched: (url) => {
    // Можно показать индикатор загрузки
    console.log(`Готово к переходу: ${url}`);
  },
});
```

## Производительность

Система оптимизирована для работы с Next.js:

1. Использует встроенный `router.prefetch` для предзагрузки
2. Кэширует предзагруженные страницы
3. Не блокирует основной поток при переходах
4. Поддерживает асинхронные анимации

## Совместимость

- Next.js 13+ (App Router и Pages Router)
- React 18+
- TypeScript 5+
- Все современные браузеры

## Отличия от Barba.js

1. **React-first подход** - использует хуки вместо классов
2. **Next.js интеграция** - работает с Next.js роутингом из коробки
3. **TypeScript** - полная типизация из коробки
4. **Упрощенный API** - только необходимый функционал
5. **Нет DOM манипуляций** - React управляет DOM

## Интеграция со Scroll Animations

Эти хуки отлично работают вместе с scroll-анимациями:

```tsx
'use client';

import { usePageTransition } from '@/utils';
import { useScrollReveal } from '@/utils';

export default function Page() {
  // Переходы между страницами
  usePageTransition({
    afterEnter: () => {
      // После перехода инициализируем scroll-анимации
    },
  });

  // Scroll-анимации на странице
  const ref = useRef<HTMLDivElement>(null);
  useScrollReveal({
    triggerElement: ref,
    revealClass: 'opacity-100',
    initialClass: 'opacity-0',
  });

  return <div ref={ref}>Content</div>;
}
```
