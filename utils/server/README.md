# Серверные утилиты для обработки изображений

Серверные утилиты для оптимизации изображений с использованием `sharp`. Работают только в Node.js окружении (Next.js API Routes, Server Components).

## Установка

Для использования серверных утилит необходимо установить `sharp`:

```bash
npm install sharp
```

## Использование

### В Next.js API Route (App Router)

```typescript
// app/api/image/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { optimizeImage } from '@/utils/server/image';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const imageUrl = searchParams.get('url');
  const width = parseInt(searchParams.get('width') || '800');
  const format = (searchParams.get('format') as ImageFormat) || 'webp';

  if (!imageUrl) {
    return NextResponse.json(
      { error: 'Missing url parameter' },
      { status: 400 }
    );
  }

  try {
    // Загружаем изображение
    const response = await fetch(imageUrl);
    if (!response.ok) {
      throw new Error('Failed to fetch image');
    }

    const buffer = Buffer.from(await response.arrayBuffer());

    // Оптимизируем
    const optimized = await optimizeImage(buffer, {
      width,
      format,
      quality: 80,
    });

    return new NextResponse(optimized.buffer, {
      headers: {
        'Content-Type': `image/${optimized.format}`,
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch (error) {
    console.error('Image optimization error:', error);
    return NextResponse.json(
      { error: 'Failed to process image' },
      { status: 500 }
    );
  }
}
```

### В Next.js API Route (Pages Router)

```typescript
// pages/api/image.ts
import { NextApiRequest, NextApiResponse } from 'next';
import { optimizeImage } from '@/utils/server/image';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { url, width, format } = req.query;

  if (!url || typeof url !== 'string') {
    return res.status(400).json({ error: 'Missing url parameter' });
  }

  try {
    const response = await fetch(url);
    const buffer = Buffer.from(await response.arrayBuffer());

    const optimized = await optimizeImage(buffer, {
      width: width ? parseInt(width as string) : undefined,
      format: (format as ImageFormat) || 'webp',
      quality: 80,
    });

    res.setHeader('Content-Type', `image/${optimized.format}`);
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.send(optimized.buffer);
  } catch (error) {
    console.error('Image optimization error:', error);
    res.status(500).json({ error: 'Failed to process image' });
  }
}
```

### В Server Component

```typescript
// app/gallery/page.tsx
import { optimizeImage } from '@/utils/server/image';
import fs from 'fs/promises';

export default async function GalleryPage() {
  const imageBuffer = await fs.readFile('./public/image.jpg');
  
  const optimized = await optimizeImage(imageBuffer, {
    width: 800,
    format: 'webp',
    quality: 80,
  });

  // Сохраняем или используем оптимизированное изображение
  const base64 = optimized.buffer.toString('base64');
  const dataUrl = `data:image/${optimized.format};base64,${base64}`;

  return <img src={dataUrl} alt="Gallery" />;
}
```

## API

### `optimizeImage(input, options)`

Оптимизирует изображение: ресайзит и конвертирует в web-friendly формат.

**Параметры:**
- `input` - `Buffer | string` - Buffer изображения или путь к файлу
- `options` - `OptimizeImageOptions` - Опции оптимизации

**Возвращает:** `Promise<OptimizeImageResult>`

**Опции:**
- `width?: number` - Ширина (1-10000)
- `height?: number` - Высота (1-10000)
- `format?: ImageFormat` - Формат вывода ('jpeg', 'png', 'webp', 'avif')
- `quality?: number` - Качество (1-100, по умолчанию 80)
- `fit?: 'cover' | 'contain' | 'fill' | 'inside' | 'outside'` - Способ подгонки размера
- `withoutEnlargement?: boolean` - Не увеличивать маленькие изображения (по умолчанию true)

### `isSharpAvailable()`

Проверяет, доступен ли sharp в текущем окружении.

**Возвращает:** `boolean`

## Примечания

- Эти утилиты работают только на сервере (Node.js)
- Для использования в браузере используйте клиентские утилиты из `utils/helpers/image.ts`
- Sharp должен быть установлен в проекте, где используются эти утилиты
