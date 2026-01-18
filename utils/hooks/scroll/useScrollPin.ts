/**
 * Хук для sticky/pinning элементов при скролле
 * Фиксирует элемент на определенной позиции на время скролла
 * 
 * @example
 * ```tsx
 * const ref = useRef<HTMLDivElement>(null);
 * 
 * useScrollPin({
 *   triggerElement: ref,
 *   duration: 500,
 *   pushFollowers: true,
 *   pinnedClass: 'fixed top-0'
 * });
 * ```
 */

import { useEffect, useRef, useId } from 'react';
import { useScrollController } from './useScrollController';
import type { ScrollPinConfig } from './types';

/**
 * Хук для создания pin-эффекта при скролле
 */
export const useScrollPin = (
  config: ScrollPinConfig & { controller?: ReturnType<typeof useScrollController> }
) => {
  const {
    triggerElement,
    triggerHook = 0,
    duration = 0,
    offset = 0,
    pushFollowers = true,
    pinnedClass = 'fixed',
    zIndex = 1000,
    onEnter,
    onLeave,
    controller: externalController,
    ...restConfig
  } = config;

  const elementRef = useRef<HTMLElement | null>(null);
  const wrapperRef = useRef<HTMLElement | null>(null);
  const internalController = useScrollController();
  const controller = externalController || internalController;
  const sceneId = useId();
  const originalStylesRef = useRef<{
    position: string;
    top: string;
    left: string;
    width: string;
    zIndex: string;
  } | null>(null);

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

    // Находим родительский элемент для wrapper
    if (elementRef.current) {
      wrapperRef.current = elementRef.current.parentElement;
    }
  }, [triggerElement]);

  // Регистрируем сцену
  useEffect(() => {
    if (!elementRef.current) return;

    const element = elementRef.current;
    const wrapper = wrapperRef.current;

    // Сохраняем оригинальные стили
    const computedStyle = window.getComputedStyle(element);
    originalStylesRef.current = {
      position: computedStyle.position,
      top: computedStyle.top,
      left: computedStyle.left,
      width: computedStyle.width,
      zIndex: computedStyle.zIndex,
    };

    let isPinned = false;
    let spacerElement: HTMLElement | null = null;

    controller.registerScene(sceneId, element, {
      triggerHook,
      duration,
      offset,
      onEnter: (event) => {
        if (!isPinned) {
          isPinned = true;

          // Создаем spacer для pushFollowers
          if (pushFollowers && duration > 0 && wrapper) {
            spacerElement = document.createElement('div');
            spacerElement.style.height = `${element.offsetHeight}px`;
            spacerElement.style.width = '100%';
            spacerElement.style.pointerEvents = 'none';
            wrapper.insertBefore(spacerElement, element);
          }

          // Применяем pinned стили
          const pinnedClasses = pinnedClass.split(' ').filter(Boolean);
          element.classList.add(...pinnedClasses);
          element.style.zIndex = String(zIndex);
          element.style.width = `${element.offsetWidth}px`;
          element.style.position = 'fixed';

          // Вычисляем позицию
          if (typeof window === 'undefined') return;
          
          const rect = element.getBoundingClientRect();
          const scrollY = window.scrollY;
          const triggerPosition = scrollY + rect.top - offset;

          element.style.top = `${triggerPosition}px`;
          element.style.left = `${rect.left}px`;

          onEnter?.(event);
        }
      },
      onLeave: (event) => {
        if (isPinned && event?.state === 'leave') {
          isPinned = false;

          // Удаляем spacer
          if (spacerElement && wrapper) {
            wrapper.removeChild(spacerElement);
            spacerElement = null;
          }

          // Восстанавливаем оригинальные стили
          if (originalStylesRef.current) {
            element.classList.remove(...pinnedClass.split(' ').filter(Boolean));
            element.style.position = originalStylesRef.current.position;
            element.style.top = originalStylesRef.current.top;
            element.style.left = originalStylesRef.current.left;
            element.style.width = originalStylesRef.current.width;
            element.style.zIndex = originalStylesRef.current.zIndex;
          }

          onLeave?.(event);
        }
      },
      ...restConfig,
    });

    return () => {
      // Очистка при размонтировании
      if (isPinned && originalStylesRef.current) {
        element.classList.remove(...pinnedClass.split(' ').filter(Boolean));
        element.style.position = originalStylesRef.current.position;
        element.style.top = originalStylesRef.current.top;
        element.style.left = originalStylesRef.current.left;
        element.style.width = originalStylesRef.current.width;
        element.style.zIndex = originalStylesRef.current.zIndex;
      }

      if (spacerElement && wrapper) {
        wrapper.removeChild(spacerElement);
      }

      controller.unregisterScene(sceneId);
    };
  }, [
    sceneId,
    controller,
    triggerHook,
    duration,
    offset,
    pushFollowers,
    pinnedClass,
    zIndex,
    onEnter,
    onLeave,
    restConfig,
  ]);

  return elementRef;
};
