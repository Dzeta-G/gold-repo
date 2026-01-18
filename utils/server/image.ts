/**
 * Серверные утилиты для обработки изображений с использованием sharp
 * Работает только в Node.js окружении (Next.js API Routes, Server Components)
 * 
 * @requires sharp - должен быть установлен в проекте: npm install sharp
 */

import { isInteger, isInRange, invalidParameterError } from '../helpers/validation';
import type { ImageFormat } from '../helpers/image';

/**
 * Опции для оптимизации изображения
 */
export interface OptimizeImageOptions {
  width?: number;
  height?: number;
  format?: ImageFormat;
  quality?: number;
  fit?: 'cover' | 'contain' | 'fill' | 'inside' | 'outside';
  withoutEnlargement?: boolean;
}

/**
 * Результат оптимизации изображения
 */
export interface OptimizeImageResult {
  buffer: Buffer;
  format: string;
  width: number;
  height: number;
  size: number; // размер в байтах
}

/**
 * Оптимизирует изображение: ресайзит и конвертирует в web-friendly формат
 * 
 * @param input - Buffer изображения или путь к файлу
 * @param options - Опции оптимизации
 * @returns Promise с оптимизированным Buffer и метаданными
 * 
 * @example
 * ```ts
 * // В Next.js API Route
 * import { optimizeImage } from '@/utils/server/image';
 * 
 * const buffer = await fetch(imageUrl).then(r => r.arrayBuffer());
 * const optimized = await optimizeImage(Buffer.from(buffer), {
 *   width: 800,
 *   format: 'webp',
 *   quality: 80
 * });
 * ```
 */
export async function optimizeImage(
  input: Buffer | string,
  options: OptimizeImageOptions = {}
): Promise<OptimizeImageResult> {
  // Динамический импорт sharp (чтобы не падало если не установлен)
  let sharp: typeof import('sharp');
  try {
    sharp = await import('sharp');
  } catch (error) {
    throw new Error(
      'sharp is not installed. Install it with: npm install sharp'
    );
  }

  // Валидация опций
  if (options.width !== undefined) {
    if (!isInteger(options.width) || !isInRange(options.width, 1, 10000)) {
      throw invalidParameterError(
        'width',
        'integer between 1 and 10000',
        options.width
      );
    }
  }

  if (options.height !== undefined) {
    if (!isInteger(options.height) || !isInRange(options.height, 1, 10000)) {
      throw invalidParameterError(
        'height',
        'integer between 1 and 10000',
        options.height
      );
    }
  }

  if (options.quality !== undefined) {
    if (!isInteger(options.quality) || !isInRange(options.quality, 1, 100)) {
      throw invalidParameterError(
        'quality',
        'integer between 1 and 100',
        options.quality
      );
    }
  }

  // Создаем pipeline
  let pipeline = sharp.default(input);

  // Ресайз
  if (options.width || options.height) {
    pipeline = pipeline.resize(options.width, options.height, {
      fit: options.fit || 'inside',
      withoutEnlargement: options.withoutEnlargement ?? true,
    });
  }

  // Получаем метаданные для определения формата
  const metadata = await pipeline.metadata();
  const outputFormat = options.format || (metadata.format as ImageFormat) || 'jpeg';

  // Конвертация в нужный формат
  switch (outputFormat) {
    case 'jpeg':
    case 'jpg':
      pipeline = pipeline.jpeg({
        quality: options.quality || 80,
        mozjpeg: true, // Лучшее сжатие
      });
      break;

    case 'png':
      pipeline = pipeline.png({
        quality: options.quality || 80,
        compressionLevel: 9,
      });
      break;

    case 'webp':
      pipeline = pipeline.webp({
        quality: options.quality || 80,
      });
      break;

    case 'avif':
      pipeline = pipeline.avif({
        quality: options.quality || 80,
      });
      break;

    default:
      // Если формат не поддерживается, конвертируем в JPEG
      pipeline = pipeline.jpeg({
        quality: options.quality || 80,
        mozjpeg: true,
      });
  }

  // Обрабатываем изображение
  const buffer = await pipeline.toBuffer();
  const finalMetadata = await sharp.default(buffer).metadata();

  return {
    buffer,
    format: outputFormat,
    width: finalMetadata.width || 0,
    height: finalMetadata.height || 0,
    size: buffer.length,
  };
}

/**
 * Проверяет, доступен ли sharp в текущем окружении
 */
export function isSharpAvailable(): boolean {
  try {
    require.resolve('sharp');
    return true;
  } catch {
    return false;
  }
}
