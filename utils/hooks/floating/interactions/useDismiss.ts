/**
 * Хук для закрытия элемента при клике вне, Escape или потере фокуса
 * Основано на концепциях Floating UI
 */

import { useCallback, useEffect, useRef } from 'react';
import type { UseDismissOptions, UseInteractionReturn } from '../types';

/**
 * Хук для закрытия плавающего элемента при различных событиях
 * 
 * @example
 * ```tsx
 * const { getReferenceProps, getFloatingProps } = useDismiss({
 *   enabled: true,
 *   outsidePress: true,
 *   escapeKey: true,
 *   onOpenChange: (open) => setIsOpen(open),
 * });
 * ```
 */
export function useDismiss(options: UseDismissOptions = {}): UseInteractionReturn {
  const {
    enabled = true,
    outsidePress = true,
    escapeKey = true,
    focusLoss = false,
    outsidePressEvent = 'pointerdown',
    onOpenChange,
    onDismiss,
  } = options;

  const referenceRef = useRef<Element | null>(null);
  const floatingRef = useRef<HTMLElement | null>(null);

  const handleDismiss = useCallback(() => {
    onOpenChange?.(false);
    onDismiss?.();
  }, [onOpenChange, onDismiss]);

  const handleEscape = useCallback(
    (event: KeyboardEvent) => {
      if (!enabled || !escapeKey) return;
      if (event.key === 'Escape') {
        handleDismiss();
      }
    },
    [enabled, escapeKey, handleDismiss]
  );

  const handleOutsidePress = useCallback(
    (event: MouseEvent | PointerEvent | TouchEvent) => {
      if (!enabled || !outsidePress) return;

      const target = event.target as Node;
      const reference = referenceRef.current;
      const floating = floatingRef.current;

      if (
        reference &&
        floating &&
        !reference.contains(target) &&
        !floating.contains(target)
      ) {
        handleDismiss();
      }
    },
    [enabled, outsidePress, handleDismiss]
  );

  const handleFocusLoss = useCallback(
    (event: FocusEvent) => {
      if (!enabled || !focusLoss) return;

      const target = event.target as Node;
      const reference = referenceRef.current;
      const floating = floatingRef.current;

      if (
        reference &&
        floating &&
        !reference.contains(target) &&
        !floating.contains(target)
      ) {
        handleDismiss();
      }
    },
    [enabled, focusLoss, handleDismiss]
  );

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;

    if (escapeKey) {
      document.addEventListener('keydown', handleEscape);
    }

    if (outsidePress) {
      document.addEventListener(outsidePressEvent, handleOutsidePress);
    }

    if (focusLoss) {
      document.addEventListener('focusin', handleFocusLoss);
    }

    return () => {
      if (escapeKey) {
        document.removeEventListener('keydown', handleEscape);
      }
      if (outsidePress) {
        document.removeEventListener(outsidePressEvent, handleOutsidePress);
      }
      if (focusLoss) {
        document.removeEventListener('focusin', handleFocusLoss);
      }
    };
  }, [enabled, escapeKey, outsidePress, focusLoss, outsidePressEvent, handleEscape, handleOutsidePress, handleFocusLoss]);

  const getReferenceProps = useCallback(
    (props: Record<string, unknown> = {}) => {
      return {
        ...props,
        ref: (node: Element | null) => {
          referenceRef.current = node;
          if (typeof props.ref === 'function') {
            (props.ref as (node: Element | null) => void)(node);
          } else if (props.ref) {
            (props.ref as React.MutableRefObject<Element | null>).current = node;
          }
        },
      };
    },
    []
  );

  const getFloatingProps = useCallback(
    (props: Record<string, unknown> = {}) => {
      return {
        ...props,
        ref: (node: HTMLElement | null) => {
          floatingRef.current = node;
          if (typeof props.ref === 'function') {
            (props.ref as (node: HTMLElement | null) => void)(node);
          } else if (props.ref) {
            (props.ref as React.MutableRefObject<HTMLElement | null>).current = node;
          }
        },
      };
    },
    []
  );

  return {
    getReferenceProps,
    getFloatingProps,
  };
}
