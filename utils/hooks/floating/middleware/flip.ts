/**
 * Middleware для автоматического переворота элемента при коллизиях
 * Основано на концепциях Floating UI
 */

import type { Middleware, MiddlewareArguments, MiddlewareReturn, Placement } from '../types';
import { detectOverflow } from '@/utils/helpers/floating/detectOverflow';
import { getRootBoundary } from '@/utils/helpers/floating/detectOverflow';

export interface FlipOptions {
  /** Основное размещение */
  mainAxis?: boolean;
  /** Поперечное размещение */
  crossAxis?: boolean;
  /** Fallback размещения */
  fallbackPlacements?: Placement[];
  /** Отступ для определения коллизий */
  padding?: number | { top?: number; right?: number; bottom?: number; left?: number };
  /** Граница для определения переполнения */
  boundary?: Element | 'clippingAncestors' | 'viewport';
  /** Root boundary */
  rootBoundary?: 'viewport' | 'document';
  /** Alt boundary */
  altBoundary?: boolean;
  /** Flip alignment */
  flipAlignment?: boolean;
}

/**
 * Получить противоположное размещение
 */
function getOppositePlacement(placement: Placement): Placement {
  const hash: Record<string, Placement> = {
    left: 'right',
    right: 'left',
    bottom: 'top',
    top: 'bottom',
  };

  return placement.replace(/left|right|bottom|top/g, (matched) => hash[matched]) as Placement;
}

/**
 * Получить противоположное выравнивание
 */
function getOppositeAlignmentPlacement(placement: Placement): Placement {
  const hash: Record<string, Placement> = {
    start: 'end',
    end: 'start',
  };

  return placement.replace(/start|end/g, (matched) => hash[matched]) as Placement;
}

/**
 * Получить список размещений для проверки
 */
function getExpandedPlacements(placement: Placement): Placement[] {
  const oppositePlacement = getOppositePlacement(placement);
  const alignment = placement.split('-')[1];
  
  return [
    placement,
    getOppositeAlignmentPlacement(placement),
    oppositePlacement,
    getOppositeAlignmentPlacement(oppositePlacement),
  ] as Placement[];
}

/**
 * Middleware для автоматического переворота
 */
export function flip(options: FlipOptions = {}): Middleware {
  const {
    mainAxis = true,
    crossAxis = true,
    fallbackPlacements,
    padding = 0,
    boundary = 'clippingAncestors',
    rootBoundary = 'viewport',
    altBoundary = false,
    flipAlignment = true,
  } = options;

  return {
    name: 'flip',
    async fn(middlewareArguments: MiddlewareArguments): Promise<MiddlewareReturn> {
      const { x, y, placement, rects, middlewareData, elements } = middlewareArguments;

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

      const placements =
        fallbackPlacements ||
        getExpandedPlacements(placement);

      const overflow = await detectOverflow({
        element: elements.floating,
        boundary: boundary === 'viewport' ? 'viewport' : element,
        rootBoundary: boundaryRect,
        padding,
      });

      const overflows = placements.map((placement) => ({
        placement,
        overflows: {
          top: overflow.top,
          right: overflow.right,
          bottom: overflow.bottom,
          left: overflow.left,
        },
      }));

      // Найти размещение без переполнения
      const fitsIndex = overflows.findIndex(
        (item) =>
          item.overflows.top >= 0 &&
          item.overflows.right >= 0 &&
          item.overflows.bottom >= 0 &&
          item.overflows.left >= 0
      );

      if (fitsIndex >= 0) {
        return {
          data: {
            ...middlewareData.flip,
            index: fitsIndex,
            overflows: overflows[fitsIndex].overflows,
          },
          placement: overflows[fitsIndex].placement,
        };
      }

      // Если не найдено, выбрать размещение с минимальным переполнением
      const minOverflowIndex = overflows.reduce(
        (minIndex, item, index) => {
          const totalOverflow =
            item.overflows.top +
            item.overflows.right +
            item.overflows.bottom +
            item.overflows.left;
          const minTotalOverflow =
            overflows[minIndex].overflows.top +
            overflows[minIndex].overflows.right +
            overflows[minIndex].overflows.bottom +
            overflows[minIndex].overflows.left;

          return totalOverflow < minTotalOverflow ? index : minIndex;
        },
        0
      );

      return {
        data: {
          ...middlewareData.flip,
          index: minOverflowIndex,
          overflows: overflows[minOverflowIndex].overflows,
        },
        placement: overflows[minOverflowIndex].placement,
      };
    },
  };
}

function isElement(value: unknown): value is Element {
  return typeof window !== 'undefined' && value instanceof Element;
}
