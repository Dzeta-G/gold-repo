/**
 * Хук для управления открытием/закрытием при фокусе
 * Основано на концепциях Floating UI
 */

import { useCallback } from 'react';
import type { UseFocusOptions, UseInteractionReturn } from '../types';

/**
 * Хук для управления открытием/закрытием плавающего элемента при фокусе
 * 
 * @example
 * ```tsx
 * const { getReferenceProps, getFloatingProps } = useFocus({
 *   enabled: true,
 *   visible: true,
 *   onlyKeyboard: false,
 *   onOpenChange: (open) => setIsOpen(open),
 * });
 * ```
 */
export function useFocus(options: UseFocusOptions = {}): UseInteractionReturn {
  const {
    enabled = true,
    visible = true,
    onlyKeyboard = false,
    onOpenChange,
  } = options;

  const getReferenceProps = useCallback(
    (props: Record<string, unknown> = {}) => {
      if (!enabled) return props;

      return {
        ...props,
        onFocus: (e: React.FocusEvent) => {
          if (visible) {
            if (!onlyKeyboard || e.nativeEvent.detail === 0) {
              onOpenChange?.(true);
            }
          }
          (props.onFocus as ((e: React.FocusEvent) => void) | undefined)?.(e);
        },
        onBlur: (e: React.FocusEvent) => {
          if (visible) {
            onOpenChange?.(false);
          }
          (props.onBlur as ((e: React.FocusEvent) => void) | undefined)?.(e);
        },
      };
    },
    [enabled, visible, onlyKeyboard, onOpenChange]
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
