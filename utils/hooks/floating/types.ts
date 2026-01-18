/**
 * Типы для системы позиционирования плавающих элементов
 * Основано на концепциях Floating UI
 */

import type React from 'react';

/**
 * Стратегия позиционирования
 */
export type PositioningStrategy = 'absolute' | 'fixed';

/**
 * Размещение элемента относительно reference элемента
 */
export type Placement =
  | 'top'
  | 'top-start'
  | 'top-end'
  | 'bottom'
  | 'bottom-start'
  | 'bottom-end'
  | 'left'
  | 'left-start'
  | 'left-end'
  | 'right'
  | 'right-start'
  | 'right-end';

/**
 * Выравнивание по оси
 */
export type Alignment = 'start' | 'end';

/**
 * Сторона размещения
 */
export type Side = 'top' | 'right' | 'bottom' | 'left';

/**
 * Виртуальный элемент для позиционирования
 * Позволяет позиционировать относительно координат, а не DOM элементов
 */
export interface VirtualElement {
  getBoundingClientRect(): DOMRect;
  getClientRects?(): DOMRectList;
  contextElement?: Element;
}

/**
 * Reference элемент (якорь для позиционирования)
 */
export type ReferenceElement = Element | VirtualElement;

/**
 * Floating элемент (позиционируемый элемент)
 */
export type FloatingElement = HTMLElement;

/**
 * Координаты позиции
 */
export interface Coords {
  x: number;
  y: number;
}

/**
 * Размеры элемента
 */
export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

/**
 * Результат вычисления позиции
 */
export interface ComputePositionReturn {
  x: number;
  y: number;
  placement: Placement;
  strategy: PositioningStrategy;
  middlewareData: MiddlewareData;
}

/**
 * Данные middleware
 */
export interface MiddlewareData {
  [key: string]: unknown;
}

/**
 * Контекст для middleware
 */
export interface MiddlewareArguments {
  x: number;
  y: number;
  initialPlacement: Placement;
  placement: Placement;
  strategy: PositioningStrategy;
  middlewareData: MiddlewareData;
  rects: {
    reference: Rect;
    floating: Rect;
  };
  elements: {
    reference: ReferenceElement;
    floating: FloatingElement;
  };
  platform: Platform;
}

/**
 * Результат работы middleware
 */
export interface MiddlewareReturn {
  x?: number;
  y?: number;
  data?: Record<string, unknown>;
  reset?: boolean | { placement?: Placement; rects?: boolean | Rect };
}

/**
 * Middleware функция
 */
export interface Middleware {
  name: string;
  fn: (args: MiddlewareArguments) => MiddlewareReturn | Promise<MiddlewareReturn>;
}

/**
 * Платформа для работы с DOM
 */
export interface Platform {
  getElementRects(args: {
    reference: ReferenceElement;
    floating: FloatingElement;
    strategy: PositioningStrategy;
  }): Promise<{
    reference: Rect;
    floating: Rect;
  }>;
  getClippingRect(args: {
    element: Element;
    boundary: Boundary;
    rootBoundary: RootBoundary;
    strategy: PositioningStrategy;
  }): Promise<Rect>;
  getDimensions(element: Element): Promise<{ width: number; height: number }>;
  getOffsetParent?(element: Element): Promise<Element | null>;
  isElement?(value: unknown): value is Element;
  getDocumentElement?(element: Element): HTMLElement;
  getClientRects?(element: Element): Promise<DOMRectList>;
  isRTL?(element: Element): Promise<boolean>;
  detectOverflow?(args: DetectOverflowOptions): Promise<Overflow>;
}

/**
 * Граница для определения переполнения
 */
export type Boundary = Element | 'clippingAncestors' | 'viewport' | Rect;

/**
 * Корневая граница
 */
export interface RootBoundary {
  x: number;
  y: number;
  width: number;
  height: number;
}

/**
 * Опции для detectOverflow
 */
export interface DetectOverflowOptions {
  element: Element;
  boundary: Boundary;
  rootBoundary: RootBoundary;
  elementContext?: 'reference' | 'floating';
  altBoundary?: boolean;
  padding?: number | Partial<{ top: number; right: number; bottom: number; left: number }>;
}

/**
 * Переполнение элемента границами
 */
export interface Overflow {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

/**
 * Опции для useFloatingPosition
 */
export interface UseFloatingPositionOptions {
  /** Размещение элемента */
  placement?: Placement;
  /** Стратегия позиционирования */
  strategy?: PositioningStrategy;
  /** Middleware для расширения функциональности */
  middleware?: Middleware[];
  /** Платформа для работы с DOM */
  platform?: Partial<Platform>;
  /** Элементы для позиционирования */
  elements?: {
    reference?: ReferenceElement | null;
    floating?: FloatingElement | null;
  };
}

/**
 * Возвращаемое значение useFloatingPosition
 */
export interface UseFloatingPositionReturn {
  /** Координаты x и y для позиционирования */
  x: number | null;
  y: number | null;
  /** Текущее размещение */
  placement: Placement;
  /** Стратегия позиционирования */
  strategy: PositioningStrategy;
  /** Данные от middleware */
  middlewareData: MiddlewareData;
  /** Обновление позиции */
  update: () => void;
  /** Refs для элементов */
  refs: {
    reference: React.MutableRefObject<ReferenceElement | null>;
    floating: React.MutableRefObject<FloatingElement | null>;
    setReference: (node: ReferenceElement | null) => void;
    setFloating: (node: FloatingElement | null) => void;
  };
  /** Элементы */
  elements: {
    reference: ReferenceElement | null;
    floating: FloatingElement | null;
  };
}

/**
 * Опции для autoUpdate
 */
export interface AutoUpdateOptions {
  /** Обновлять при скролле предков */
  ancestorScroll?: boolean;
  /** Обновлять при ресайзе предков */
  ancestorResize?: boolean;
  /** Обновлять при ресайзе элементов */
  elementResize?: boolean;
  /** Обновлять при layout shift */
  layoutShift?: boolean;
  /** Обновлять на каждом кадре анимации */
  animationFrame?: boolean;
}

/**
 * Опции для хуков взаимодействий
 */
export interface InteractionOptions {
  /** Включено ли взаимодействие */
  enabled?: boolean;
  /** Обработчик открытия */
  onOpenChange?: (open: boolean) => void;
}

/**
 * Опции для useClick
 */
export interface UseClickOptions extends InteractionOptions {
  /** Открывать при клике на reference */
  toggle?: boolean;
  /** Игнорировать клики на floating элемент */
  ignoreMouse?: boolean;
  /** Игнорировать клавиатурные события */
  keyboardHandlers?: boolean;
}

/**
 * Опции для useHover
 */
export interface UseHoverOptions extends InteractionOptions {
  /** Задержка перед открытием (мс) */
  openDelay?: number;
  /** Задержка перед закрытием (мс) */
  closeDelay?: number;
  /** Оставаться открытым при наведении на floating */
  restMs?: number;
  /** Игнорировать события мыши */
  mouseOnly?: boolean;
  /** Обработчик движения мыши */
  handleClose?: (context: { onClose: () => void }) => void;
}

/**
 * Опции для useDismiss
 */
export interface UseDismissOptions extends InteractionOptions {
  /** Закрывать при клике вне элемента */
  outsidePress?: boolean;
  /** Закрывать при нажатии Escape */
  escapeKey?: boolean;
  /** Закрывать при потере фокуса */
  focusLoss?: boolean;
  /** Элементы, клики по которым игнорируются */
  outsidePressEvent?: 'pointerdown' | 'mousedown' | 'click';
  /** Обработчик закрытия */
  onDismiss?: () => void;
}

/**
 * Опции для useFocus
 */
export interface UseFocusOptions extends InteractionOptions {
  /** Открывать при фокусе */
  visible?: boolean;
  /** Закрывать при потере фокуса */
  onlyKeyboard?: boolean;
}

/**
 * Возвращаемое значение хуков взаимодействий
 */
export interface UseInteractionReturn {
  /** Свойства для reference элемента */
  getReferenceProps: (props?: Record<string, unknown>) => Record<string, unknown>;
  /** Свойства для floating элемента */
  getFloatingProps: (props?: Record<string, unknown>) => Record<string, unknown>;
}
