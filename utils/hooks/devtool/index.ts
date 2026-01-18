/**
 * Barrel export для disable-devtool интеграции
 * Экспортирует хуки и типы для блокировки инструментов разработчика
 */

export { useDisableDevtool, useDevToolStatus } from './useDisableDevtool';

export type {
  DisableDevtoolConfig,
  DisableDevtoolResult,
  IDisableDevtool,
} from './types';

export { DetectorType } from './types';
