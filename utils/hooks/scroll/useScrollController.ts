/**
 * Базовый контроллер для управления scroll-сценами
 * Основано на паттерне Controller из ScrollMagic
 */

import { useEffect, useRef, useCallback, useState } from 'react';
import type { ScrollControllerOptions, ScrollSceneConfig, SceneState } from './types';

interface Scene {
  id: string;
  config: ScrollSceneConfig;
  element: HTMLElement | null;
  state: SceneState;
  progress: number;
  scrollPosition?: number;
}

/**
 * Хук для создания контроллера scroll-анимаций
 * 
 * @example
 * ```tsx
 * const controller = useScrollController();
 * 
 * useScrollScene({
 *   triggerElement: ref,
 *   triggerHook: 0.9,
 *   duration: '80%',
 *   onEnter: () => console.log('Entered'),
 *   controller
 * });
 * ```
 */
export const useScrollController = (options: ScrollControllerOptions = {}) => {
  const scenesRef = useRef<Map<string, Scene>>(new Map());
  const rafIdRef = useRef<number | null>(null);
  const containerRef = useRef<HTMLElement | null>(null);
  const [isActive, setIsActive] = useState(true);

  const { vertical = true, container, globalSceneOptions = {}, logLevel = 0 } = options;

  // Определяем контейнер для скролла
  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (typeof container === 'string') {
      containerRef.current = document.querySelector(container);
    } else if (container && 'current' in container) {
      containerRef.current = container.current;
    } else if (container instanceof HTMLElement) {
      containerRef.current = container;
    } else {
      containerRef.current = null; // Используем window
    }
  }, [container]);

  /**
   * Получает текущую позицию скролла
   */
  const getScrollPosition = useCallback((): number => {
    if (typeof window === 'undefined') return 0;
    
    if (containerRef.current) {
      return vertical 
        ? containerRef.current.scrollTop 
        : containerRef.current.scrollLeft;
    }
    
    return vertical ? window.scrollY : window.scrollX;
  }, [vertical]);

  /**
   * Получает размер viewport/container
   */
  const getViewportSize = useCallback((): { width: number; height: number } => {
    if (typeof window === 'undefined') return { width: 0, height: 0 };
    
    if (containerRef.current) {
      return {
        width: containerRef.current.clientWidth,
        height: containerRef.current.clientHeight,
      };
    }
    
    return {
      width: window.innerWidth,
      height: window.innerHeight,
    };
  }, []);

  /**
   * Вычисляет позицию триггера на основе triggerHook
   */
  const getTriggerPosition = useCallback((
    element: HTMLElement,
    triggerHook: number | string,
    offset: number = 0
  ): number => {
    if (typeof window === 'undefined') return 0;
    
    const rect = element.getBoundingClientRect();
    const viewport = getViewportSize();
    const viewportSize = vertical ? viewport.height : viewport.width;
    const elementPosition = vertical ? rect.top : rect.left;
    const scrollPosition = getScrollPosition();
    
    // Если используется контейнер, нужно учитывать его позицию
    let containerOffset = 0;
    if (containerRef.current) {
      const containerRect = containerRef.current.getBoundingClientRect();
      containerOffset = vertical ? containerRect.top : containerRect.left;
    }

    let hookPosition: number;

    if (typeof triggerHook === 'string') {
      switch (triggerHook) {
        case 'onEnter':
          hookPosition = vertical ? viewportHeight : viewportWidth;
          break;
        case 'onLeave':
          hookPosition = 0;
          break;
        case 'onCenter':
          hookPosition = viewportSize / 2;
          break;
        default:
          hookPosition = viewportSize * 0.5;
      }
    } else {
      hookPosition = viewportSize * triggerHook;
    }

    return scrollPosition + elementPosition - hookPosition + offset - containerOffset;
  }, [vertical, getViewportSize, getScrollPosition]);

  /**
   * Вычисляет длительность сцены
   */
  const getDuration = useCallback((
    duration: number | string | undefined,
    element: HTMLElement
  ): number => {
    if (typeof window === 'undefined') return 0;
    if (!duration) return 0;
    if (typeof duration === 'number') return duration;
    
    // Процентное значение
    const match = duration.match(/^(\d+(?:\.\d+)?)%$/);
    if (match) {
      const percent = parseFloat(match[1]) / 100;
      const viewportSize = vertical ? window.innerHeight : window.innerWidth;
      return viewportSize * percent;
    }
    
    return 0;
  }, [vertical]);

  /**
   * Обновляет состояние всех сцен
   */
  const updateScenes = useCallback(() => {
    if (!isActive || typeof window === 'undefined') return;

    const currentScroll = getScrollPosition();

    scenesRef.current.forEach((scene, id) => {
      if (!scene.element) return;

      const config = { ...globalSceneOptions, ...scene.config };
      const triggerHook = config.triggerHook ?? 0.5;
      const offset = config.offset ?? 0;
      const duration = getDuration(config.duration, scene.element);
      const reverse = config.reverse !== false;

      const triggerPosition = getTriggerPosition(scene.element, triggerHook, offset);
      const sceneStart = triggerPosition;
      const sceneEnd = sceneStart + duration;

      let newState: SceneState = 'before';
      let newProgress = 0;

      if (currentScroll < sceneStart) {
        newState = 'before';
        newProgress = 0;
      } else if (currentScroll >= sceneStart && (duration === 0 || currentScroll <= sceneEnd)) {
        newState = 'during';
        newProgress = duration === 0 ? 1 : (currentScroll - sceneStart) / duration;
        newProgress = Math.max(0, Math.min(1, newProgress));
      } else {
        newState = 'after';
        newProgress = 1;
      }

      const scrollDirection = currentScroll > (scene.scrollPosition ?? 0) ? 'down' : 'up';
      scene.scrollPosition = currentScroll;

      // Вызываем callbacks при изменении состояния
      if (newState !== scene.state) {
        if (newState === 'during' && scene.state === 'before') {
          config.onEnter?.({ progress: newProgress, state: 'enter' });
          config.onStateChange?.({ state: 'during' });
        } else if (newState === 'after' && scene.state === 'during') {
          config.onLeave?.({ progress: newProgress, state: 'leave' });
          config.onStateChange?.({ state: 'after' });
        } else if (newState === 'before' && scene.state === 'during' && reverse) {
          config.onLeave?.({ progress: newProgress, state: 'leave' });
          config.onStateChange?.({ state: 'before' });
        }
      }

      // Вызываем onProgress при изменении прогресса
      if (newProgress !== scene.progress) {
        config.onProgress?.({ progress: newProgress });
      }

      scene.state = newState;
      scene.progress = newProgress;
    });

    rafIdRef.current = requestAnimationFrame(updateScenes);
  }, [isActive, vertical, globalSceneOptions, getTriggerPosition, getDuration, getScrollPosition]);

  /**
   * Регистрирует новую сцену
   */
  const registerScene = useCallback((
    id: string,
    element: HTMLElement | null,
    config: ScrollSceneConfig
  ) => {
    scenesRef.current.set(id, {
      id,
      config,
      element,
      state: 'before',
      progress: 0,
      scrollPosition: typeof window !== 'undefined' ? getScrollPosition() : 0,
    });

    if (logLevel > 0) {
      console.log(`[ScrollController] Scene registered: ${id}`, config);
    }
  }, [logLevel, getScrollPosition]);

  /**
   * Удаляет сцену
   */
  const unregisterScene = useCallback((id: string) => {
    scenesRef.current.delete(id);
    if (logLevel > 0) {
      console.log(`[ScrollController] Scene unregistered: ${id}`);
    }
  }, [logLevel]);

  /**
   * Получает состояние сцены
   */
  const getSceneState = useCallback((id: string) => {
    return scenesRef.current.get(id);
  }, []);

  // Подписка на события скролла контейнера
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const scrollElement = containerRef.current || window;
    const handleScroll = () => {
      // Обновление происходит через requestAnimationFrame
    };

    scrollElement.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      scrollElement.removeEventListener('scroll', handleScroll);
    };
  }, [container]);

  // Инициализация и очистка
  useEffect(() => {
    if (isActive) {
      updateScenes();
    }

    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [isActive, updateScenes]);

  return {
    registerScene,
    unregisterScene,
    getSceneState,
    isActive,
    setIsActive,
  };
};
