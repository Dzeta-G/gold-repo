/**
 * Пример API Route для Next.js Pages Router
 * 
 * Скопируйте этот код в ваш проект:
 * pages/api/image.ts
 * 
 * Убедитесь что установлен sharp: npm install sharp
 */

import { NextApiRequest, NextApiResponse } from 'next';
import { optimizeImage } from '@/utils/server/image';
import type { ImageFormat } from '@/utils/helpers/image';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  // Только GET запросы
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { url, width, height, format, quality } = req.query;

  // Валидация обязательных параметров
  if (!url || typeof url !== 'string') {
    return res.status(400).json({ error: 'Missing required parameter: url' });
  }

  try {
    // Загружаем изображение
    const response = await fetch(url);
    
    if (!response.ok) {
      return res.status(response.status).json({
        error: `Failed to fetch image: ${response.statusText}`,
      });
    }

    const buffer = Buffer.from(await response.arrayBuffer());

    // Оптимизируем изображение
    const optimized = await optimizeImage(buffer, {
      width: width ? parseInt(width as string) : undefined,
      height: height ? parseInt(height as string) : undefined,
      format: (format as ImageFormat) || 'webp',
      quality: quality ? parseInt(quality as string) : 80,
    });

    // Устанавливаем заголовки
    res.setHeader('Content-Type', `image/${optimized.format}`);
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.setHeader('Content-Length', optimized.size.toString());

    // Возвращаем оптимизированное изображение
    res.send(optimized.buffer);
  } catch (error) {
    console.error('Image optimization error:', error);
    
    res.status(500).json({
      error: 'Failed to process image',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
}
