/**
 * Хук для reveal on scroll эффектов
 * Анимирует элементы при их появлении в viewport
 * 
 * @example
 * ```tsx
 * const ref = useRef<HTMLDivElement>(null);
 * 
 * useScrollReveal({
 *   triggerElement: ref,
 *   triggerHook: 0.9,
 *   revealClass: 'opacity-100 translate-y-0',
 *   initialClass: 'opacity-0 translate-y-8',
 *   once: true
 * });
 * ```
 */

import { useEffect, useRef, useId } from 'react';
import { useScrollController } from './useScrollController';
import type { ScrollRevealConfig } from './types';

/**
 * Хук для создания reveal-анимации при скролле
 */
export const useScrollReveal = (
  config: ScrollRevealConfig & { controller?: ReturnType<typeof useScrollController> }
) => {
  const {
    triggerElement,
    triggerHook = 0.9,
    duration = 0,
    offset = 0,
    reverse = true,
    revealClass = 'opacity-100',
    initialClass = 'opacity-0',
    once = false,
    delay = 0,
    onEnter,
    onLeave,
    controller: externalController,
    ...restConfig
  } = config;

  const elementRef = useRef<HTMLElement | null>(null);
  const internalController = useScrollController();
  const controller = externalController || internalController;
  const sceneId = useId();
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Определяем элемент-триггер
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    if (typeof triggerElement === 'string') {
      elementRef.current = document.querySelector(triggerElement);
    } else if (triggerElement && 'current' in triggerElement) {
      elementRef.current = triggerElement.current;
    } else if (triggerElement instanceof HTMLElement) {
      elementRef.current = triggerElement;
    }
  }, [triggerElement]);

  // Регистрируем сцену
  useEffect(() => {
    if (!elementRef.current) return;

    const element = elementRef.current;

    // Применяем начальный класс
    if (initialClass) {
      element.classList.add(...initialClass.split(' ').filter(Boolean));
    }

    controller.registerScene(sceneId, element, {
      triggerHook,
      duration: once ? 0 : duration,
      offset,
      reverse: !once,
      onEnter: (event) => {
        if (delay > 0) {
          timeoutRef.current = setTimeout(() => {
            element.classList.remove(...initialClass.split(' ').filter(Boolean));
            element.classList.add(...revealClass.split(' ').filter(Boolean));
            onEnter?.(event);
          }, delay);
        } else {
          element.classList.remove(...initialClass.split(' ').filter(Boolean));
          element.classList.add(...revealClass.split(' ').filter(Boolean));
          onEnter?.(event);
        }
      },
      onLeave: (event) => {
        if (!once && reverse) {
          if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
          }
          element.classList.remove(...revealClass.split(' ').filter(Boolean));
          element.classList.add(...initialClass.split(' ').filter(Boolean));
        }
        onLeave?.(event);
      },
      ...restConfig,
    });

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      controller.unregisterScene(sceneId);
    };
  }, [
    sceneId,
    controller,
    triggerHook,
    duration,
    offset,
    reverse,
    revealClass,
    initialClass,
    once,
    delay,
    onEnter,
    onLeave,
    restConfig,
  ]);

  return elementRef;
};
