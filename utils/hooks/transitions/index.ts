/**
 * Barrel export для page transitions
 * Экспортирует все хуки для работы с переходами между страницами
 */

export { usePageTransition } from './usePageTransition';
export { usePrefetch } from './usePrefetch';
export { useTransitionRules } from './useTransitionRules';
export { usePageView } from './usePageView';

export type {
  PageTransitionConfig,
  PrefetchConfig,
  TransitionRulesConfig,
  PageViewConfig,
  TransitionContext,
  PageInfo,
  TransitionRule,
  TransitionDirection,
  TransitionType,
  TransitionTypeConfig,
} from './types';
