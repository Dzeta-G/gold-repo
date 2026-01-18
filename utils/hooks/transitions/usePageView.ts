/**
 * Хук для view-based логики страниц
 * Основано на концепции Views из Barba.js
 * 
 * @example
 * ```tsx
 * usePageView({
 *   namespace: 'blog',
 *   onEnter: () => console.log('Вошли в блог'),
 *   onLeave: () => console.log('Вышли из блога')
 * });
 * ```
 */

'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import type { PageViewConfig, TransitionContext } from './types';

/**
 * Хук для создания page view
 */
export const usePageView = (config: PageViewConfig) => {
  const pathname = usePathname();
  const previousPathnameRef = useRef<string>(pathname);
  const isInitialMountRef = useRef(true);

  const { namespace, onEnter, onLeave, onUpdate } = config;

  /**
   * Получает namespace из пути
   */
  function getNamespaceFromPath(path: string): string {
    if (path === '/') return 'home';
    const segments = path.split('/').filter(Boolean);
    return segments[0] || 'home';
  }

  /**
   * Проверяет, соответствует ли путь namespace
   */
  function matchesNamespace(path: string): boolean {
    const pathNamespace = getNamespaceFromPath(path);
    return pathNamespace === namespace;
  }

  /**
   * Создает контекст перехода
   */
  function createContext(
    from: string,
    to: string,
    trigger: TransitionContext['trigger'] = 'programmatic'
  ): TransitionContext {
    return {
      current: {
        url: from,
        namespace: getNamespaceFromPath(from),
      },
      next: {
        url: to,
        namespace: getNamespaceFromPath(to),
      },
      direction: getDirection(from, to),
      trigger,
    };
  }

  /**
   * Определяет направление перехода
   */
  function getDirection(from: string, to: string): TransitionContext['direction'] {
    if (to === '/') return 'back';
    if (from === '/') return 'forward';
    return 'unknown';
  }

  // Обработка изменений пути
  useEffect(() => {
    const currentNamespace = getNamespaceFromPath(pathname);
    const previousNamespace = getNamespaceFromPath(previousPathnameRef.current);

    // Проверяем, соответствует ли текущая или предыдущая страница namespace
    const currentMatches = matchesNamespace(pathname);
    const previousMatches = matchesNamespace(previousPathnameRef.current);

    // Первый рендер
    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
      
      if (currentMatches) {
        const context = createContext(pathname, pathname, 'programmatic');
        Promise.resolve()
          .then(() => onEnter?.(context))
          .catch((error) => {
            console.error('[usePageView] onEnter error:', error);
          });
      }

      previousPathnameRef.current = pathname;
      return;
    }

    // Переход с этой страницы
    if (previousMatches && !currentMatches) {
      const context = createContext(previousPathnameRef.current, pathname, 'click');
      Promise.resolve()
        .then(() => onLeave?.(context))
        .catch((error) => {
          console.error('[usePageView] onLeave error:', error);
        });
    }

    // Переход на эту страницу
    if (!previousMatches && currentMatches) {
      const context = createContext(previousPathnameRef.current, pathname, 'click');
      Promise.resolve()
        .then(() => onEnter?.(context))
        .catch((error) => {
          console.error('[usePageView] onEnter error:', error);
        });
    }

    // Обновление страницы (остались в том же namespace)
    if (previousMatches && currentMatches && previousPathnameRef.current !== pathname) {
      const context = createContext(previousPathnameRef.current, pathname, 'click');
      Promise.resolve()
        .then(() => onUpdate?.(context))
        .catch((error) => {
          console.error('[usePageView] onUpdate error:', error);
        });
    }

    previousPathnameRef.current = pathname;
  }, [pathname, namespace, onEnter, onLeave, onUpdate]);

  return {
    namespace,
    currentPath: pathname,
    matches: matchesNamespace(pathname),
  };
};
