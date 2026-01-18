/**
 * Основной хук для позиционирования плавающих элементов
 * Основано на концепциях Floating UI
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import type {
  FloatingElement,
  ReferenceElement,
  UseFloatingPositionOptions,
  UseFloatingPositionReturn,
} from './types';
import { computePosition } from './computePosition';
import { autoUpdate } from '@/utils/helpers/floating/autoUpdate';
import { isElement } from '@/utils/helpers/floating/dom';

/**
 * Хук для позиционирования плавающего элемента относительно reference элемента
 * 
 * @example
 * ```tsx
 * const { refs, x, y, placement, update } = useFloatingPosition({
 *   placement: 'bottom',
 *   middleware: [offset(10), flip(), shift()],
 * });
 * 
 * return (
 *   <>
 *     <button ref={refs.setReference}>Reference</button>
 *     <div
 *       ref={refs.setFloating}
 *       style={{
 *         position: 'absolute',
 *         left: x ?? 0,
 *         top: y ?? 0,
 *       }}
 *     >
 *       Floating content
 *     </div>
 *   </>
 * );
 * ```
 */
export function useFloatingPosition(
  options: UseFloatingPositionOptions = {}
): UseFloatingPositionReturn {
  const {
    placement = 'bottom',
    strategy = 'absolute',
    middleware = [],
    platform,
    elements: externalElements,
  } = options;

  const [position, setPosition] = useState<{
    x: number | null;
    y: number | null;
    placement: typeof placement;
    middlewareData: Record<string, unknown>;
  }>({
    x: null,
    y: null,
    placement,
    middlewareData: {},
  });

  const referenceRef = useRef<ReferenceElement | null>(
    externalElements?.reference ?? null
  );
  const floatingRef = useRef<FloatingElement | null>(
    externalElements?.floating ?? null
  );

  const updatePosition = async () => {
    const reference = referenceRef.current;
    const floating = floatingRef.current;

    if (!reference || !floating || typeof window === 'undefined') {
      return;
    }

    try {
      const computed = await computePosition(reference, floating, {
        placement,
        strategy,
        middleware,
        platform,
      });

      setPosition({
        x: computed.x,
        y: computed.y,
        placement: computed.placement,
        middlewareData: computed.middlewareData,
      });
    } catch (error) {
      console.error('[useFloatingPosition] Error computing position:', error);
    }
  };

  // Автоматическое обновление позиции
  useEffect(() => {
    const reference = referenceRef.current;
    const floating = floatingRef.current;

    if (!reference || !floating || typeof window === 'undefined') {
      return;
    }

    // Первоначальное вычисление
    updatePosition();

    // Автоматическое обновление при изменениях
    const cleanup = autoUpdate(reference, floating, updatePosition, {
      ancestorScroll: true,
      ancestorResize: true,
      elementResize: true,
      layoutShift: true,
      animationFrame: false,
    });

    return cleanup;
  }, [referenceRef.current, floatingRef.current, placement, strategy, middleware.length]);

  const setReference = (node: ReferenceElement | null) => {
    referenceRef.current = node;
    if (node) {
      updatePosition();
    }
  };

  const setFloating = (node: FloatingElement | null) => {
    floatingRef.current = node;
    if (node) {
      updatePosition();
    }
  };

  const refs = useMemo(
    () => ({
      reference: referenceRef,
      floating: floatingRef,
      setReference,
      setFloating,
    }),
    []
  );

  const elements = useMemo(
    () => ({
      reference: referenceRef.current,
      floating: floatingRef.current,
    }),
    [referenceRef.current, floatingRef.current]
  );

  return {
    x: position.x,
    y: position.y,
    placement: position.placement,
    strategy,
    middlewareData: position.middlewareData,
    update: updatePosition,
    refs,
    elements,
  };
}
