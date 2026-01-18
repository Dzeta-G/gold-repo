/**
 * Хук для управления открытием/закрытием по клику
 * Основано на концепциях Floating UI
 */

import { useCallback, useEffect, useRef } from 'react';
import type { UseClickOptions, UseInteractionReturn } from '../types';

/**
 * Хук для управления открытием/закрытием плавающего элемента по клику
 * 
 * @example
 * ```tsx
 * const { getReferenceProps, getFloatingProps } = useClick({
 *   enabled: true,
 *   toggle: true,
 *   onOpenChange: (open) => setIsOpen(open),
 * });
 * 
 * <button {...getReferenceProps()}>Click me</button>
 * ```
 */
export function useClick(options: UseClickOptions = {}): UseInteractionReturn {
  const {
    enabled = true,
    toggle = true,
    ignoreMouse = false,
    keyboardHandlers = true,
    onOpenChange,
  } = options;

  const isOpenRef = useRef(false);

  const handleClick = useCallback(
    (event: MouseEvent | KeyboardEvent) => {
      if (!enabled) return;

      const target = event.target as Element;
      const isKeyboardEvent = 'key' in event;
      const isMouseEvent = !isKeyboardEvent;

      if (isMouseEvent && ignoreMouse) return;
      if (isKeyboardEvent && !keyboardHandlers) return;

      if (toggle) {
        isOpenRef.current = !isOpenRef.current;
        onOpenChange?.(isOpenRef.current);
      } else {
        isOpenRef.current = true;
        onOpenChange?.(true);
      }
    },
    [enabled, toggle, ignoreMouse, keyboardHandlers, onOpenChange]
  );

  const getReferenceProps = useCallback(
    (props: Record<string, unknown> = {}) => {
      if (!enabled) return props;

      return {
        ...props,
        onClick: (e: React.MouseEvent) => {
          handleClick(e.nativeEvent);
          (props.onClick as ((e: React.MouseEvent) => void) | undefined)?.(e);
        },
        onKeyDown: (e: React.KeyboardEvent) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleClick(e.nativeEvent);
          }
          (props.onKeyDown as ((e: React.KeyboardEvent) => void) | undefined)?.(e);
        },
      };
    },
    [enabled, handleClick]
  );

  const getFloatingProps = useCallback(
    (props: Record<string, unknown> = {}) => {
      return props;
    },
    []
  );

  return {
    getReferenceProps,
    getFloatingProps,
  };
}
