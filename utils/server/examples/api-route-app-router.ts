/**
 * Пример API Route для Next.js App Router
 * 
 * Скопируйте этот код в ваш проект:
 * app/api/image/route.ts
 * 
 * Убедитесь что установлен sharp: npm install sharp
 */

import { NextRequest, NextResponse } from 'next/server';
import { optimizeImage } from '@/utils/server/image';
import type { ImageFormat } from '@/utils/helpers/image';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const imageUrl = searchParams.get('url');
  const width = searchParams.get('width');
  const height = searchParams.get('height');
  const format = (searchParams.get('format') as ImageFormat) || 'webp';
  const quality = parseInt(searchParams.get('quality') || '80');

  // Валидация обязательных параметров
  if (!imageUrl) {
    return NextResponse.json(
      { error: 'Missing required parameter: url' },
      { status: 400 }
    );
  }

  try {
    // Загружаем изображение
    const response = await fetch(imageUrl);
    
    if (!response.ok) {
      return NextResponse.json(
        { error: `Failed to fetch image: ${response.statusText}` },
        { status: response.status }
      );
    }

    const buffer = Buffer.from(await response.arrayBuffer());

    // Оптимизируем изображение
    const optimized = await optimizeImage(buffer, {
      width: width ? parseInt(width) : undefined,
      height: height ? parseInt(height) : undefined,
      format,
      quality,
    });

    // Возвращаем оптимизированное изображение
    return new NextResponse(optimized.buffer, {
      headers: {
        'Content-Type': `image/${optimized.format}`,
        'Cache-Control': 'public, max-age=31536000, immutable',
        'Content-Length': optimized.size.toString(),
      },
    });
  } catch (error) {
    console.error('Image optimization error:', error);
    
    return NextResponse.json(
      { 
        error: 'Failed to process image',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
