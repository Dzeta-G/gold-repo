/**
 * Хук для предзагрузки страниц
 * Основано на концепциях Barba.js prefetch
 * 
 * @example
 * ```tsx
 * usePrefetch({
 *   selector: 'a[data-prefetch]',
 *   onHover: true,
 *   delay: 100
 * });
 * ```
 */

'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import type { PrefetchConfig } from './types';

interface PrefetchCache {
  [url: string]: {
    promise: Promise<void>;
    timestamp: number;
  };
}

/**
 * Хук для prefetch страниц
 */
export const usePrefetch = (config: PrefetchConfig = {}) => {
  const router = useRouter();
  const cacheRef = useRef<PrefetchCache>({});
  const timeoutRef = useRef<Map<HTMLElement, NodeJS.Timeout>>(new Map());

  const {
    selector = 'a[href]',
    onHover = true,
    onVisible = false,
    delay = 0,
    onPrefetch,
    onPrefetched,
    onPrefetchError,
  } = config;

  /**
   * Предзагружает страницу
   */
  const prefetchPage = async (url: string): Promise<void> => {
    // Проверяем кэш
    const cached = cacheRef.current[url];
    if (cached) {
      // Проверяем, не устарел ли кэш (5 минут)
      if (Date.now() - cached.timestamp < 5 * 60 * 1000) {
        return;
      }
    }

    // Игнорируем внешние ссылки и якоря
    if (
      url.startsWith('http') ||
      url.startsWith('#') ||
      url.startsWith('mailto:') ||
      url.startsWith('tel:')
    ) {
      return;
    }

    onPrefetch?.(url);

    try {
      // Используем Next.js router для prefetch
      const prefetchPromise = router.prefetch(url);

      cacheRef.current[url] = {
        promise: prefetchPromise,
        timestamp: Date.now(),
      };

      await prefetchPromise;
      onPrefetched?.(url);
    } catch (error) {
      onPrefetchError?.(error as Error, url);
      console.error('[usePrefetch] Prefetch error:', error);
    }
  };

  /**
   * Обработчик наведения на ссылку
   */
  const handleMouseEnter = (e: MouseEvent) => {
    const target = e.target as HTMLElement;
    const link = target.closest(selector) as HTMLAnchorElement;

    if (!link || !link.href) return;

    const url = new URL(link.href);
    const pathname = url.pathname;

    // Очищаем предыдущий timeout
    const existingTimeout = timeoutRef.current.get(link);
    if (existingTimeout) {
      clearTimeout(existingTimeout);
    }

    // Устанавливаем новый timeout с задержкой
    const timeout = setTimeout(() => {
      prefetchPage(pathname);
      timeoutRef.current.delete(link);
    }, delay);

    timeoutRef.current.set(link, timeout);
  };

  /**
   * Обработчик ухода мыши со ссылки
   */
  const handleMouseLeave = (e: MouseEvent) => {
    const target = e.target as HTMLElement;
    const link = target.closest(selector) as HTMLAnchorElement;

    if (!link) return;

    const timeout = timeoutRef.current.get(link);
    if (timeout) {
      clearTimeout(timeout);
      timeoutRef.current.delete(link);
    }
  };

  /**
   * Intersection Observer для видимых ссылок
   */
  useEffect(() => {
    if (!onVisible || typeof window === 'undefined' || !window.IntersectionObserver) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const link = entry.target as HTMLAnchorElement;
            if (link.href) {
              const url = new URL(link.href);
              prefetchPage(url.pathname);
            }
          }
        });
      },
      {
        rootMargin: '50px', // Начинаем prefetch за 50px до появления
      }
    );

    const links = document.querySelectorAll<HTMLAnchorElement>(selector);
    links.forEach((link) => {
      if (link.href && !link.href.startsWith('http') && !link.href.startsWith('#')) {
        observer.observe(link);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [onVisible, selector]);

  // Обработчики hover
  useEffect(() => {
    if (!onHover || typeof window === 'undefined') return;

    document.addEventListener('mouseenter', handleMouseEnter, true);
    document.addEventListener('mouseleave', handleMouseLeave, true);

    return () => {
      document.removeEventListener('mouseenter', handleMouseEnter, true);
      document.removeEventListener('mouseleave', handleMouseLeave, true);

      // Очищаем все timeout'ы
      timeoutRef.current.forEach((timeout) => clearTimeout(timeout));
      timeoutRef.current.clear();
    };
  }, [onHover, delay]);

  return {
    prefetchPage,
    cache: cacheRef.current,
  };
};
