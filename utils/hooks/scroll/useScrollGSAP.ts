/**
 * Хук для GSAP анимаций при скролле
 * Требует установки GSAP: npm install gsap
 * 
 * @example
 * ```tsx
 * import { gsap } from 'gsap';
 * 
 * const ref = useRef<HTMLDivElement>(null);
 * 
 * useScrollGSAP({
 *   triggerElement: ref,
 *   tween: gsap.to(ref.current, { opacity: 1, y: 0, duration: 1 })
 * });
 * ```
 */

import { useEffect, useRef, useId } from 'react';
import { useScrollController } from './useScrollController';
import type { ScrollGSAPConfig } from './types';

/**
 * Хук для создания GSAP анимации при скролле
 */
export const useScrollGSAP = (
  config: ScrollGSAPConfig & { controller?: ReturnType<typeof useScrollController> }
) => {
  const {
    triggerElement,
    triggerHook = 0.5,
    duration = '100%',
    offset = 0,
    reverse = true,
    tween,
    gsapOptions = {},
    onProgress,
    controller: externalController,
    ...restConfig
  } = config;

  const elementRef = useRef<HTMLElement | null>(null);
  const internalController = useScrollController();
  const controller = externalController || internalController;
  const sceneId = useId();
  const tweenRef = useRef<any>(null);

  // Проверяем наличие GSAP
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    // Проверяем наличие GSAP через window или импорт
    try {
      // Пытаемся использовать переданный tween для проверки
      if (!tween) {
        console.warn('[useScrollGSAP] GSAP tween не предоставлен');
      }
    } catch (error) {
      console.warn(
        '[useScrollGSAP] GSAP не найден. Установите: npm install gsap'
      );
    }
  }, [tween]);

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
    if (!elementRef.current || !tween) return;

    const element = elementRef.current;

    // Сохраняем ссылку на tween
    tweenRef.current = tween;

    // Настраиваем tween для скролла
    if (tween.pause) {
      tween.pause();
    }

    controller.registerScene(sceneId, element, {
      triggerHook,
      duration,
      offset,
      reverse,
      onProgress: (event) => {
        if (!event || !tweenRef.current) return;

        const { progress } = event;

        // Обновляем прогресс GSAP анимации
        if (tweenRef.current.progress) {
          tweenRef.current.progress(progress);
        } else if (tweenRef.current.seek) {
          // Для Timeline
          const totalDuration = tweenRef.current.duration();
          tweenRef.current.seek(totalDuration * progress);
        }

        onProgress?.(event);
      },
      onEnter: (event) => {
        // Запускаем анимацию при входе
        if (tweenRef.current && tweenRef.current.play) {
          tweenRef.current.play();
        }
        restConfig.onEnter?.(event);
      },
      onLeave: (event) => {
        // Останавливаем или реверсируем при выходе
        if (reverse && tweenRef.current) {
          if (tweenRef.current.reverse) {
            tweenRef.current.reverse();
          } else if (tweenRef.current.pause) {
            tweenRef.current.pause();
          }
        }
        restConfig.onLeave?.(event);
      },
      ...restConfig,
    });

    return () => {
      // Очистка при размонтировании
      if (tweenRef.current) {
        if (tweenRef.current.kill) {
          tweenRef.current.kill();
        } else if (tweenRef.current.pause) {
          tweenRef.current.pause();
        }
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
    tween,
    gsapOptions,
    onProgress,
    restConfig,
  ]);

  return elementRef;
};
