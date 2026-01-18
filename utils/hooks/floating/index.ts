/**
 * Barrel export для системы позиционирования плавающих элементов
 */

// Основной хук
export { useFloatingPosition } from './useFloatingPosition';

// Middleware
export * from './middleware';

// Хуки взаимодействий
export * from './interactions';

// Типы
export type {
  PositioningStrategy,
  Placement,
  Alignment,
  Side,
  VirtualElement,
  ReferenceElement,
  FloatingElement,
  Coords,
  Rect,
  ComputePositionReturn,
  MiddlewareData,
  MiddlewareArguments,
  MiddlewareReturn,
  Middleware,
  Platform,
  Boundary,
  RootBoundary,
  DetectOverflowOptions,
  Overflow,
  UseFloatingPositionOptions,
  UseFloatingPositionReturn,
  AutoUpdateOptions,
  InteractionOptions,
  UseClickOptions,
  UseHoverOptions,
  UseDismissOptions,
  UseFocusOptions,
  UseInteractionReturn,
} from './types';

// Утилиты
export { computePosition } from './computePosition';
export { createPlatform } from './platform';
