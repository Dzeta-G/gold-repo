/**
 * Middleware для позиционирования стрелок
 * Основано на концепциях Floating UI
 */

import type { Middleware, MiddlewareArguments, MiddlewareReturn } from '../types';

export interface ArrowOptions {
  /** Элемент стрелки */
  element: HTMLElement | { current: HTMLElement | null } | null;
  /** Отступ от края */
  padding?: number | { top?: number; right?: number; bottom?: number; left?: number };
}

/**
 * Middleware для позиционирования стрелок
 */
export function arrow(options: ArrowOptions): Middleware {
  const { element, padding = 0 } = options;

  return {
    name: 'arrow',
    async fn(middlewareArguments: MiddlewareArguments): Promise<MiddlewareReturn> {
      const { placement, rects, middlewareData } = middlewareArguments;

      if (!element) {
        return {};
      }

      const arrowElement =
        'current' in element ? element.current : element;

      if (!arrowElement) {
        return {};
      }

      const arrowRect = arrowElement.getBoundingClientRect();
      const paddingObject =
        typeof padding === 'number'
          ? { top: padding, right: padding, bottom: padding, left: padding }
          : { top: 0, right: 0, bottom: 0, left: 0, ...padding };

      const isYAxis = placement.startsWith('top') || placement.startsWith('bottom');
      const isStart = placement.includes('start');
      const isEnd = placement.includes('end');

      let x = 0;
      let y = 0;

      if (isYAxis) {
        // Вертикальное размещение
        const referenceWidth = rects.reference.width;
        const floatingWidth = rects.floating.width;
        const arrowWidth = arrowRect.width;

        if (isStart) {
          x = referenceWidth / 2 - arrowWidth / 2;
        } else if (isEnd) {
          x = floatingWidth - referenceWidth / 2 - arrowWidth / 2;
        } else {
          x = (floatingWidth - arrowWidth) / 2;
        }

        if (placement.startsWith('top')) {
          y = rects.floating.height - arrowRect.height - paddingObject.bottom;
        } else {
          y = paddingObject.top;
        }
      } else {
        // Горизонтальное размещение
        const referenceHeight = rects.reference.height;
        const floatingHeight = rects.floating.height;
        const arrowHeight = arrowRect.height;

        if (isStart) {
          y = referenceHeight / 2 - arrowHeight / 2;
        } else if (isEnd) {
          y = floatingHeight - referenceHeight / 2 - arrowHeight / 2;
        } else {
          y = (floatingHeight - arrowHeight) / 2;
        }

        if (placement.startsWith('left')) {
          x = rects.floating.width - arrowRect.width - paddingObject.right;
        } else {
          x = paddingObject.left;
        }
      }

      return {
        data: {
          ...middlewareData.arrow,
          x,
          y,
          centerOffset: isYAxis
            ? x - (rects.floating.width - arrowRect.width) / 2
            : y - (rects.floating.height - arrowRect.height) / 2,
        },
      };
    },
  };
}
