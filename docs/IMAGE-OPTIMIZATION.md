# Оптимизация изображений

Руководство по использованию утилит и компонентов для оптимизации изображений в проектах с gold-repo.

## Содержание

- [Обзор](#обзор)
- [Быстрый старт](#быстрый-старт)
- [Варианты использования](#варианты-использования)
- [API Reference](#api-reference)
- [Примеры](#примеры)

## Обзор

Gold-repo предоставляет утилиты для оптимизации изображений в двух вариантах:

1. **Серверная обработка** (sharp) - для Next.js проектов с API routes
2. **Клиентские утилиты** - универсальные хелперы для всех проектов

## Быстрый старт

### Вариант 1: Next.js с серверной обработкой (sharp)

1. Установите sharp в вашем проекте:
```bash
npm install sharp
```

2. Создайте API route:
```typescript
// app/api/image/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { optimizeImage } from '@/utils/server/image';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const imageUrl = searchParams.get('url');
  const width = parseInt(searchParams.get('width') || '800');
  const format = searchParams.get('format') || 'webp';

  if (!imageUrl) {
    return NextResponse.json({ error: 'Missing url' }, { status: 400 });
  }

  try {
    const response = await fetch(imageUrl);
    const buffer = Buffer.from(await response.arrayBuffer());
    const optimized = await optimizeImage(buffer, { width, format: format as ImageFormat });

    return new NextResponse(optimized.buffer, {
      headers: {
        'Content-Type': `image/${optimized.format}`,
        'Cache-Control': 'public, max-age=31536000',
      },
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
```

3. Используйте компонент:
```tsx
import { OptimizedImage } from '@/components/ui/OptimizedImage';

<OptimizedImage
  src="/images/photo.jpg"
  alt="Photo"
  width={800}
  format="webp"
/>
```

### Вариант 2: Без серверной обработки (универсальный)

Просто используйте компонент с исходными URL:

```tsx
import { OptimizedImage } from '@/components/ui/OptimizedImage';

<OptimizedImage
  src="/images/photo.jpg"
  alt="Photo"
  width={800}
  useOptimization={false} // Использует исходный URL
/>
```

## Варианты использования

### 1. Next.js проект с sharp

**Преимущества:**
- Полная оптимизация на сервере
- Автоматическое сжатие и конвертация форматов
- Лучшая производительность

**Требования:**
- Next.js 13+ (App Router или Pages Router)
- Установленный sharp

**Пример:**
```tsx
// Использует API route для оптимизации
<OptimizedImage
  src="https://example.com/large-image.jpg"
  alt="Large image"
  width={800}
  format="webp"
  quality={80}
/>
```

### 2. Next.js проект без sharp

**Преимущества:**
- Не требует дополнительных зависимостей
- Работает с внешними сервисами (Cloudinary, Imgix)

**Пример:**
```tsx
// Использует исходный URL или внешний сервис
<OptimizedImage
  src="https://cloudinary.com/image.jpg"
  alt="Image"
  width={800}
  useOptimization={false}
/>
```

### 3. React проект (без Next.js)

**Преимущества:**
- Работает в любом React проекте
- Не требует сервера

**Пример:**
```tsx
import { OptimizedImage } from '@/components/ui/OptimizedImage';

<OptimizedImage
  src="/images/photo.jpg"
  alt="Photo"
  width={800}
  useOptimization={false}
/>
```

## API Reference

### Компонент `OptimizedImage`

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `src` | `string` | - | URL исходного изображения (required) |
| `alt` | `string` | - | Альтернативный текст (required) |
| `width` | `number` | - | Ширина изображения |
| `height` | `number` | - | Высота изображения |
| `format` | `ImageFormat` | `'webp'` | Формат для оптимизации |
| `quality` | `number` | `80` | Качество (1-100) |
| `responsiveSizes` | `number[]` | - | Размеры для srcset |
| `sizes` | `string` | - | Sizes атрибут |
| `useOptimization` | `boolean` | `true` | Использовать API для оптимизации |
| `fallback` | `string` | - | URL fallback изображения |
| `className` | `string` | - | Дополнительные CSS классы |

### Клиентские утилиты (`utils/helpers/image.ts`)

#### `getOptimizedImageUrl(url, options)`

Генерирует URL для оптимизированного изображения.

```typescript
const url = getOptimizedImageUrl('/images/photo.jpg', {
  width: 800,
  format: 'webp',
  quality: 80,
});
// Возвращает: '/api/image?url=/images/photo.jpg&width=800&format=webp&quality=80'
```

#### `generateSrcSet(url, sizes, format)`

Генерирует srcset для responsive изображений.

```typescript
const srcSet = generateSrcSet('/images/photo.jpg', [400, 800, 1200], 'webp');
// Возвращает: '/api/image?url=...&width=400&format=webp 400w, ...'
```

#### `isValidImageUrl(url)`

Проверяет валидность URL изображения.

```typescript
isValidImageUrl('/images/photo.jpg'); // true
isValidImageUrl('/documents/file.pdf'); // false
```

### Серверные утилиты (`utils/server/image.ts`)

#### `optimizeImage(input, options)`

Оптимизирует изображение на сервере.

```typescript
const buffer = Buffer.from(await fetch(url).then(r => r.arrayBuffer()));
const result = await optimizeImage(buffer, {
  width: 800,
  format: 'webp',
  quality: 80,
});
```

## Примеры

### Responsive изображения

```tsx
<OptimizedImage
  src="/images/hero.jpg"
  alt="Hero image"
  width={1920}
  responsiveSizes={[400, 800, 1200, 1920]}
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1920px"
  format="webp"
/>
```

### С fallback изображением

```tsx
<OptimizedImage
  src="/images/user-avatar.jpg"
  alt="User avatar"
  width={200}
  height={200}
  fallback="/images/default-avatar.jpg"
/>
```

### В компоненте Diary

```tsx
// components/patterns/Blog/Diary.tsx
import { OptimizedImage } from '@/components/ui/OptimizedImage';

// Замените обычный <img> на:
<OptimizedImage
  src={post.src}
  alt={post.title[language]}
  width={200}
  height={200}
  format="webp"
  className="w-full h-48 md:h-14 md:w-14 rounded-lg object-cover object-top"
  loading="lazy"
/>
```

### В компоненте FocusCards

```tsx
// components/ui/aceternity/FocusCards.tsx
import { OptimizedImage } from '@/components/ui/OptimizedImage';

// Замените:
<img src={card.src} alt={card.title} />

// На:
<OptimizedImage
  src={card.src}
  alt={card.title}
  width={400}
  format="webp"
  className="w-full h-48 object-cover rounded-lg"
/>
```

## Рекомендации

1. **Используйте WebP формат** для лучшего сжатия
2. **Добавляйте responsive sizes** для мобильных устройств
3. **Указывайте width и height** для предотвращения layout shift
4. **Используйте lazy loading** для изображений ниже fold
5. **Добавляйте fallback** для критичных изображений

## Troubleshooting

### Sharp не установлен

Если вы используете серверные утилиты, убедитесь что sharp установлен:

```bash
npm install sharp
```

### Изображение не загружается

Проверьте:
1. Валидность URL изображения
2. Доступность API route (если используется оптимизация)
3. CORS настройки для внешних изображений

### Ошибка валидации размеров

Убедитесь что width и height - положительные числа меньше 10000.
