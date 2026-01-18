/**
 * Middleware для скрытия элемента при полном перекрытии
 * Основано на концепциях Floating UI
 */

import type { Middleware, MiddlewareArguments, MiddlewareReturn } from '../types';
import { detectOverflow } from '@/utils/helpers/floating/detectOverflow';
import { getRootBoundary } from '@/utils/helpers/floating/detectOverflow';

export interface HideOptions {
  /** Стратегия скрытия */
  strategy?: 'referenceHidden' | 'escaped';
  /** Граница для определения переполнения */
  boundary?: Element | 'clippingAncestors' | 'viewport';
  /** Root boundary */
  rootBoundary?: 'viewport' | 'document';
  /** Alt boundary */
  altBoundary?: boolean;
}

/**
 * Middleware для скрытия элемента
 */
export function hide(options: HideOptions = {}): Middleware {
  const {
    strategy = 'referenceHidden',
    boundary = 'clippingAncestors',
    rootBoundary = 'viewport',
    altBoundary = false,
  } = options;

  return {
    name: 'hide',
    async fn(middlewareArguments: MiddlewareArguments): Promise<MiddlewareReturn> {
      const { elements, rects } = middlewareArguments;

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
      });

      if (strategy === 'referenceHidden') {
        const referenceOverflow = await detectOverflow({
          element: elements.reference,
          boundary: boundary === 'viewport' ? 'viewport' : element,
          rootBoundary: boundaryRect,
          altBoundary: true,
        });

        const isHidden =
          referenceOverflow.top >= 0 &&
          referenceOverflow.right >= 0 &&
          referenceOverflow.bottom >= 0 &&
          referenceOverflow.left >= 0;

        return {
          data: {
            ...middlewareArguments.middlewareData.hide,
            referenceHidden: isHidden,
          },
        };
      }

      const isEscaped =
        overflow.top < 0 ||
        overflow.right < 0 ||
        overflow.bottom < 0 ||
        overflow.left < 0;

      return {
        data: {
          ...middlewareArguments.middlewareData.hide,
          escaped: isEscaped,
        },
      };
    },
  };
}

function isElement(value: unknown): value is Element {
  return typeof window !== 'undefined' && value instanceof Element;
}
