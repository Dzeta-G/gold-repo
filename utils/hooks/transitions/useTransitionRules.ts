/**
 * Хук для правил выбора переходов
 * Основано на концепции Transition Resolution из Barba.js
 * 
 * @example
 * ```tsx
 * useTransitionRules({
 *   rules: [
 *     { from: '/', to: '/about', priority: 10 },
 *     { from: '/blog', to: '/blog/*', priority: 5 }
 *   ],
 *   defaultTransition: 'fade'
 * });
 * ```
 */

'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import type { TransitionRulesConfig, TransitionContext, TransitionRule } from './types';

/**
 * Хук для управления правилами переходов
 */
export const useTransitionRules = (config: TransitionRulesConfig) => {
  const pathname = usePathname();
  const rulesRef = useRef<TransitionRule[]>([]);
  const currentTransitionRef = useRef<string | null>(null);

  const { rules, defaultTransition = 'fade', onTransitionSelected } = config;

  /**
   * Получает namespace из пути
   */
  function getNamespaceFromPath(path: string): string {
    if (path === '/') return 'home';
    const segments = path.split('/').filter(Boolean);
    return segments[0] || 'home';
  }

  /**
   * Проверяет, подходит ли правило
   */
  function matchesRule(rule: TransitionRule, from: string, to: string): boolean {
    if (rule.from) {
      if (typeof rule.from === 'string') {
        // Простое сравнение или проверка включения
        if (rule.from !== from && !from.includes(rule.from)) {
          // Проверка на wildcard
          if (rule.from.includes('*')) {
            const pattern = rule.from.replace(/\*/g, '.*');
            if (!new RegExp(`^${pattern}$`).test(from)) return false;
          } else {
            return false;
          }
        }
      } else if (!rule.from.test(from)) {
        return false;
      }
    }

    if (rule.to) {
      if (typeof rule.to === 'string') {
        if (rule.to !== to && !to.includes(rule.to)) {
          // Проверка на wildcard
          if (rule.to.includes('*')) {
            const pattern = rule.to.replace(/\*/g, '.*');
            if (!new RegExp(`^${pattern}$`).test(to)) return false;
          } else {
            return false;
          }
        }
      } else if (!rule.to.test(to)) {
        return false;
      }
    }

    return true;
  }

  /**
   * Выбирает переход на основе правил
   */
  function selectTransition(from: string, to: string): string {
    const matchedRules = rules
      .filter((rule) => matchesRule(rule, from, to))
      .sort((a, b) => (b.priority || 0) - (a.priority || 0));

    if (matchedRules.length > 0) {
      // Возвращаем имя перехода из первого правила (самого приоритетного)
      // В реальной реализации здесь может быть поле transition в правиле
      return `transition-${matchedRules[0].priority || 0}`;
    }

    return defaultTransition;
  }

  /**
   * Получает переход для текущего контекста
   */
  function getTransition(context: TransitionContext): string {
    const transition = selectTransition(context.current.url, context.next.url);
    
    if (onTransitionSelected) {
      onTransitionSelected(transition, context);
    }

    currentTransitionRef.current = transition;
    return transition;
  }

  // Обновляем правила при изменении конфигурации
  useEffect(() => {
    rulesRef.current = rules;
  }, [rules]);

  return {
    getTransition,
    selectTransition,
    currentTransition: currentTransitionRef.current,
  };
};
