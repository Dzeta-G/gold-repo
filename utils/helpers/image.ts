/**
 * Клиентские утилиты для работы с изображениями
 * Универсальные хелперы, работающие в браузере и на сервере
 */

import { isNonEmptyString, isInArray, invalidParameterError } from './validation';

/**
 * Поддерживаемые форматы изображений
 */
export const IMAGE_FORMATS = ['jpeg', 'jpg', 'png', 'webp', 'avif', 'gif', 'svg'] as const;

export type ImageFormat = typeof IMAGE_FORMATS[number];

/**
 * Стандартные размеры изображений для responsive
 */
export const IMAGE_SIZES = {
  thumbnail: 150,
  small: 300,
  medium: 600,
  large: 1200,
  xlarge: 1920,
} as const;

export type ImageSize = keyof typeof IMAGE_SIZES | number;

/**
 * Опции для генерации оптимизированного URL изображения
 */
export interface OptimizedImageOptions {
  width?: number;
  height?: number;
  format?: ImageFormat;
  quality?: number;
  fit?: 'cover' | 'contain' | 'fill' | 'inside' | 'outside';
}

/**
 * Проверяет, является ли строка валидным URL изображения
 */
export function isValidImageUrl(url: string): boolean {
  if (!isNonEmptyString(url)) {
    return false;
  }

  try {
    const urlObj = new URL(url);
    const pathname = urlObj.pathname.toLowerCase();
    const extension = pathname.split('.').pop();

    if (extension && isInArray(extension, IMAGE_FORMATS)) {
      return true;
    }

    // Проверка на data URL
    if (url.startsWith('data:image/')) {
      return true;
    }

    return false;
  } catch {
    // Если не валидный URL, проверяем относительный путь
    const extension = url.split('.').pop()?.toLowerCase();
    return extension ? isInArray(extension, IMAGE_FORMATS) : false;
  }
}

/**
 * Определяет формат изображения по URL
 */
export function getImageFormat(url: string): ImageFormat | null {
  if (!isNonEmptyString(url)) {
    return null;
  }

  try {
    const urlObj = new URL(url);
    const extension = urlObj.pathname.split('.').pop()?.toLowerCase();
    
    if (extension && isInArray(extension, IMAGE_FORMATS)) {
      return extension as ImageFormat;
    }
  } catch {
    // Относительный путь
    const extension = url.split('.').pop()?.toLowerCase();
    if (extension && isInArray(extension, IMAGE_FORMATS)) {
      return extension as ImageFormat;
    }
  }

  // Проверка data URL
  if (url.startsWith('data:image/')) {
    const match = url.match(/data:image\/([^;]+)/);
    if (match && match[1]) {
      const format = match[1].toLowerCase();
      if (isInArray(format, IMAGE_FORMATS)) {
        return format as ImageFormat;
      }
    }
  }

  return null;
}

/**
 * Генерирует URL для оптимизированного изображения через API
 * Используется когда в проекте есть API route для обработки изображений
 */
export function getOptimizedImageUrl(
  originalUrl: string,
  options: OptimizedImageOptions = {}
): string {
  if (!isNonEmptyString(originalUrl)) {
    throw invalidParameterError('originalUrl', 'non-empty string', originalUrl);
  }

  // Если это уже оптимизированный URL или data URL, возвращаем как есть
  if (originalUrl.includes('/api/image') || originalUrl.startsWith('data:')) {
    return originalUrl;
  }

  const params = new URLSearchParams();
  params.set('url', originalUrl);

  if (options.width) {
    params.set('width', options.width.toString());
  }

  if (options.height) {
    params.set('height', options.height.toString());
  }

  if (options.format) {
    params.set('format', options.format);
  }

  if (options.quality) {
    params.set('quality', options.quality.toString());
  }

  if (options.fit) {
    params.set('fit', options.fit);
  }

  return `/api/image?${params.toString()}`;
}

/**
 * Генерирует srcset для responsive изображений
 */
export function generateSrcSet(
  originalUrl: string,
  sizes: number[],
  format?: ImageFormat
): string {
  if (!isNonEmptyString(originalUrl)) {
    throw invalidParameterError('originalUrl', 'non-empty string', originalUrl);
  }

  return sizes
    .map((width) => {
      const url = getOptimizedImageUrl(originalUrl, { width, format });
      return `${url} ${width}w`;
    })
    .join(', ');
}

/**
 * Генерирует sizes атрибут для responsive изображений
 */
export function generateSizes(breakpoints: Record<string, number>): string {
  const entries = Object.entries(breakpoints)
    .map(([breakpoint, size]) => {
      if (breakpoint === 'default') {
        return `${size}px`;
      }
      return `(min-width: ${breakpoint}) ${size}px`;
    })
    .reverse(); // От большего к меньшему

  return entries.join(', ');
}

/**
 * Валидирует размеры изображения
 */
export function validateImageDimensions(
  width?: number,
  height?: number
): { valid: boolean; error?: string } {
  if (width !== undefined) {
    if (!Number.isInteger(width) || width <= 0) {
      return {
        valid: false,
        error: `Width must be a positive integer, got ${width}`,
      };
    }
    if (width > 10000) {
      return {
        valid: false,
        error: `Width must be less than 10000px, got ${width}`,
      };
    }
  }

  if (height !== undefined) {
    if (!Number.isInteger(height) || height <= 0) {
      return {
        valid: false,
        error: `Height must be a positive integer, got ${height}`,
      };
    }
    if (height > 10000) {
      return {
        valid: false,
        error: `Height must be less than 10000px, got ${height}`,
      };
    }
  }

  return { valid: true };
}

/**
 * Получает размер изображения по имени (из константы IMAGE_SIZES)
 */
export function getImageSize(size: ImageSize): number {
  if (typeof size === 'number') {
    return size;
  }

  return IMAGE_SIZES[size] ?? IMAGE_SIZES.medium;
}
