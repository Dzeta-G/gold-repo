/**
 * Хук для управления открытием/закрытием при наведении
 * Основано на концепциях Floating UI
 */

import { useCallback, useEffect, useRef } from 'react';
import type { UseHoverOptions, UseInteractionReturn } from '../types';

/**
 * Хук для управления открытием/закрытием плавающего элемента при наведении
 * 
 * @example
 * ```tsx
 * const { getReferenceProps, getFloatingProps } = useHover({
 *   enabled: true,
 *   openDelay: 200,
 *   closeDelay: 100,
 *   onOpenChange: (open) => setIsOpen(open),
 * });
 * 
 * <button {...getReferenceProps()}>Hover me</button>
 * ```
 */
export function useHover(options: UseHoverOptions = {}): UseInteractionReturn {
  const {
    enabled = true,
    openDelay = 0,
    closeDelay = 0,
    restMs = 0,
    mouseOnly = false,
    onOpenChange,
  } = options;

  const isOpenRef = useRef(false);
  const openTimeoutRef = useRef<ReturnType<typeof setTimeout>>();
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout>>();
  const restTimeoutRef = useRef<ReturnType<typeof setTimeout>>();

  const clearTimeouts = useCallback(() => {
    clearTimeout(openTimeoutRef.current);
    clearTimeout(closeTimeoutRef.current);
    clearTimeout(restTimeoutRef.current);
  }, []);

  const handleOpen = useCallback(() => {
    if (!enabled) return;
    clearTimeouts();

    if (openDelay > 0) {
      openTimeoutRef.current = setTimeout(() => {
        isOpenRef.current = true;
        onOpenChange?.(true);
      }, openDelay);
    } else {
      isOpenRef.current = true;
      onOpenChange?.(true);
    }
  }, [enabled, openDelay, onOpenChange, clearTimeouts]);

  const handleClose = useCallback(() => {
    if (!enabled) return;
    clearTimeouts();

    if (closeDelay > 0) {
      closeTimeoutRef.current = setTimeout(() => {
        isOpenRef.current = false;
        onOpenChange?.(false);
      }, closeDelay);
    } else {
      isOpenRef.current = false;
      onOpenChange?.(false);
    }
  }, [enabled, closeDelay, onOpenChange, clearTimeouts]);

  useEffect(() => {
    return () => {
      clearTimeouts();
    };
  }, [clearTimeouts]);

  const getReferenceProps = useCallback(
    (props: Record<string, unknown> = {}) => {
      if (!enabled) return props;

      return {
        ...props,
        onMouseEnter: (e: React.MouseEvent) => {
          handleOpen();
          (props.onMouseEnter as ((e: React.MouseEvent) => void) | undefined)?.(e);
        },
        onMouseLeave: (e: React.MouseEvent) => {
          handleClose();
          (props.onMouseLeave as ((e: React.MouseEvent) => void) | undefined)?.(e);
        },
        onFocus: (e: React.FocusEvent) => {
          if (!mouseOnly) {
            handleOpen();
          }
          (props.onFocus as ((e: React.FocusEvent) => void) | undefined)?.(e);
        },
        onBlur: (e: React.FocusEvent) => {
          if (!mouseOnly) {
            handleClose();
          }
          (props.onBlur as ((e: React.FocusEvent) => void) | undefined)?.(e);
        },
      };
    },
    [enabled, handleOpen, handleClose, mouseOnly]
  );

  const getFloatingProps = useCallback(
    (props: Record<string, unknown> = {}) => {
      if (!enabled) return props;

      return {
        ...props,
        onMouseEnter: (e: React.MouseEvent) => {
          clearTimeouts();
          if (restMs > 0) {
            restTimeoutRef.current = setTimeout(() => {
              handleClose();
            }, restMs);
          }
          (props.onMouseEnter as ((e: React.MouseEvent) => void) | undefined)?.(e);
        },
        onMouseLeave: (e: React.MouseEvent) => {
          handleClose();
          (props.onMouseLeave as ((e: React.MouseEvent) => void) | undefined)?.(e);
        },
      };
    },
    [enabled, handleClose, clearTimeouts, restMs]
  );

  return {
    getReferenceProps,
    getFloatingProps,
  };
}
