/**
 * Утилиты для валидации типов и значений
 * Адаптировано из sharp/lib/is.js для TypeScript
 */

/**
 * Проверяет, определено ли значение и не является ли оно null
 */
export function isDefined<T>(val: T | null | undefined): val is T {
  return typeof val !== 'undefined' && val !== null;
}

/**
 * Проверяет, является ли значение объектом
 */
export function isObject(val: unknown): val is Record<string, unknown> {
  return typeof val === 'object' && val !== null;
}

/**
 * Проверяет, является ли значение простым объектом (plain object)
 */
export function isPlainObject(val: unknown): val is Record<string, unknown> {
  return Object.prototype.toString.call(val) === '[object Object]';
}

/**
 * Проверяет, является ли значение функцией
 */
export function isFunction(val: unknown): val is (...args: unknown[]) => unknown {
  return typeof val === 'function';
}

/**
 * Проверяет, является ли значение булевым
 */
export function isBoolean(val: unknown): val is boolean {
  return typeof val === 'boolean';
}

/**
 * Проверяет, является ли значение строкой
 */
export function isString(val: unknown): val is string {
  return typeof val === 'string';
}

/**
 * Проверяет, является ли значение непустой строкой
 */
export function isNonEmptyString(val: unknown): val is string {
  return typeof val === 'string' && val.length > 0;
}

/**
 * Проверяет, является ли значение числом
 */
export function isNumber(val: unknown): val is number {
  return typeof val === 'number' && !Number.isNaN(val);
}

/**
 * Проверяет, является ли значение целым числом
 */
export function isInteger(val: unknown): val is number {
  return Number.isInteger(val);
}

/**
 * Проверяет, находится ли значение в заданном диапазоне (включительно)
 */
export function isInRange(val: number, min: number, max: number): boolean {
  return val >= min && val <= max;
}

/**
 * Проверяет, находится ли значение в массиве
 */
export function isInArray<T>(val: T, list: readonly T[]): boolean {
  return list.includes(val);
}

/**
 * Создает ошибку с сообщением об невалидном параметре
 */
export function invalidParameterError(
  name: string,
  expected: string,
  actual: unknown
): Error {
  const actualType = typeof actual;
  const actualValue = String(actual);
  return new Error(
    `Expected ${expected} for ${name} but received ${actualValue} of type ${actualType}`
  );
}
