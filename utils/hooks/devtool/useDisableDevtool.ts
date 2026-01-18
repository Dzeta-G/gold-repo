/**
 * React хук для интеграции disable-devtool
 * Обеспечивает блокировку инструментов разработчика в браузере
 * 
 * @example
 * ```tsx
 * import { useDisableDevtool } from '@/utils/hooks/devtool';
 * 
 * function App() {
 *   useDisableDevtool({
 *     disableMenu: true,
 *     disableCopy: true,
 *     ondevtoolopen: (type) => {
 *       console.warn('DevTools opened!', type);
 *     }
 *   });
 * 
 *   return <div>Your app</div>;
 * }
 * ```
 */

import { useEffect, useRef, useState } from 'react';
import type { DisableDevtoolConfig, DisableDevtoolResult } from './types';

// Динамический импорт для SSR совместимости
let DisableDevtool: any = null;

if (typeof window !== 'undefined') {
  import('disable-devtool').then((module) => {
    DisableDevtool = module.default;
  });
}

/**
 * Хук для блокировки DevTools
 * 
 * @param config - Конфигурация блокировки
 * @param enabled - Включить/выключить блокировку (по умолчанию: true)
 * @returns Результат инициализации или null
 * 
 * @example
 * ```tsx
 * // Базовое использование
 * useDisableDevtool();
 * 
 * // С кастомной конфигурацией
 * useDisableDevtool({
 *   disableMenu: true,
 *   disableCopy: true,
 *   disableSelect: true,
 *   ondevtoolopen: (type, next) => {
 *     alert('DevTools detected!');
 *     next(); // Закрыть окно
 *   }
 * });
 * 
 * // Условное включение
 * useDisableDevtool({ disableMenu: true }, process.env.NODE_ENV === 'production');
 * ```
 */
export const useDisableDevtool = (
  config?: Partial<DisableDevtoolConfig>,
  enabled: boolean = true
): DisableDevtoolResult | null => {
  const resultRef = useRef<DisableDevtoolResult | null>(null);
  const initializedRef = useRef(false);
  const configRef = useRef(config);

  // Обновляем ref при изменении config
  useEffect(() => {
    configRef.current = config;
  }, [config]);

  useEffect(() => {
    // Не запускаем на сервере
    if (typeof window === 'undefined' || !enabled) {
      return;
    }

    // Ждем загрузки библиотеки
    if (!DisableDevtool) {
      import('disable-devtool')
        .then((module) => {
          DisableDevtool = module.default;
          if (!initializedRef.current && enabled) {
            initializeDevtool();
          }
        })
        .catch((error) => {
          console.error('[disable-devtool] Failed to load:', error);
        });
      return;
    }

    // Инициализируем только один раз
    if (!initializedRef.current) {
      initializeDevtool();
    }

    function initializeDevtool() {
      if (!DisableDevtool || initializedRef.current) {
        return;
      }

      try {
        const result = DisableDevtool(configRef.current || {});
        resultRef.current = result;
        initializedRef.current = true;

        if (!result.success && result.reason) {
          console.warn('[disable-devtool]', result.reason);
        }
      } catch (error) {
        console.error('[disable-devtool] Initialization error:', error);
        resultRef.current = {
          success: false,
          reason: error instanceof Error ? error.message : 'Unknown error',
        };
      }
    }

    // Cleanup функция
    return () => {
      // Приостанавливаем блокировку при размонтировании
      if (DisableDevtool?.isRunning && DisableDevtool.isSuspend !== undefined) {
        DisableDevtool.isSuspend = true;
      }
    };
  }, [enabled]);

  return resultRef.current;
};

/**
 * Хук для проверки состояния DevTools
 * 
 * @example
 * ```tsx
 * const isOpen = useDevToolStatus();
 * 
 * if (isOpen) {
 *   console.log('DevTools are open!');
 * }
 * ```
 */
export const useDevToolStatus = (): boolean => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    let DisableDevtool: any = null;
    import('disable-devtool')
      .then((module) => {
        DisableDevtool = module.default;
        if (DisableDevtool?.isDevToolOpened) {
          setIsOpen(DisableDevtool.isDevToolOpened());
        }
      })
      .catch(() => {
        // Игнорируем ошибки
      });

    // Проверяем периодически
    const interval = setInterval(() => {
      if (DisableDevtool?.isDevToolOpened) {
        setIsOpen(DisableDevtool.isDevToolOpened());
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return isOpen;
};
