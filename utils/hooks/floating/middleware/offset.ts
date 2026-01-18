/**
 * Middleware для настройки отступов элемента
 * Основано на концепциях Floating UI
 */

import type { Middleware, MiddlewareArguments, MiddlewareReturn } from '../types';

export interface OffsetOptions {
  /** Отступ в пикселях или функция для вычисления */
  offset?: number | { mainAxis?: number; crossAxis?: number } | ((args: MiddlewareArguments) => { x: number; y: number });
}

/**
 * Middleware для отступов
 */
export function offset(options: OffsetOptions = {}): Middleware {
  const { offset = 0 } = options;

  return {
    name: 'offset',
    async fn(middlewareArguments: MiddlewareArguments): Promise<MiddlewareReturn> {
      const { x, y, placement, rects } = middlewareArguments;

      let coords = { x, y };

      if (typeof offset === 'number') {
        const isYAxis = placement.startsWith('top') || placement.startsWith('bottom');
        coords = {
          x: isYAxis ? x : x + offset,
          y: isYAxis ? y + offset : y,
        };
      } else if (typeof offset === 'object' && 'mainAxis' in offset) {
        const isYAxis = placement.startsWith('top') || placement.startsWith('bottom');
        coords = {
          x: isYAxis ? x : x + (offset.mainAxis ?? 0),
          y: isYAxis ? y + (offset.mainAxis ?? 0) : y,
        };
        if (offset.crossAxis !== undefined) {
          coords = {
            x: isYAxis ? x + offset.crossAxis : coords.x,
            y: isYAxis ? coords.y : y + offset.crossAxis,
          };
        }
      } else if (typeof offset === 'function') {
        coords = offset(middlewareArguments);
      }

      return {
        x: coords.x,
        y: coords.y,
        data: {
          ...middlewareArguments.middlewareData.offset,
          x: coords.x - x,
          y: coords.y - y,
        },
      };
    },
  };
}
