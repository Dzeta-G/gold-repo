/**
 * Вычисление позиции плавающего элемента
 * Основано на концепциях Floating UI
 */

import type {
  ComputePositionReturn,
  Middleware,
  MiddlewareArguments,
  MiddlewareData,
  Placement,
  Platform,
  PositioningStrategy,
  ReferenceElement,
  Rect,
} from './types';
import { getBoundingClientRect } from '@/utils/helpers/floating';
import { detectOverflow } from '@/utils/helpers/floating/detectOverflow';
import { getRootBoundary } from '@/utils/helpers/floating/detectOverflow';

/**
 * Вычислить координаты из размещения
 */
function computeCoordsFromPlacement(
  rects: { reference: Rect; floating: Rect },
  placement: Placement,
  rtl: boolean
): { x: number; y: number } {
  const { reference, floating } = rects;
  const isRTL = rtl;

  const side = placement.split('-')[0] as 'top' | 'right' | 'bottom' | 'left';
  const alignment = placement.split('-')[1] as 'start' | 'end' | undefined;

  let x = 0;
  let y = 0;

  switch (side) {
    case 'top':
      y = reference.y - floating.height;
      break;
    case 'bottom':
      y = reference.y + reference.height;
      break;
    case 'left':
      x = reference.x - floating.width;
      break;
    case 'right':
      x = reference.x + reference.width;
      break;
  }

  if (alignment) {
    if (side === 'top' || side === 'bottom') {
      if (alignment === 'start') {
        x = reference.x;
      } else if (alignment === 'end') {
        x = reference.x + reference.width - floating.width;
      } else {
        x = reference.x + (reference.width - floating.width) / 2;
      }
    } else {
      if (alignment === 'start') {
        y = reference.y;
      } else if (alignment === 'end') {
        y = reference.y + reference.height - floating.height;
      } else {
        y = reference.y + (reference.height - floating.height) / 2;
      }
    }
  } else {
    // Центрирование
    if (side === 'top' || side === 'bottom') {
      x = reference.x + (reference.width - floating.width) / 2;
    } else {
      y = reference.y + (reference.height - floating.height) / 2;
    }
  }

  return { x, y };
}

/**
 * Вычислить позицию плавающего элемента
 */
export async function computePosition(
  reference: ReferenceElement,
  floating: HTMLElement,
  config: {
    placement?: Placement;
    strategy?: PositioningStrategy;
    middleware?: Middleware[];
    platform?: Partial<Platform>;
  }
): Promise<ComputePositionReturn> {
  const {
    placement = 'bottom',
    strategy = 'absolute',
    middleware = [],
    platform: platformPartial = {},
  } = config;

  const platform = {
    ...createDefaultPlatform(),
    ...platformPartial,
    detectOverflow: platformPartial.detectOverflow || detectOverflow,
  };

  const validMiddleware = middleware.filter(Boolean) as Middleware[];
  const rtl = await platform.isRTL?.(floating) ?? false;

  let rects = await platform.getElementRects({ reference, floating, strategy });
  let { x, y } = computeCoordsFromPlacement(rects, placement, rtl);
  let statefulPlacement = placement;
  let middlewareData: MiddlewareData = {};
  let resetCount = 0;

  for (let i = 0; i < validMiddleware.length; i++) {
    const { name, fn } = validMiddleware[i];

    const middlewareArgs: MiddlewareArguments = {
      x,
      y,
      initialPlacement: placement,
      placement: statefulPlacement,
      strategy,
      middlewareData,
      rects,
      platform: {
        ...platform,
        detectOverflow: platform.detectOverflow || detectOverflow,
      },
      elements: { reference, floating },
    };

    const result = await fn(middlewareArgs);

    x = result.x ?? x;
    y = result.y ?? y;

    middlewareData = {
      ...middlewareData,
      [name]: {
        ...middlewareData[name],
        ...result.data,
      },
    };

    if (result.reset && resetCount <= 50) {
      resetCount++;

      if (typeof result.reset === 'object') {
        if (result.reset.placement) {
          statefulPlacement = result.reset.placement;
        }

        if (result.reset.rects) {
          rects =
            result.reset.rects === true
              ? await platform.getElementRects({ reference, floating, strategy })
              : result.reset.rects;
        }

        ({ x, y } = computeCoordsFromPlacement(rects, statefulPlacement, rtl));
      }

      i = -1;
    }
  }

  return {
    x,
    y,
    placement: statefulPlacement,
    strategy,
    middlewareData,
  };
}

/**
 * Создать платформу по умолчанию
 */
function createDefaultPlatform(): Platform {
  return {
    async getElementRects({ reference, floating }) {
      const referenceRect = getBoundingClientRect(reference);
      const floatingRect = getBoundingClientRect(floating);

      return {
        reference: {
          x: referenceRect.x,
          y: referenceRect.y,
          width: referenceRect.width,
          height: referenceRect.height,
        },
        floating: {
          x: floatingRect.x,
          y: floatingRect.y,
          width: floatingRect.width,
          height: floatingRect.height,
        },
      };
    },

    async getClippingRect({ element, boundary, rootBoundary }) {
      if (typeof window === 'undefined') {
        return { x: 0, y: 0, width: 0, height: 0 };
      }

      const docElement = getDocumentElement(element);
      const rootBoundaryRect =
        rootBoundary === 'viewport'
          ? { x: 0, y: 0, width: docElement.clientWidth, height: docElement.clientHeight }
          : rootBoundary;

      if (boundary === 'viewport') {
        return rootBoundaryRect;
      }

      if (typeof boundary === 'object' && 'x' in boundary) {
        return boundary;
      }

      if (boundary === 'clippingAncestors') {
        const ancestors = getOverflowAncestors(element);
        const firstClippingAncestor = ancestors[0];
        
        if (firstClippingAncestor) {
          const rect = getBoundingClientRect(firstClippingAncestor);
          return {
            x: rect.left,
            y: rect.top,
            width: rect.width,
            height: rect.height,
          };
        }
      }

      const boundaryElement = boundary as Element;
      if (boundaryElement) {
        const rect = getBoundingClientRect(boundaryElement);
        return {
          x: rect.left,
          y: rect.top,
          width: rect.width,
          height: rect.height,
        };
      }

      return rootBoundaryRect;
    },

    async getDimensions(element) {
      const rect = getBoundingClientRect(element);
      return {
        width: rect.width,
        height: rect.height,
      };
    },

    async getOffsetParent(element) {
      const offsetParent = (element as HTMLElement).offsetParent;
      return offsetParent && offsetParent !== document.body ? offsetParent : null;
    },

    isElement(value) {
      return typeof window !== 'undefined' && value instanceof Element;
    },

    getDocumentElement(element) {
      return element.ownerDocument?.documentElement || document.documentElement;
    },

    async getClientRects(element) {
      if ('getClientRects' in element && typeof element.getClientRects === 'function') {
        return element.getClientRects();
      }
      return [] as unknown as DOMRectList;
    },

    async isRTL(element) {
      if (typeof window === 'undefined') return false;
      return window.getComputedStyle(element).direction === 'rtl';
    },
  };
}

function getDocumentElement(element: Element): HTMLElement {
  return element.ownerDocument?.documentElement || document.documentElement;
}

function getOverflowAncestors(element: Element): Element[] {
  if (typeof window === 'undefined') return [];
  
  const ancestors: Element[] = [];
  let current: Element | null = element;

  while (current) {
    const overflow = window.getComputedStyle(current).overflow;
    if (['auto', 'scroll', 'hidden', 'clip'].includes(overflow)) {
      ancestors.push(current);
    }
    current = current.parentElement;
  }

  return ancestors;
}
