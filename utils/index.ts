/**
 * Главный файл экспорта всех утилит
 */

// Hooks
export { useTheme } from './hooks/useTheme';

// Scroll Animations
export {
  useScrollController,
  useScrollReveal,
  useScrollPin,
  useScrollParallax,
  useScrollVelocity,
  useScrollGSAP,
  type ScrollSceneConfig,
  type ScrollControllerOptions,
  type ScrollRevealConfig,
  type ScrollPinConfig,
  type ScrollParallaxConfig,
  type ScrollVelocityConfig,
  type ScrollGSAPConfig,
  type TriggerHook,
  type SceneDuration,
  type SceneState,
  type SceneEvent,
} from './hooks/scroll';

// Page Transitions
export {
  usePageTransition,
  usePrefetch,
  useTransitionRules,
  usePageView,
  type PageTransitionConfig,
  type PrefetchConfig,
  type TransitionRulesConfig,
  type PageViewConfig,
  type TransitionContext,
  type PageInfo,
  type TransitionRule,
  type TransitionDirection,
  type TransitionType,
  type TransitionTypeConfig,
} from './hooks/transitions';

// DevTool Protection
export {
  useDisableDevtool,
  useDevToolStatus,
  DetectorType,
  type DisableDevtoolConfig,
  type DisableDevtoolResult,
  type IDisableDevtool,
} from './hooks/devtool';

// Validation Helpers
export {
  isDefined,
  isObject,
  isPlainObject,
  isFunction,
  isBoolean,
  isString,
  isNonEmptyString,
  isNumber,
  isInteger,
  isInRange,
  isInArray,
  invalidParameterError,
} from './helpers/validation';

// Image Helpers
export {
  IMAGE_FORMATS,
  IMAGE_SIZES,
  isValidImageUrl,
  getImageFormat,
  getOptimizedImageUrl,
  generateSrcSet,
  generateSizes,
  validateImageDimensions,
  getImageSize,
  type ImageFormat,
  type ImageSize,
  type OptimizedImageOptions,
} from './helpers/image';

// Floating Positioning
export {
  useFloatingPosition,
  offset,
  flip,
  shift,
  arrow,
  hide,
  useClick,
  useHover,
  useDismiss,
  useFocus,
  computePosition,
  createPlatform,
  type PositioningStrategy,
  type Placement,
  type Alignment,
  type Side,
  type VirtualElement,
  type ReferenceElement,
  type FloatingElement,
  type Coords,
  type Rect,
  type ComputePositionReturn,
  type MiddlewareData,
  type MiddlewareArguments,
  type MiddlewareReturn,
  type Middleware,
  type Platform,
  type Boundary,
  type RootBoundary,
  type DetectOverflowOptions,
  type Overflow,
  type UseFloatingPositionOptions,
  type UseFloatingPositionReturn,
  type AutoUpdateOptions,
  type InteractionOptions,
  type UseClickOptions,
  type UseHoverOptions,
  type UseDismissOptions,
  type UseFocusOptions,
  type UseInteractionReturn,
} from './hooks/floating';
