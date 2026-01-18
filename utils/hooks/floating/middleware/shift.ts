/**
 * Middleware для сдвига элемента для сохранения видимости
 * Основано на концепциях Floating UI
 */

import type { Middleware, MiddlewareArguments, MiddlewareReturn } from '../types';
import { detectOverflow } from '@/utils/helpers/floating/detectOverflow';
import { getRootBoundary } from '@/utils/helpers/floating/detectOverflow';

export interface ShiftOptions {
  /** Отступ для определения коллизий */
  padding?: number | { top?: number; right?: number; bottom?: number; left?: number };
  /** Граница для определения переполнения */
  boundary?: Element | 'clippingAncestors' | 'viewport';
  /** Root boundary */
  rootBoundary?: 'viewport' | 'document';
  /** Alt boundary */
  altBoundary?: boolean;
  /** Ограничение по главной оси */
  mainAxis?: boolean;
  /** Ограничение по поперечной оси */
  crossAxis?: boolean;
  /** Ограничение по обеим осям */
  limiter?: {
    fn: (args: { x: number; y: number }) => { x: number; y: number };
  };
}

/**
 * Middleware для сдвига элемента
 */
export function shift(options: ShiftOptions = {}): Middleware {
  const {
    padding = 0,
    boundary = 'clippingAncestors',
    rootBoundary = 'viewport',
    altBoundary = false,
    mainAxis = true,
    crossAxis = false,
    limiter,
  } = options;

  return {
    name: 'shift',
    async fn(middlewareArguments: MiddlewareArguments): Promise<MiddlewareReturn> {
      const { x, y, rects, elements, placement } = middlewareArguments;

      if (typeof window === 'undefined') {
        return {};
      }

      const element = altBoundary ? elements.floating : elements.reference;
      const elementForBoundary = isElement(element) ? element : (isElement(elements.reference) ? elements.reference : elements.floating);
      if (!isElement(elementForBoundary)) {
        return {};
      }

      const rootBoundaryRect = getRootBoundary(elementForBoundary);
      const boundaryRect =
        rootBoundary === 'viewport'
          ? rootBoundaryRect
          : { x: 0, y: 0, width: 0, height: 0 };

      const overflow = await detectOverflow({
        element: elements.floating,
        boundary: boundary === 'viewport' ? 'viewport' : element,
        rootBoundary: boundaryRect,
        padding,
      });

      const isYAxis = placement.startsWith('top') || placement.startsWith('bottom');
      const isStart = placement.includes('start');
      const isEnd = placement.includes('end');

      let coords = { x, y };

      if (mainAxis) {
        const mainAxisOverflow = isYAxis ? overflow.top + overflow.bottom : overflow.left + overflow.right;
        if (mainAxisOverflow > 0) {
          if (isYAxis) {
            coords.y = y + overflow.top - overflow.bottom;
          } else {
            coords.x = x + overflow.left - overflow.right;
          }
        }
      }

      if (crossAxis) {
        const crossAxisOverflow = isYAxis ? overflow.left + overflow.right : overflow.top + overflow.bottom;
        if (crossAxisOverflow > 0) {
          if (isYAxis) {
            if (isStart) {
              coords.x = x - overflow.left;
            } else if (isEnd) {
              coords.x = x + overflow.right;
            } else {
              coords.x = x + (overflow.right - overflow.left) / 2;
            }
          } else {
            if (isStart) {
              coords.y = y - overflow.top;
            } else if (isEnd) {
              coords.y = y + overflow.bottom;
            } else {
              coords.y = y + (overflow.bottom - overflow.top) / 2;
            }
          }
        }
      }

      if (limiter) {
        coords = limiter.fn(coords);
      }

      return {
        x: coords.x,
        y: coords.y,
        data: {
          ...middlewareArguments.middlewareData.shift,
          x: coords.x - x,
          y: coords.y - y,
        },
      };
    },
  };
}

function isElement(value: unknown): value is Element {
  return typeof window !== 'undefined' && value instanceof Element;
}
