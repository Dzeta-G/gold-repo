/**
 * Платформа для работы с DOM
 * Основано на концепциях Floating UI
 */

import type { Platform, PositioningStrategy, ReferenceElement, Rect } from './types';
import { getBoundingClientRect, getDocumentElement, getOffsetParent, isElement, unwrapElement } from '@/utils/helpers/floating';

/**
 * Создать стандартную платформу для DOM
 */
export function createPlatform(): Platform {
  return {
    async getElementRects({ reference, floating, strategy }) {
      const referenceRect = getBoundingClientRect(reference);
      const floatingRect = getBoundingClientRect(floating);

      return {
        reference: {
          x: referenceRect.x,
          y: referenceRect.y,
          width: referenceRect.width,
          height: referenceRect.height,
        },
        floating: {
          x: floatingRect.x,
          y: floatingRect.y,
          width: floatingRect.width,
          height: floatingRect.height,
        },
      };
    },

    async getClippingRect({ element, boundary, rootBoundary, strategy }) {
      if (typeof window === 'undefined') {
        return { x: 0, y: 0, width: 0, height: 0 };
      }

      if (boundary === 'clippingAncestors') {
        const ancestors = getOverflowAncestors(element);
        const firstClippingAncestor = ancestors[0];
        
        if (firstClippingAncestor) {
          const rect = getBoundingClientRect(firstClippingAncestor);
          return {
            x: rect.left,
            y: rect.top,
            width: rect.width,
            height: rect.height,
          };
        }
      }

      if (boundary === 'viewport') {
        return rootBoundary;
      }

      if (typeof boundary === 'object' && 'x' in boundary) {
        return boundary;
      }

      const boundaryElement = unwrapElement(boundary as Element);
      if (boundaryElement) {
        const rect = getBoundingClientRect(boundaryElement);
        return {
          x: rect.left,
          y: rect.top,
          width: rect.width,
          height: rect.height,
        };
      }

      return rootBoundary;
    },

    async getDimensions(element) {
      const rect = getBoundingClientRect(element);
      return {
        width: rect.width,
        height: rect.height,
      };
    },

    async getOffsetParent(element) {
      return getOffsetParent(element);
    },

    isElement(value) {
      return isElement(value);
    },

    getDocumentElement(element) {
      return getDocumentElement(element);
    },

    async getClientRects(element) {
      if ('getClientRects' in element && typeof element.getClientRects === 'function') {
        return element.getClientRects();
      }
      return [] as unknown as DOMRectList;
    },

    async isRTL(element) {
      if (typeof window === 'undefined') return false;
      return window.getComputedStyle(element).direction === 'rtl';
    },
  };
}

function getOverflowAncestors(element: Element): Element[] {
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
