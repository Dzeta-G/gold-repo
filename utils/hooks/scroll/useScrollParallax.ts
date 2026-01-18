/**
 * Хук для parallax эффектов при скролле
 * Создает эффект глубины за счет разной скорости движения элементов
 * 
 * @example
 * ```tsx
 * const ref = useRef<HTMLDivElement>(null);
 * 
 * useScrollParallax({
 *   triggerElement: ref,
 *   speed: 0.5,
 *   direction: 'vertical',
 *   maxOffset: 200
 * });
 * ```
 */

import { useEffect, useRef, useId } from 'react';
import { useScrollController } from './useScrollController';
import type { ScrollParallaxConfig } from './types';

/**
 * Хук для создания parallax-эффекта при скролле
 */
export const useScrollParallax = (
  config: ScrollParallaxConfig & { controller?: ReturnType<typeof useScrollController> }
) => {
  const {
    triggerElement,
    triggerHook = 0.5,
    duration = '100%',
    offset = 0,
    speed = 0.5,
    direction = 'vertical',
    maxOffset,
    onProgress,
    controller: externalController,
    ...restConfig
  } = config;

  const elementRef = useRef<HTMLElement | null>(null);
  const internalController = useScrollController();
  const controller = externalController || internalController;
  const sceneId = useId();
  const originalTransformRef = useRef<string>('');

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

    if (elementRef.current) {
      const computedStyle = window.getComputedStyle(elementRef.current);
      originalTransformRef.current = computedStyle.transform;
    }
  }, [triggerElement]);

  // Регистрируем сцену
  useEffect(() => {
    if (!elementRef.current) return;

    const element = elementRef.current;

    controller.registerScene(sceneId, element, {
      triggerHook,
      duration,
      offset,
      onProgress: (event) => {
        if (!event) return;

        const { progress } = event;
        // Прогресс от -1 до 1 (от начала до конца сцены)
        const normalizedProgress = (progress - 0.5) * 2;

        // Вычисляем смещение
        let parallaxOffset = normalizedProgress * speed * 100;

        // Ограничиваем максимальным смещением
        if (maxOffset !== undefined) {
          parallaxOffset = Math.max(-maxOffset, Math.min(maxOffset, parallaxOffset));
        }

        // Применяем transform
        if (direction === 'vertical') {
          element.style.transform = `translate3d(0, ${parallaxOffset}px, 0)`;
        } else {
          element.style.transform = `translate3d(${parallaxOffset}px, 0, 0)`;
        }

        onProgress?.(event);
      },
      ...restConfig,
    });

    return () => {
      // Восстанавливаем оригинальный transform
      if (elementRef.current && originalTransformRef.current) {
        elementRef.current.style.transform = originalTransformRef.current;
      }
      controller.unregisterScene(sceneId);
    };
  }, [
    sceneId,
    controller,
    triggerHook,
    duration,
    offset,
    speed,
    direction,
    maxOffset,
    onProgress,
    restConfig,
  ]);

  return elementRef;
};
