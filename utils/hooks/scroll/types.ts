/**
 * Типы для системы scroll-анимаций
 * Основано на концепциях ScrollMagic, адаптировано для React
 */

/**
 * Позиция триггера относительно viewport
 * - 0 = верх viewport
 * - 0.5 = центр viewport
 * - 1 = низ viewport
 * - 'onEnter' = когда элемент входит в viewport
 * - 'onLeave' = когда элемент выходит из viewport
 * - 'onCenter' = когда элемент в центре viewport
 */
export type TriggerHook = number | 'onEnter' | 'onLeave' | 'onCenter';

/**
 * Длительность сцены
 * - число в пикселях
 * - строка в процентах ('80%')
 * - 0 для одноразовых триггеров
 */
export type SceneDuration = number | string;

/**
 * Опции для базовой scroll-сцены
 */
export interface ScrollSceneConfig {
  /** Элемент-триггер или ref на элемент */
  triggerElement?: HTMLElement | React.RefObject<HTMLElement> | string | null;
  
  /** Позиция триггера относительно viewport (0-1 или строковые значения) */
  triggerHook?: TriggerHook;
  
  /** Длительность сцены в пикселях или процентах */
  duration?: SceneDuration;
  
  /** Смещение точки триггера в пикселях */
  offset?: number;
  
  /** Обратный ход анимации при скролле назад */
  reverse?: boolean;
  
  /** Callback при входе в сцену */
  onEnter?: (event?: { progress: number; state: 'enter' }) => void;
  
  /** Callback при выходе из сцены */
  onLeave?: (event?: { progress: number; state: 'leave' }) => void;
  
  /** Callback при изменении прогресса (0-1) */
  onProgress?: (event?: { progress: number }) => void;
  
  /** Callback при изменении состояния сцены */
  onStateChange?: (event?: { state: 'before' | 'during' | 'after' }) => void;
}

/**
 * Опции для контроллера scroll-анимаций
 */
export interface ScrollControllerOptions {
  /** Вертикальный скролл (по умолчанию true) */
  vertical?: boolean;
  
  /** Кастомный контейнер для скролла (div элемент) */
  container?: HTMLElement | React.RefObject<HTMLElement> | string | null;
  
  /** Глобальный offset для всех сцен */
  globalSceneOptions?: Partial<ScrollSceneConfig>;
  
  /** Логирование для отладки */
  logLevel?: 0 | 1 | 2;
}

/**
 * Опции для reveal-анимации
 */
export interface ScrollRevealConfig extends ScrollSceneConfig {
  /** CSS класс для применения при reveal */
  revealClass?: string;
  
  /** Начальный CSS класс (если нужен) */
  initialClass?: string;
  
  /** Одноразовая анимация (не реверсируется) */
  once?: boolean;
  
  /** Задержка перед применением класса (мс) */
  delay?: number;
}

/**
 * Опции для pin-анимации
 */
export interface ScrollPinConfig extends ScrollSceneConfig {
  /** Отключать pushFollowers (не создавать gap) */
  pushFollowers?: boolean;
  
  /** CSS класс для pinned состояния */
  pinnedClass?: string;
  
  /** Z-index для pinned элемента */
  zIndex?: number;
}

/**
 * Опции для parallax-анимации
 */
export interface ScrollParallaxConfig extends ScrollSceneConfig {
  /** Скорость движения (1 = обычная скорость, 0.5 = медленнее, 2 = быстрее) */
  speed?: number;
  
  /** Направление движения ('vertical' | 'horizontal') */
  direction?: 'vertical' | 'horizontal';
  
  /** Максимальное смещение в пикселях */
  maxOffset?: number;
}

/**
 * Состояние scroll-сцены
 */
export type SceneState = 'before' | 'during' | 'after';

/**
 * События scroll-сцены
 */
export interface SceneEvent {
  progress: number;
  state: SceneState;
  scrollDirection: 'up' | 'down';
}

/**
 * Опции для Velocity.js анимаций
 */
export interface ScrollVelocityConfig extends ScrollSceneConfig {
  /** Velocity.js анимация (объект с CSS свойствами) */
  animation?: Record<string, string | number>;
  
  /** Опции для Velocity.js */
  velocityOptions?: {
    duration?: number;
    easing?: string;
    queue?: boolean;
  };
}

/**
 * Опции для GSAP анимаций
 */
export interface ScrollGSAPConfig extends ScrollSceneConfig {
  /** GSAP Timeline или Tween */
  tween?: any; // TimelineMax, TweenMax или gsap.timeline()
  
  /** Опции для GSAP */
  gsapOptions?: {
    paused?: boolean;
  };
}
