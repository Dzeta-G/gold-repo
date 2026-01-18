/**
 * Barrel export для scroll-анимаций
 * Экспортирует все хуки и типы для работы со scroll-эффектами
 */

export { useScrollController } from './useScrollController';
export { useScrollReveal } from './useScrollReveal';
export { useScrollPin } from './useScrollPin';
export { useScrollParallax } from './useScrollParallax';
export { useScrollVelocity } from './useScrollVelocity';
export { useScrollGSAP } from './useScrollGSAP';

export type {
  ScrollSceneConfig,
  ScrollControllerOptions,
  ScrollRevealConfig,
  ScrollPinConfig,
  ScrollParallaxConfig,
  ScrollVelocityConfig,
  ScrollGSAPConfig,
  TriggerHook,
  SceneDuration,
  SceneState,
  SceneEvent,
} from './types';
