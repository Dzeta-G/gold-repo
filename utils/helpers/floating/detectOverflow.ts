/**
 * Утилита для определения переполнения элемента границами
 * Основано на концепциях Floating UI
 */

import type { Boundary, DetectOverflowOptions, Overflow, Rect, RootBoundary } from '@/utils/hooks/floating/types';
import { getBoundingClientRect, getDocumentElement, getOverflowAncestors, unwrapElement } from './dom';

/**
 * Получить clipping rect для boundary
 */
async function getClippingRect({
  element,
  boundary,
  rootBoundary,
  strategy,
}: {
  element: Element;
  boundary: Boundary;
  rootBoundary: RootBoundary;
  strategy: 'absolute' | 'fixed';
}): Promise<Rect> {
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
}

/**
 * Определить переполнение элемента границами
 */
export async function detectOverflow(
  options: DetectOverflowOptions
): Promise<Overflow> {
  const {
    element,
    boundary = 'clippingAncestors',
    rootBoundary = { x: 0, y: 0, width: 0, height: 0 },
    elementContext = 'floating',
    altBoundary = false,
    padding = 0,
  } = options;

  if (typeof window === 'undefined') {
    return { top: 0, right: 0, bottom: 0, left: 0 };
  }

  const elementToCheck = altBoundary
    ? (elementContext === 'floating' ? element.parentElement : element)
    : element;

  if (!elementToCheck) {
    return { top: 0, right: 0, bottom: 0, left: 0 };
  }

  const clippingRect = await getClippingRect({
    element: elementToCheck,
    boundary,
    rootBoundary,
    strategy: 'absolute',
  });

  const elementRect = getBoundingClientRect(element);
  const paddingObject =
    typeof padding === 'number'
      ? { top: padding, right: padding, bottom: padding, left: padding }
      : { top: 0, right: 0, bottom: 0, left: 0, ...padding };

  return {
    top:
      clippingRect.y - elementRect.top + paddingObject.top,
    bottom:
      elementRect.bottom -
      (clippingRect.y + clippingRect.height) +
      paddingObject.bottom,
    left:
      clippingRect.x - elementRect.left + paddingObject.left,
    right:
      elementRect.right -
      (clippingRect.x + clippingRect.width) +
      paddingObject.right,
  };
}

/**
 * Получить root boundary (viewport)
 */
export function getRootBoundary(element: Element): RootBoundary {
  if (typeof window === 'undefined') {
    return { x: 0, y: 0, width: 0, height: 0 };
  }

  const docElement = getDocumentElement(element);
  return {
    x: 0,
    y: 0,
    width: docElement.clientWidth,
    height: docElement.clientHeight,
  };
}
