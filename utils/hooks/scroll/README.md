# Scroll Animations

Система scroll-анимаций для React/Next.js, основанная на концепциях ScrollMagic, но адаптированная для современного React с использованием хуков и TypeScript.

## Возможности

- ✅ **Reveal on Scroll** - анимация появления элементов при скролле
- ✅ **Sticky/Pinning** - фиксация элементов на определенной позиции
- ✅ **Parallax** - эффект глубины за счет разной скорости движения
- ✅ **Velocity.js** - поддержка Velocity.js анимаций
- ✅ **GSAP** - поддержка GSAP (GreenSock Animation Platform) анимаций
- ✅ **Custom Containers** - скролл внутри div контейнеров
- ✅ **TypeScript** - полная типизация всех хуков
- ✅ **SSR Compatible** - работает с Next.js Server-Side Rendering
- ✅ **Performance** - использует requestAnimationFrame для плавных анимаций

## Установка

Хуки уже включены в проект. Просто импортируйте их:

```tsx
import { useScrollReveal, useScrollPin, useScrollParallax } from '@/utils';
```

## Базовое использование

### useScrollReveal

Анимация появления элементов при скролле:

```tsx
import { useRef } from 'react';
import { useScrollReveal } from '@/utils';

function MyComponent() {
  const ref = useRef<HTMLDivElement>(null);

  useScrollReveal({
    triggerElement: ref,
    triggerHook: 0.9, // срабатывает когда элемент на 90% в viewport
    revealClass: 'opacity-100 translate-y-0',
    initialClass: 'opacity-0 translate-y-8',
    once: true, // анимация только один раз
  });

  return (
    <div ref={ref} className="transition-all duration-1000">
      <h2>Я появлюсь при скролле</h2>
    </div>
  );
}
```

### useScrollPin

Фиксация элемента на определенной позиции:

```tsx
import { useRef } from 'react';
import { useScrollPin } from '@/utils';

function StickySection() {
  const ref = useRef<HTMLDivElement>(null);

  useScrollPin({
    triggerElement: ref,
    duration: 500, // фиксируется на 500px скролла
    pushFollowers: true, // создает gap для следующих элементов
    pinnedClass: 'fixed top-0 left-0 right-0',
    zIndex: 1000,
  });

  return (
    <div ref={ref} className="bg-white dark:bg-stone-900 p-8">
      <h2>Я зафиксируюсь при скролле</h2>
    </div>
  );
}
```

### useScrollParallax

Parallax эффект:

```tsx
import { useRef } from 'react';
import { useScrollParallax } from '@/utils';

function ParallaxLayer() {
  const ref = useRef<HTMLDivElement>(null);

  useScrollParallax({
    triggerElement: ref,
    speed: 0.5, // движется в 2 раза медленнее
    direction: 'vertical',
    maxOffset: 200, // максимальное смещение 200px
  });

  return (
    <div ref={ref} className="h-screen bg-gradient-to-b from-blue-500 to-purple-500">
      <h2 className="text-white text-4xl">Parallax эффект</h2>
    </div>
  );
}
```

## Продвинутое использование

### Использование общего контроллера

Для оптимизации производительности можно использовать один контроллер для нескольких сцен:

```tsx
import { useRef } from 'react';
import { useScrollController, useScrollReveal } from '@/utils';

function MultipleAnimations() {
  const controller = useScrollController();
  const ref1 = useRef<HTMLDivElement>(null);
  const ref2 = useRef<HTMLDivElement>(null);

  useScrollReveal({
    triggerElement: ref1,
    controller,
    revealClass: 'opacity-100',
    initialClass: 'opacity-0',
  });

  useScrollReveal({
    triggerElement: ref2,
    controller,
    revealClass: 'opacity-100',
    initialClass: 'opacity-0',
  });

  return (
    <>
      <div ref={ref1}>Элемент 1</div>
      <div ref={ref2}>Элемент 2</div>
    </>
  );
}
```

### Callbacks и события

Все хуки поддерживают callbacks для отслеживания состояния:

```tsx
useScrollReveal({
  triggerElement: ref,
  onEnter: ({ progress, state }) => {
    console.log('Элемент вошел в viewport', progress);
  },
  onLeave: ({ progress, state }) => {
    console.log('Элемент вышел из viewport', progress);
  },
  onProgress: ({ progress }) => {
    console.log('Прогресс анимации:', progress);
  },
});
```

### Использование с CSS селекторами

Можно использовать строковые селекторы вместо ref:

```tsx
useScrollReveal({
  triggerElement: '.my-element',
  revealClass: 'visible',
  initialClass: 'hidden',
});
```

## API Reference

### useScrollReveal

**Параметры:**

- `triggerElement` - элемент-триггер (ref, HTMLElement или селектор)
- `triggerHook` - позиция триггера (0-1 или 'onEnter' | 'onLeave' | 'onCenter')
- `duration` - длительность сцены в пикселях или процентах ('80%')
- `offset` - смещение точки триггера в пикселях
- `reverse` - реверсировать анимацию при скролле назад (по умолчанию true)
- `revealClass` - CSS классы для применения при reveal
- `initialClass` - начальные CSS классы
- `once` - одноразовая анимация (не реверсируется)
- `delay` - задержка перед применением класса (мс)
- `onEnter` - callback при входе в сцену
- `onLeave` - callback при выходе из сцены
- `onProgress` - callback при изменении прогресса

### useScrollPin

**Параметры:**

- `triggerElement` - элемент для фиксации
- `triggerHook` - позиция триггера
- `duration` - длительность фиксации в пикселях
- `offset` - смещение точки триггера
- `pushFollowers` - создавать gap для следующих элементов (по умолчанию true)
- `pinnedClass` - CSS классы для pinned состояния
- `zIndex` - z-index для pinned элемента (по умолчанию 1000)
- `onEnter` - callback при начале фиксации
- `onLeave` - callback при окончании фиксации

### useScrollParallax

**Параметры:**

- `triggerElement` - элемент для parallax
- `triggerHook` - позиция триггера
- `duration` - длительность сцены
- `offset` - смещение точки триггера
- `speed` - скорость движения (1 = обычная, 0.5 = медленнее, 2 = быстрее)
- `direction` - направление движения ('vertical' | 'horizontal')
- `maxOffset` - максимальное смещение в пикселях
- `onProgress` - callback при изменении прогресса

### useScrollVelocity

**Требования:** `npm install velocity-animate`

**Параметры:**

- `triggerElement` - элемент для анимации
- `triggerHook` - позиция триггера
- `duration` - длительность сцены
- `offset` - смещение точки триггера
- `animation` - объект с CSS свойствами для анимации
- `velocityOptions` - опции Velocity.js (duration, easing, queue)
- `onProgress` - callback при изменении прогресса

**Пример:**

```tsx
import { useRef } from 'react';
import { useScrollVelocity } from '@/utils';

function VelocityAnimation() {
  const ref = useRef<HTMLDivElement>(null);

  useScrollVelocity({
    triggerElement: ref,
    animation: { 
      opacity: 1, 
      translateY: 0,
      scale: 1 
    },
    velocityOptions: { 
      duration: 1000,
      easing: 'ease-out'
    }
  });

  return (
    <div ref={ref} className="opacity-0 translate-y-8 scale-90">
      <h2>Velocity.js анимация</h2>
    </div>
  );
}
```

### useScrollGSAP

**Требования:** `npm install gsap`

**Параметры:**

- `triggerElement` - элемент для анимации
- `triggerHook` - позиция триггера
- `duration` - длительность сцены
- `offset` - смещение точки триггера
- `tween` - GSAP Timeline или Tween объект
- `gsapOptions` - опции GSAP
- `onProgress` - callback при изменении прогресса

**Пример:**

```tsx
import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { useScrollGSAP } from '@/utils';

function GSAPAnimation() {
  const ref = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    if (ref.current) {
      tweenRef.current = gsap.to(ref.current, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1,
        paused: true,
      });
    }
  }, []);

  useScrollGSAP({
    triggerElement: ref,
    tween: tweenRef.current,
  });

  return (
    <div ref={ref} className="opacity-0 translate-y-8 scale-90">
      <h2>GSAP анимация</h2>
    </div>
  );
}
```

### Custom Containers (скролл внутри div)

Для работы со скроллом внутри кастомного контейнера используйте опцию `container` в контроллере:

```tsx
import { useRef } from 'react';
import { useScrollController, useScrollReveal } from '@/utils';

function CustomContainerScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const elementRef = useRef<HTMLDivElement>(null);
  
  const controller = useScrollController({
    container: containerRef, // Кастомный контейнер
    vertical: true,
  });

  useScrollReveal({
    triggerElement: elementRef,
    controller,
    revealClass: 'opacity-100',
    initialClass: 'opacity-0',
  });

  return (
    <div 
      ref={containerRef} 
      className="h-screen overflow-y-auto"
    >
      <div className="h-[200vh]">
        <div ref={elementRef} className="opacity-0">
          Контент внутри скроллируемого контейнера
        </div>
      </div>
    </div>
  );
}
```

## Примеры из ScrollMagic

### Reveal с множественными элементами

```tsx
function RevealList() {
  const items = ['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5'];
  
  return (
    <div>
      {items.map((item, index) => {
        const ref = useRef<HTMLDivElement>(null);
        useScrollReveal({
          triggerElement: ref,
          triggerHook: 0.9,
          revealClass: 'opacity-100 translate-x-0',
          initialClass: 'opacity-0 -translate-x-8',
          delay: index * 100, // задержка для каждого элемента
        });
        
        return (
          <div key={index} ref={ref} className="mb-8">
            {item}
          </div>
        );
      })}
    </div>
  );
}
```

### Section Wipes (смена секций)

```tsx
function SectionWipes() {
  const section1Ref = useRef<HTMLDivElement>(null);
  const section2Ref = useRef<HTMLDivElement>(null);

  useScrollPin({
    triggerElement: section1Ref,
    duration: window.innerHeight,
    pinnedClass: 'fixed inset-0',
  });

  return (
    <>
      <div ref={section1Ref} className="h-screen bg-blue-500">
        Секция 1
      </div>
      <div ref={section2Ref} className="h-screen bg-green-500">
        Секция 2
      </div>
    </>
  );
}
```

## Производительность

Система использует `requestAnimationFrame` для плавных анимаций и оптимизирована для работы с множественными сценами. Для лучшей производительности:

1. Используйте один контроллер для связанных анимаций
2. Предпочитайте CSS transitions/transforms вместо JS-анимаций
3. Используйте `will-change` CSS свойство для элементов с анимациями
4. Ограничивайте количество одновременно активных сцен

## Совместимость

- React 18+
- Next.js 13+ (App Router и Pages Router)
- TypeScript 5+
- Все современные браузеры с поддержкой Intersection Observer API

## Отличия от ScrollMagic

1. **React-first подход** - использует хуки вместо классов
2. **TypeScript** - полная типизация из коробки
3. **SSR совместимость** - работает с Next.js
4. **Легковесность** - только необходимый функционал
5. **CSS-first** - предпочтение CSS transitions вместо JS-анимаций
