/**
 * Хук для Velocity.js анимаций при скролле
 * Требует установки velocity-animate: npm install velocity-animate
 * 
 * @example
 * ```tsx
 * const ref = useRef<HTMLDivElement>(null);
 * 
 * useScrollVelocity({
 *   triggerElement: ref,
 *   animation: { opacity: 1, translateY: 0 },
 *   velocityOptions: { duration: 1000 }
 * });
 * ```
 */

import { useEffect, useRef, useId } from 'react';
import { useScrollController } from './useScrollController';
import type { ScrollVelocityConfig } from './types';

/**
 * Хук для создания Velocity.js анимации при скролле
 */
export const useScrollVelocity = (
  config: ScrollVelocityConfig & { controller?: ReturnType<typeof useScrollController> }
) => {
  const {
    triggerElement,
    triggerHook = 0.5,
    duration = '100%',
    offset = 0,
    reverse = true,
    animation = {},
    velocityOptions = {},
    onProgress,
    controller: externalController,
    ...restConfig
  } = config;

  const elementRef = useRef<HTMLElement | null>(null);
  const internalController = useScrollController();
  const controller = externalController || internalController;
  const sceneId = useId();
  const velocityRef = useRef<any>(null);
  const initialStylesRef = useRef<Record<string, string>>({});

  // Проверяем наличие Velocity.js
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    // Проверяем наличие Velocity через window
    if (typeof (window as any).Velocity === 'undefined') {
      console.warn(
        '[useScrollVelocity] Velocity.js не найден. Установите: npm install velocity-animate'
      );
    }
  }, []);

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

    // Сохраняем начальные стили
    if (elementRef.current) {
      const computedStyle = window.getComputedStyle(elementRef.current);
      const styles: Record<string, string> = {};
      
      Object.keys(animation).forEach((key) => {
        const cssKey = key.replace(/([A-Z])/g, '-$1').toLowerCase();
        styles[cssKey] = computedStyle.getPropertyValue(cssKey) || '';
      });
      
      initialStylesRef.current = styles;
    }
  }, [triggerElement, animation]);

  // Регистрируем сцену
  useEffect(() => {
    if (!elementRef.current || typeof window === 'undefined') return;
    if (typeof (window as any).Velocity === 'undefined') return;

    const element = elementRef.current;
    const Velocity = (window as any).Velocity;

    controller.registerScene(sceneId, element, {
      triggerHook,
      duration,
      offset,
      reverse,
      onProgress: (event) => {
        if (!event) return;

        const { progress } = event;
        
        // Вычисляем промежуточные значения для анимации
        const animatedStyles: Record<string, string | number> = {};
        
        Object.entries(animation).forEach(([key, targetValue]) => {
          const initialValue = initialStylesRef.current[key] || 0;
          
          if (typeof targetValue === 'number') {
            const currentValue = initialValue + (targetValue - Number(initialValue)) * progress;
            animatedStyles[key] = currentValue;
          } else {
            // Для строковых значений просто применяем при progress = 1
            if (progress >= 1) {
              animatedStyles[key] = targetValue;
            }
          }
        });

        // Применяем анимацию через Velocity
        Velocity(element, animatedStyles, {
          duration: 0, // Мгновенное применение
          ...velocityOptions,
        });

        onProgress?.(event);
      },
      ...restConfig,
    });

    return () => {
      // Очистка при размонтировании
      if (elementRef.current && typeof (window as any).Velocity !== 'undefined') {
        const Velocity = (window as any).Velocity;
        Velocity(element, initialStylesRef.current, { duration: 0 });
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
    animation,
    velocityOptions,
    onProgress,
    restConfig,
  ]);

  return elementRef;
};
