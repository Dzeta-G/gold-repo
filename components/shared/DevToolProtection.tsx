/**
 * Компонент для защиты от открытия DevTools
 * Использует хук useDisableDevtool для блокировки инструментов разработчика
 * 
 * @example
 * ```tsx
 * import { DevToolProtection } from '@/components/shared';
 * 
 * function App() {
 *   return (
 *     <>
 *       <DevToolProtection />
 *       <YourContent />
 *     </>
 *   );
 * }
 * ```
 */

'use client';

import { useDisableDevtool } from '@/utils/hooks/devtool';
import type { DisableDevtoolConfig } from '@/utils/hooks/devtool';

export interface DevToolProtectionProps {
  /**
   * Конфигурация блокировки DevTools
   * Если не указана, используются настройки по умолчанию
   */
  config?: Partial<DisableDevtoolConfig>;

  /**
   * Включить/выключить защиту
   * По умолчанию: true
   */
  enabled?: boolean;

  /**
   * Включать только в production режиме
   * По умолчанию: false
   */
  productionOnly?: boolean;
}

/**
 * Компонент защиты от DevTools
 * 
 * Автоматически блокирует открытие инструментов разработчика,
 * контекстное меню и горячие клавиши в зависимости от конфигурации.
 */
export const DevToolProtection = ({
  config,
  enabled = true,
  productionOnly = false,
}: DevToolProtectionProps) => {
  const shouldEnable = productionOnly
    ? enabled && process.env.NODE_ENV === 'production'
    : enabled;

  useDisableDevtool(config, shouldEnable);

  // Компонент не рендерит ничего визуального
  return null;
};
