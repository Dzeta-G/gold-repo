# Система позиционирования плавающих элементов

Система для позиционирования плавающих элементов (tooltips, popovers, dropdowns) с умным определением коллизий и автоматическим обновлением позиции. Основано на концепциях [Floating UI](https://floating-ui.com).

## Возможности

- ✅ **Умное позиционирование** - автоматическое определение лучшей позиции с учетом коллизий
- ✅ **Middleware система** - модульные расширения для позиционирования (flip, shift, offset, arrow, hide)
- ✅ **Автоматическое обновление** - отслеживание изменений DOM и автоматическое пересчет позиции
- ✅ **Хуки взаимодействий** - готовые хуки для управления открытием/закрытием (click, hover, focus, dismiss)
- ✅ **SSR совместимость** - полная поддержка Server-Side Rendering
- ✅ **TypeScript** - полная типизация всех API

## Установка

Система уже интегрирована в проект. Импортируйте необходимые хуки и утилиты:

```tsx
import {
  useFloatingPosition,
  offset,
  flip,
  shift,
  arrow,
  hide,
  useClick,
  useHover,
  useDismiss,
} from '@/utils/hooks/floating';
```

## Базовое использование

### Простое позиционирование

```tsx
import { useFloatingPosition } from '@/utils/hooks/floating';

function TooltipExample() {
  const { refs, x, y, placement } = useFloatingPosition({
    placement: 'top',
  });

  return (
    <>
      <button ref={refs.setReference}>Hover me</button>
      {x !== null && y !== null && (
        <div
          ref={refs.setFloating}
          style={{
            position: 'absolute',
            left: x,
            top: y,
          }}
        >
          Tooltip content
        </div>
      )}
    </>
  );
}
```

### С middleware

```tsx
import {
  useFloatingPosition,
  offset,
  flip,
  shift,
} from '@/utils/hooks/floating';

function PopoverExample() {
  const { refs, x, y, placement } = useFloatingPosition({
    placement: 'bottom',
    middleware: [
      offset(10), // Отступ 10px
      flip(), // Автоматический переворот при коллизиях
      shift(), // Сдвиг для сохранения видимости
    ],
  });

  return (
    <>
      <button ref={refs.setReference}>Open popover</button>
      {x !== null && y !== null && (
        <div
          ref={refs.setFloating}
          style={{
            position: 'absolute',
            left: x,
            top: y,
          }}
        >
          Popover content
        </div>
      )}
    </>
  );
}
```

### С взаимодействиями

```tsx
import {
  useFloatingPosition,
  offset,
  flip,
  shift,
  useClick,
  useDismiss,
} from '@/utils/hooks/floating';
import { useState } from 'react';

function DropdownExample() {
  const [open, setOpen] = useState(false);

  const { refs, x, y, placement } = useFloatingPosition({
    placement: 'bottom-start',
    middleware: [offset(5), flip(), shift()],
  });

  const click = useClick({
    enabled: true,
    toggle: true,
    onOpenChange: setOpen,
  });

  const dismiss = useDismiss({
    enabled: true,
    outsidePress: true,
    escapeKey: true,
    onOpenChange: setOpen,
  });

  return (
    <>
      <button
        ref={refs.setReference}
        {...click.getReferenceProps()}
        {...dismiss.getReferenceProps()}
      >
        Open dropdown
      </button>
      {open && x !== null && y !== null && (
        <div
          ref={refs.setFloating}
          {...click.getFloatingProps()}
          {...dismiss.getFloatingProps()}
          style={{
            position: 'absolute',
            left: x,
            top: y,
          }}
        >
          Dropdown content
        </div>
      )}
    </>
  );
}
```

## API Reference

### `useFloatingPosition`

Основной хук для позиционирования элемента.

#### Параметры

```typescript
interface UseFloatingPositionOptions {
  /** Размещение элемента (по умолчанию: 'bottom') */
  placement?: Placement;
  /** Стратегия позиционирования (по умолчанию: 'absolute') */
  strategy?: 'absolute' | 'fixed';
  /** Middleware для расширения функциональности */
  middleware?: Middleware[];
  /** Платформа для работы с DOM (опционально) */
  platform?: Partial<Platform>;
  /** Элементы для позиционирования (опционально) */
  elements?: {
    reference?: ReferenceElement | null;
    floating?: FloatingElement | null;
  };
}
```

#### Возвращаемое значение

```typescript
interface UseFloatingPositionReturn {
  /** Координата X */
  x: number | null;
  /** Координата Y */
  y: number | null;
  /** Текущее размещение */
  placement: Placement;
  /** Стратегия позиционирования */
  strategy: PositioningStrategy;
  /** Данные от middleware */
  middlewareData: MiddlewareData;
  /** Функция для ручного обновления позиции */
  update: () => void;
  /** Refs для элементов */
  refs: {
    reference: React.MutableRefObject<ReferenceElement | null>;
    floating: React.MutableRefObject<FloatingElement | null>;
    setReference: (node: ReferenceElement | null) => void;
    setFloating: (node: FloatingElement | null) => void;
  };
  /** Элементы */
  elements: {
    reference: ReferenceElement | null;
    floating: FloatingElement | null;
  };
}
```

## Middleware

### `offset`

Добавляет отступ между reference и floating элементами.

```tsx
import { offset } from '@/utils/hooks/floating';

// Простой отступ
offset(10)

// Отступ по осям
offset({ mainAxis: 10, crossAxis: 5 })

// Функция для вычисления отступа
offset((args) => ({ x: 10, y: 20 }))
```

### `flip`

Автоматически переворачивает элемент при коллизиях.

```tsx
import { flip } from '@/utils/hooks/floating';

flip({
  mainAxis: true,
  crossAxis: true,
  fallbackPlacements: ['top', 'bottom', 'left', 'right'],
  padding: 5,
})
```

### `shift`

Сдвигает элемент для сохранения видимости.

```tsx
import { shift } from '@/utils/hooks/floating';

shift({
  padding: 5,
  boundary: 'viewport',
  mainAxis: true,
  crossAxis: false,
})
```

### `arrow`

Позиционирует стрелку относительно floating элемента.

```tsx
import { arrow } from '@/utils/hooks/floating';

const arrowRef = useRef<HTMLDivElement>(null);

arrow({
  element: arrowRef,
  padding: 5,
})
```

### `hide`

Скрывает элемент при полном перекрытии.

```tsx
import { hide } from '@/utils/hooks/floating';

hide({
  strategy: 'referenceHidden',
  boundary: 'viewport',
})
```

## Хуки взаимодействий

### `useClick`

Управление открытием/закрытием по клику.

```tsx
import { useClick } from '@/utils/hooks/floating';

const click = useClick({
  enabled: true,
  toggle: true,
  onOpenChange: setOpen,
});
```

### `useHover`

Управление открытием/закрытием при наведении.

```tsx
import { useHover } from '@/utils/hooks/floating';

const hover = useHover({
  enabled: true,
  openDelay: 200,
  closeDelay: 100,
  onOpenChange: setOpen,
});
```

### `useDismiss`

Закрытие при клике вне, Escape или потере фокуса.

```tsx
import { useDismiss } from '@/utils/hooks/floating';

const dismiss = useDismiss({
  enabled: true,
  outsidePress: true,
  escapeKey: true,
  focusLoss: false,
  onOpenChange: setOpen,
});
```

### `useFocus`

Управление открытием/закрытием при фокусе.

```tsx
import { useFocus } from '@/utils/hooks/floating';

const focus = useFocus({
  enabled: true,
  visible: true,
  onlyKeyboard: false,
  onOpenChange: setOpen,
});
```

## Размещения (Placements)

Доступные размещения:

- `top`, `top-start`, `top-end`
- `bottom`, `bottom-start`, `bottom-end`
- `left`, `left-start`, `left-end`
- `right`, `right-start`, `right-end`

## Примеры

### Tooltip с hover

```tsx
import {
  useFloatingPosition,
  offset,
  flip,
  shift,
  useHover,
} from '@/utils/hooks/floating';
import { useState } from 'react';

function Tooltip({ children, content }: { children: React.ReactNode; content: string }) {
  const [open, setOpen] = useState(false);

  const { refs, x, y, placement } = useFloatingPosition({
    placement: 'top',
    middleware: [offset(5), flip(), shift()],
  });

  const hover = useHover({
    enabled: true,
    openDelay: 200,
    closeDelay: 100,
    onOpenChange: setOpen,
  });

  return (
    <>
      <span
        ref={refs.setReference}
        {...hover.getReferenceProps()}
      >
        {children}
      </span>
      {open && x !== null && y !== null && (
        <div
          ref={refs.setFloating}
          {...hover.getFloatingProps()}
          style={{
            position: 'absolute',
            left: x,
            top: y,
            pointerEvents: 'none',
          }}
        >
          {content}
        </div>
      )}
    </>
  );
}
```

### Popover с arrow

```tsx
import {
  useFloatingPosition,
  offset,
  flip,
  shift,
  arrow,
  useClick,
  useDismiss,
} from '@/utils/hooks/floating';
import { useState, useRef } from 'react';

function Popover({ children, content }: { children: React.ReactNode; content: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const arrowRef = useRef<HTMLDivElement>(null);

  const { refs, x, y, placement, middlewareData } = useFloatingPosition({
    placement: 'bottom',
    middleware: [
      offset(10),
      flip(),
      shift(),
      arrow({ element: arrowRef, padding: 5 }),
    ],
  });

  const click = useClick({
    enabled: true,
    toggle: true,
    onOpenChange: setOpen,
  });

  const dismiss = useDismiss({
    enabled: true,
    outsidePress: true,
    escapeKey: true,
    onOpenChange: setOpen,
  });

  const arrowData = middlewareData.arrow;

  return (
    <>
      <button
        ref={refs.setReference}
        {...click.getReferenceProps()}
        {...dismiss.getReferenceProps()}
      >
        {children}
      </button>
      {open && x !== null && y !== null && (
        <div
          ref={refs.setFloating}
          {...click.getFloatingProps()}
          {...dismiss.getFloatingProps()}
          style={{
            position: 'absolute',
            left: x,
            top: y,
          }}
        >
          {content}
          {arrowData && (
            <div
              ref={arrowRef}
              style={{
                position: 'absolute',
                left: arrowData.x ?? 0,
                top: arrowData.y ?? 0,
              }}
            >
              ▲
            </div>
          )}
        </div>
      )}
    </>
  );
}
```

## Отличия от оригинального Floating UI

- Адаптировано для React и Next.js
- Полная поддержка SSR
- Упрощенный API для базовых случаев использования
- Интеграция с архитектурой Gold Repo

## Производительность

Система оптимизирована для производительности:

- Автоматическое обновление только при необходимости
- Использование `requestAnimationFrame` для плавных анимаций
- Эффективная обработка событий с debouncing
- Минимальные пересчеты позиции

## Совместимость

- React 18+
- Next.js 13+ (App Router и Pages Router)
- TypeScript 5+
- Современные браузеры (Chrome, Firefox, Safari, Edge)
