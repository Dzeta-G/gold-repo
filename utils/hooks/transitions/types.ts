/**
 * Типы для системы переходов между страницами
 * Основано на концепциях Barba.js, адаптировано для Next.js
 */

import type { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';

/**
 * Направление перехода
 */
export type TransitionDirection = 'forward' | 'back' | 'unknown';

/**
 * Информация о текущей и следующей странице
 */
export interface PageInfo {
  /** URL страницы */
  url: string;
  
  /** Namespace страницы (из data-barba-namespace или путь) */
  namespace?: string;
  
  /** HTML контент страницы (для Barba-style переходов) */
  html?: string;
  
  /** Метаданные страницы */
  meta?: Record<string, any>;
}

/**
 * Контекст перехода между страницами
 */
export interface TransitionContext {
  /** Текущая страница */
  current: PageInfo;
  
  /** Следующая страница */
  next: PageInfo;
  
  /** Направление перехода */
  direction: TransitionDirection;
  
  /** Триггер перехода (click, popstate, prefetch) */
  trigger: 'click' | 'popstate' | 'prefetch' | 'programmatic';
}

/**
 * Опции для page transition хука
 */
export interface PageTransitionConfig {
  /** Callback перед уходом со страницы */
  beforeLeave?: (context: TransitionContext) => void | Promise<void>;
  
  /** Callback во время ухода со страницы */
  leave?: (context: TransitionContext) => void | Promise<void>;
  
  /** Callback после ухода со страницы */
  afterLeave?: (context: TransitionContext) => void | Promise<void>;
  
  /** Callback перед входом на страницу */
  beforeEnter?: (context: TransitionContext) => void | Promise<void>;
  
  /** Callback во время входа на страницу */
  enter?: (context: TransitionContext) => void | Promise<void>;
  
  /** Callback после входа на страницу */
  afterEnter?: (context: TransitionContext) => void | Promise<void>;
  
  /** Callback при ошибке перехода */
  onError?: (error: Error, context: TransitionContext) => void;
  
  /** Namespace для привязки к конкретным страницам */
  namespace?: string | string[];
  
  /** Правила для выбора этого перехода */
  rules?: TransitionRule[];
}

/**
 * Правило для выбора перехода
 */
export interface TransitionRule {
  /** Откуда переход (путь или namespace) */
  from?: string | RegExp;
  
  /** Куда переход (путь или namespace) */
  to?: string | RegExp;
  
  /** Приоритет правила (чем выше, тем приоритетнее) */
  priority?: number;
}

/**
 * Опции для prefetch хука
 */
export interface PrefetchConfig {
  /** Селектор ссылок для prefetch */
  selector?: string;
  
  /** Prefetch при наведении */
  onHover?: boolean;
  
  /** Prefetch при видимости ссылки */
  onVisible?: boolean;
  
  /** Задержка перед prefetch (мс) */
  delay?: number;
  
  /** Callback при начале prefetch */
  onPrefetch?: (url: string) => void;
  
  /** Callback при завершении prefetch */
  onPrefetched?: (url: string) => void;
  
  /** Callback при ошибке prefetch */
  onPrefetchError?: (error: Error, url: string) => void;
}

/**
 * Опции для transition rules
 */
export interface TransitionRulesConfig {
  /** Правила для выбора переходов */
  rules: TransitionRule[];
  
  /** Дефолтный переход, если ни одно правило не подошло */
  defaultTransition?: string;
  
  /** Callback при выборе перехода */
  onTransitionSelected?: (transition: string, context: TransitionContext) => void;
}

/**
 * Опции для page view хука
 */
export interface PageViewConfig {
  /** Namespace страницы */
  namespace: string;
  
  /** Callback при входе на страницу */
  onEnter?: (context: TransitionContext) => void | Promise<void>;
  
  /** Callback при выходе со страницы */
  onLeave?: (context: TransitionContext) => void | Promise<void>;
  
  /** Callback при обновлении страницы */
  onUpdate?: (context: TransitionContext) => void | Promise<void>;
}

/**
 * Тип перехода
 */
export type TransitionType = 'fade' | 'slide' | 'cover' | 'reveal' | 'custom';

/**
 * Конфигурация конкретного типа перехода
 */
export interface TransitionTypeConfig {
  /** Тип перехода */
  type: TransitionType;
  
  /** Длительность анимации (мс) */
  duration?: number;
  
  /** Easing функция */
  easing?: string;
  
  /** CSS классы для контейнера */
  containerClass?: string;
  
  /** Кастомная функция анимации */
  customAnimation?: (context: TransitionContext) => Promise<void>;
}
