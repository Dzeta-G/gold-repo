"use client";

import React from 'react';
import { cn } from '@/utils/helpers/cn';
import {
  getOptimizedImageUrl,
  generateSrcSet,
  isValidImageUrl,
  validateImageDimensions,
  type ImageFormat,
} from '@/utils/helpers/image';

/**
 * Опции для компонента OptimizedImage
 */
export interface OptimizedImageProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet'> {
  /**
   * URL исходного изображения
   */
  src: string;

  /**
   * Альтернативный текст для изображения
   */
  alt: string;

  /**
   * Ширина изображения в пикселях
   */
  width?: number;

  /**
   * Высота изображения в пикселях
   */
  height?: number;

  /**
   * Формат изображения для оптимизации
   * @default 'webp'
   */
  format?: ImageFormat;

  /**
   * Качество изображения (1-100)
   * @default 80
   */
  quality?: number;

  /**
   * Размеры для responsive изображений (srcset)
   * Например: [400, 800, 1200]
   */
  responsiveSizes?: number[];

  /**
   * Sizes атрибут для responsive изображений
   * Например: "(max-width: 768px) 100vw, 800px"
   */
  sizes?: string;

  /**
   * Использовать ли API route для оптимизации
   * Если false, использует исходный URL
   * @default true
   */
  useOptimization?: boolean;

  /**
   * URL для fallback изображения при ошибке загрузки
   */
  fallback?: string;

  /**
   * Дополнительные CSS классы
   */
  className?: string;
}

/**
 * Компонент для отображения оптимизированных изображений
 * 
 * Автоматически генерирует оптимизированные URL через API route (если включено)
 * Поддерживает responsive изображения через srcset
 * 
 * @example
 * ```tsx
 * <OptimizedImage
 *   src="/images/photo.jpg"
 *   alt="Photo"
 *   width={800}
 *   height={600}
 *   format="webp"
 *   responsiveSizes={[400, 800, 1200]}
 *   sizes="(max-width: 768px) 100vw, 800px"
 * />
 * ```
 */
export const OptimizedImage = React.forwardRef<
  HTMLImageElement,
  OptimizedImageProps
>(
  (
    {
      src,
      alt,
      width,
      height,
      format = 'webp',
      quality = 80,
      responsiveSizes,
      sizes,
      useOptimization = true,
      fallback,
      className,
      loading = 'lazy',
      decoding = 'async',
      onError,
      ...props
    },
    ref
  ) => {
    const [imageSrc, setImageSrc] = React.useState<string>(src);
    const [hasError, setHasError] = React.useState(false);

    // Валидация размеров
    React.useEffect(() => {
      if (width || height) {
        const validation = validateImageDimensions(width, height);
        if (!validation.valid) {
          console.warn(`OptimizedImage: ${validation.error}`);
        }
      }
    }, [width, height]);

    // Валидация URL
    React.useEffect(() => {
      if (!isValidImageUrl(src)) {
        console.warn(`OptimizedImage: Invalid image URL: ${src}`);
      }
    }, [src]);

    // Генерация оптимизированного URL
    const optimizedSrc = React.useMemo(() => {
      if (!useOptimization || hasError) {
        return imageSrc;
      }

      // Если это data URL или уже оптимизированный URL, используем как есть
      if (imageSrc.startsWith('data:') || imageSrc.includes('/api/image')) {
        return imageSrc;
      }

      try {
        return getOptimizedImageUrl(imageSrc, {
          width,
          height,
          format,
          quality,
        });
      } catch (error) {
        console.warn('OptimizedImage: Failed to generate optimized URL:', error);
        return imageSrc;
      }
    }, [imageSrc, useOptimization, width, height, format, quality, hasError]);

    // Генерация srcset для responsive изображений
    const srcSet = React.useMemo(() => {
      if (!responsiveSizes || responsiveSizes.length === 0 || hasError) {
        return undefined;
      }

      try {
        return generateSrcSet(imageSrc, responsiveSizes, format);
      } catch (error) {
        console.warn('OptimizedImage: Failed to generate srcset:', error);
        return undefined;
      }
    }, [imageSrc, responsiveSizes, format, hasError]);

    // Обработка ошибки загрузки
    const handleError = React.useCallback(
      (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
        setHasError(true);

        // Если есть fallback, используем его
        if (fallback && imageSrc !== fallback) {
          setImageSrc(fallback);
          setHasError(false);
        }

        // Вызываем пользовательский обработчик
        if (onError) {
          onError(e);
        }
      },
      [fallback, imageSrc, onError]
    );

    return (
      <img
        ref={ref}
        src={optimizedSrc}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        className={cn('object-cover', className)}
        loading={loading}
        decoding={decoding}
        onError={handleError}
        {...props}
      />
    );
  }
);

OptimizedImage.displayName = 'OptimizedImage';
