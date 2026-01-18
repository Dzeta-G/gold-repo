/**
 * DOM утилиты для работы с позиционированием
 * Основано на концепциях Floating UI
 */

/**
 * Получить корневой элемент документа
 */
export function getDocumentElement(element: Element): HTMLElement {
  return element.ownerDocument?.documentElement || document.documentElement;
}

/**
 * Получить offset parent элемента
 */
export function getOffsetParent(element: Element): Element | null {
  if (typeof window === 'undefined') return null;
  
  const offsetParent = (element as HTMLElement).offsetParent;
  if (!offsetParent || offsetParent === document.body) {
    return null;
  }
  return offsetParent;
}

/**
 * Проверить, является ли значение элементом
 */
export function isElement(value: unknown): value is Element {
  return typeof window !== 'undefined' && value instanceof Element;
}

/**
 * Получить все предки с overflow
 */
export function getOverflowAncestors(element: Element): Element[] {
  if (typeof window === 'undefined') return [];
  
  const ancestors: Element[] = [];
  let current: Element | null = element;

  while (current) {
    const overflow = window.getComputedStyle(current).overflow;
    if (['auto', 'scroll', 'hidden', 'clip'].includes(overflow)) {
      ancestors.push(current);
    }
    current = current.parentElement;
  }

  return ancestors;
}

/**
 * Получить bounding rect элемента
 */
export function getBoundingClientRect(
  element: Element | VirtualElement
): DOMRect {
  if (typeof window === 'undefined') {
    return {
      x: 0,
      y: 0,
      width: 0,
      height: 0,
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      toJSON: () => ({}),
    } as DOMRect;
  }

  if ('getBoundingClientRect' in element) {
    return element.getBoundingClientRect();
  }

  return {
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    toJSON: () => ({}),
  } as DOMRect;
}

/**
 * Распаковать элемент (для виртуальных элементов)
 */
export function unwrapElement(element: Element | VirtualElement | null): Element | null {
  if (!element) return null;
  return isElement(element) ? element : element.contextElement || null;
}

/**
 * Проверить, равны ли два rect
 */
export function rectsAreEqual(a: DOMRect, b: DOMRect): boolean {
  return (
    a.x === b.x &&
    a.y === b.y &&
    a.width === b.width &&
    a.height === b.height
  );
}

/**
 * Виртуальный элемент
 */
export interface VirtualElement {
  getBoundingClientRect(): DOMRect;
  getClientRects?(): DOMRectList;
  contextElement?: Element;
}
