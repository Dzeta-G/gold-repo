/**
 * Хук для управления переходами между страницами
 * Основано на концепциях Barba.js, адаптировано для Next.js
 * 
 * @example
 * ```tsx
 * usePageTransition({
 *   beforeLeave: () => console.log('Уходим'),
 *   afterEnter: () => console.log('Пришли'),
 *   namespace: 'home'
 * });
 * ```
 */

'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import type { PageTransitionConfig, TransitionContext, PageInfo } from './types';

/**
 * Хук для создания page transition
 */
export const usePageTransition = (config: PageTransitionConfig = {}) => {
  const pathname = usePathname();
  const router = useRouter();
  const isTransitioningRef = useRef(false);
  const currentPageRef = useRef<PageInfo>({
    url: pathname,
    namespace: getNamespaceFromPath(pathname),
  });

  const {
    beforeLeave,
    leave,
    afterLeave,
    beforeEnter,
    enter,
    afterEnter,
    onError,
    namespace,
    rules = [],
  } = config;

  /**
   * Получает namespace из пути
   */
  function getNamespaceFromPath(path: string): string {
    if (path === '/') return 'home';
    const segments = path.split('/').filter(Boolean);
    return segments[0] || 'home';
  }

  /**
   * Проверяет, подходит ли namespace
   */
  function matchesNamespace(pageNamespace?: string): boolean {
    if (!namespace) return true;
    if (typeof namespace === 'string') {
      return pageNamespace === namespace;
    }
    return namespace.includes(pageNamespace || '');
  }

  /**
   * Проверяет, подходит ли правило
   */
  function matchesRule(rule: { from?: string | RegExp; to?: string | RegExp }, from: string, to: string): boolean {
    if (rule.from) {
      if (typeof rule.from === 'string') {
        if (rule.from !== from && !from.includes(rule.from)) return false;
      } else if (!rule.from.test(from)) return false;
    }
    
    if (rule.to) {
      if (typeof rule.to === 'string') {
        if (rule.to !== to && !to.includes(rule.to)) return false;
      } else if (!rule.to.test(to)) return false;
    }
    
    return true;
  }

  /**
   * Выполняет переход
   */
  async function performTransition(
    nextUrl: string,
    trigger: TransitionContext['trigger'] = 'click'
  ): Promise<void> {
    if (isTransitioningRef.current) return;

    const currentUrl = currentPageRef.current.url;
    const currentNamespace = currentPageRef.current.namespace;
    const nextNamespace = getNamespaceFromPath(nextUrl);

    // Проверяем правила
    if (rules.length > 0) {
      const matchedRule = rules.find(rule => matchesRule(rule, currentUrl, nextUrl));
      if (!matchedRule) return; // Не подходит ни одно правило
    }

    // Проверяем namespace
    if (!matchesNamespace(currentNamespace) && !matchesNamespace(nextNamespace)) {
      return; // Не подходит namespace
    }

    isTransitioningRef.current = true;

    const context: TransitionContext = {
      current: {
        url: currentUrl,
        namespace: currentNamespace,
      },
      next: {
        url: nextUrl,
        namespace: nextNamespace,
      },
      direction: getDirection(currentUrl, nextUrl),
      trigger,
    };

    try {
      // Before leave
      await beforeLeave?.(context);

      // Leave
      await leave?.(context);

      // After leave
      await afterLeave?.(context);

      // Before enter
      await beforeEnter?.(context);

      // Выполняем навигацию (Next.js делает это автоматически через router)
      // Здесь мы просто ждем, пока Next.js обновит страницу

      // Enter
      await enter?.(context);

      // After enter
      await afterEnter?.(context);

      // Обновляем текущую страницу
      currentPageRef.current = {
        url: nextUrl,
        namespace: nextNamespace,
      };
    } catch (error) {
      onError?.(error as Error, context);
      console.error('[usePageTransition] Transition error:', error);
    } finally {
      isTransitioningRef.current = false;
    }
  }

  /**
   * Определяет направление перехода
   */
  function getDirection(from: string, to: string): TransitionContext['direction'] {
    // Упрощенная логика - можно улучшить
    if (to === '/') return 'back';
    if (from === '/') return 'forward';
    return 'unknown';
  }

  /**
   * Обработчик клика по ссылке
   */
  function handleLinkClick(e: MouseEvent) {
    const target = e.target as HTMLElement;
    const link = target.closest('a[href]') as HTMLAnchorElement;
    
    if (!link) return;
    
    const href = link.getAttribute('href');
    if (!href) return;

    // Игнорируем внешние ссылки, якоря, и ссылки с data-no-transition
    if (
      href.startsWith('http') ||
      href.startsWith('#') ||
      href.startsWith('mailto:') ||
      href.startsWith('tel:') ||
      link.hasAttribute('data-no-transition') ||
      link.hasAttribute('target')
    ) {
      return;
    }

    // Игнорируем если уже на этой странице
    if (href === pathname) {
      e.preventDefault();
      return;
    }

    e.preventDefault();
    
    // Выполняем переход асинхронно
    performTransition(href, 'click').then(() => {
      // Next.js router.push уже обрабатывает навигацию
      // Мы просто вызываем его после анимации
      router.push(href);
    }).catch((error) => {
      console.error('[usePageTransition] Navigation error:', error);
      // В случае ошибки все равно переходим
      router.push(href);
    });
  }

  /**
   * Обработчик popstate (назад/вперед)
   */
  function handlePopState() {
    const newPath = window.location.pathname;
    if (newPath !== currentPageRef.current.url) {
      performTransition(newPath, 'popstate');
    }
  }

  // Инициализация
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Обработчик кликов по ссылкам
    document.addEventListener('click', handleLinkClick, true);

    // Обработчик popstate
    window.addEventListener('popstate', handlePopState);

    // Инициализация текущей страницы
    currentPageRef.current = {
      url: pathname,
      namespace: getNamespaceFromPath(pathname),
    };

    // Вызываем afterEnter для начальной страницы
    if (beforeEnter || enter || afterEnter) {
      const context: TransitionContext = {
        current: {
          url: pathname,
          namespace: getNamespaceFromPath(pathname),
        },
        next: {
          url: pathname,
          namespace: getNamespaceFromPath(pathname),
        },
        direction: 'unknown',
        trigger: 'programmatic',
      };

      Promise.resolve()
        .then(() => beforeEnter?.(context))
        .then(() => enter?.(context))
        .then(() => afterEnter?.(context))
        .catch((error) => {
          onError?.(error, context);
        });
    }

    return () => {
      document.removeEventListener('click', handleLinkClick, true);
      window.removeEventListener('popstate', handlePopState);
    };
  }, [pathname]);

  return {
    performTransition,
    isTransitioning: isTransitioningRef.current,
    currentPage: currentPageRef.current,
  };
};
