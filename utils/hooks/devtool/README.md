# Disable DevTool Integration

Интеграция библиотеки `disable-devtool` для блокировки инструментов разработчика в браузере. Адаптировано под архитектуру Gold Repo с поддержкой TypeScript и SSR.

## Возможности

- ✅ **Блокировка DevTools** - предотвращает открытие инструментов разработчика
- ✅ **Блокировка контекстного меню** - отключает правый клик
- ✅ **Блокировка горячих клавиш** - F12, Ctrl+Shift+I и другие
- ✅ **Множественные детекторы** - 8 различных методов обнаружения
- ✅ **Гибкая конфигурация** - настройка под конкретные нужды
- ✅ **Обход для разработчиков** - MD5 ключ для доступа
- ✅ **TypeScript** - полная типизация
- ✅ **SSR Compatible** - работает с Next.js Server-Side Rendering
- ✅ **React Hooks** - удобный API для использования в компонентах

## Установка

Сначала установите пакет:

```bash
npm install disable-devtool
```

Хуки уже включены в проект. Просто импортируйте их:

```tsx
import { useDisableDevtool } from '@/utils/hooks/devtool';
// или
import { useDisableDevtool } from '@/utils';
```

## Базовое использование

### Простое включение блокировки

```tsx
import { useDisableDevtool } from '@/utils/hooks/devtool';

function App() {
  // Блокировка включена с настройками по умолчанию
  useDisableDevtool();

  return <div>Your app</div>;
}
```

### С кастомной конфигурацией

```tsx
import { useDisableDevtool, DetectorType } from '@/utils/hooks/devtool';

function App() {
  useDisableDevtool({
    // Отключить контекстное меню
    disableMenu: true,
    
    // Отключить копирование и выделение
    disableCopy: true,
    disableSelect: true,
    
    // Callback при открытии DevTools
    ondevtoolopen: (type, next) => {
      console.warn('DevTools opened! Type:', type);
      // next() - закрыть окно
      // или можно выполнить свою логику
    },
    
    // Callback при закрытии DevTools
    ondevtoolclose: () => {
      console.log('DevTools closed');
    },
  });

  return <div>Your app</div>;
}
```

### Условное включение

```tsx
import { useDisableDevtool } from '@/utils/hooks/devtool';

function App() {
  // Включать только в production
  useDisableDevtool(
    { disableMenu: true },
    process.env.NODE_ENV === 'production'
  );

  return <div>Your app</div>;
}
```

### С секретным ключом для разработчиков

```tsx
import { useDisableDevtool } from '@/utils/hooks/devtool';
import DisableDevtool from 'disable-devtool';

function App() {
  // Создаем MD5 хеш от секретного ключа
  const secretKey = 'my-super-secret-key-2024';
  const md5Hash = DisableDevtool.md5(secretKey);

  useDisableDevtool({
    md5: md5Hash,
    tkName: 'dev-access', // Параметр в URL
    // Теперь доступ: ?dev-access=my-super-secret-key-2024
  });

  return <div>Your app</div>;
}
```

### Проверка статуса DevTools

```tsx
import { useDevToolStatus } from '@/utils/hooks/devtool';

function StatusIndicator() {
  const isDevToolOpen = useDevToolStatus();

  return (
    <div>
      {isDevToolOpen ? (
        <span className="text-red-500">⚠️ DevTools открыты</span>
      ) : (
        <span className="text-green-500">✓ DevTools закрыты</span>
      )}
    </div>
  );
}
```

## Конфигурация

### Полный список опций

```tsx
useDisableDevtool({
  // === Безопасность ===
  
  // MD5 хеш для обхода блокировки
  md5: DisableDevtool.md5('secret-key'),
  
  // Имя URL параметра для обхода (по умолчанию: 'ddtk')
  tkName: 'dev-access',
  
  // URL для редиректа при открытии DevTools
  url: 'https://example.com/blocked',
  
  // URL для редиректа при таймауте
  timeOutUrl: 'https://example.com/timeout',
  
  // === Поведение ===
  
  // Отключить контекстное меню (по умолчанию: true)
  disableMenu: true,
  
  // Отключить выделение текста
  disableSelect: true,
  
  // Отключить выделение в input полях
  disableInputSelect: true,
  
  // Отключить копирование
  disableCopy: true,
  
  // Отключить вырезание
  disableCut: true,
  
  // Отключить вставку
  disablePaste: true,
  
  // === Детекторы ===
  
  // Массив активных детекторов или 'all' (по умолчанию: 'all')
  detectors: [
    DetectorType.RegToString,
    DetectorType.DefineId,
    DetectorType.DateToString,
    DetectorType.FuncToString,
    DetectorType.Debugger,
    DetectorType.Performance,
    DetectorType.DebugLib,
  ],
  
  // Интервал проверки в миллисекундах (по умолчанию: 200)
  interval: 200,
  
  // Остановить мониторинг после первого срабатывания
  clearIntervalWhenDevOpenTrigger: false,
  
  // Время ожидания перед отменой мониторинга на мобильных (мс)
  stopIntervalTime: 3000,
  
  // Очищать консоль при каждой проверке
  clearLog: false,
  
  // === Callbacks ===
  
  // При открытии DevTools
  ondevtoolopen: (type, next) => {
    console.warn('DevTools opened!', type);
    // next() - закрыть окно
  },
  
  // При закрытии DevTools
  ondevtoolclose: () => {
    console.log('DevTools closed');
  },
  
  // === Дополнительно ===
  
  // Игнорировать блокировку в определенных случаях
  ignore: [
    '/admin',           // Игнорировать на странице /admin
    /\/dev\//,          // Игнорировать на всех /dev/* страницах
  ],
  // или функция:
  ignore: () => process.env.NODE_ENV === 'development',
  
  // Отключить DevTools во всех родительских окнах (iframe)
  disableIframeParents: true,
  
  // Защита от SEO ботов (по умолчанию: true)
  seo: true,
  
  // HTML для перезаписи страницы при обнаружении
  rewriteHTML: '<html><body>Access Denied</body></html>',
});
```

## Типы детекторов

Библиотека использует несколько методов обнаружения открытия DevTools:

```tsx
enum DetectorType {
  Unknown = -1,           // Неизвестный тип
  RegToString = 0,         // Проверка по регулярному выражению
  DefineId = 1,            // Обнаружение на основе DOM id
  Size = 2,                // Обнаружение на основе размера окна
  DateToString = 3,        // Проверка по Date.toString
  FuncToString = 4,        // Проверка по Function.toString
  Debugger = 5,            // Обнаружение по breakpoint (iOS Chrome)
  Performance = 6,        // Обнаружение на основе производительности
  DebugLib = 7,            // Обнаружение eruda, vconsole и т.д.
}
```

### Использование конкретных детекторов

```tsx
import { useDisableDevtool, DetectorType } from '@/utils/hooks/devtool';

function App() {
  useDisableDevtool({
    // Использовать только определенные детекторы
    detectors: [
      DetectorType.RegToString,
      DetectorType.DateToString,
      DetectorType.FuncToString,
    ],
  });

  return <div>Your app</div>;
}
```

## Примеры использования

### Production только блокировка

```tsx
import { useDisableDevtool } from '@/utils/hooks/devtool';

function App() {
  const isProduction = process.env.NODE_ENV === 'production';

  useDisableDevtool(
    {
      disableMenu: true,
      disableCopy: true,
      disableSelect: true,
      ondevtoolopen: (type) => {
        // Отправка аналитики
        analytics.track('devtools_opened', { type });
      },
    },
    isProduction
  );

  return <div>Your app</div>;
}
```

### С условным игнорированием

```tsx
import { useDisableDevtool } from '@/utils/hooks/devtool';

function App() {
  useDisableDevtool({
    disableMenu: true,
    // Игнорировать на страницах админки
    ignore: () => {
      return window.location.pathname.startsWith('/admin');
    },
  });

  return <div>Your app</div>;
}
```

### Интеграция с Next.js App Router

```tsx
// app/layout.tsx
'use client';

import { useDisableDevtool } from '@/utils/hooks/devtool';

export default function RootLayout({ children }) {
  useDisableDevtool({
    disableMenu: true,
    disableCopy: true,
  });

  return (
    <html>
      <body>{children}</body>
    </html>
  );
}
```

### Интеграция с Next.js Pages Router

```tsx
// pages/_app.tsx
import { useDisableDevtool } from '@/utils/hooks/devtool';

function MyApp({ Component, pageProps }) {
  useDisableDevtool({
    disableMenu: true,
  });

  return <Component {...pageProps} />;
}

export default MyApp;
```

## API Reference

### `useDisableDevtool(config?, enabled?)`

Основной хук для блокировки DevTools.

**Параметры:**
- `config?: Partial<DisableDevtoolConfig>` - Конфигурация блокировки
- `enabled?: boolean` - Включить/выключить блокировку (по умолчанию: `true`)

**Возвращает:**
- `DisableDevtoolResult | null` - Результат инициализации

### `useDevToolStatus()`

Хук для проверки статуса DevTools в реальном времени.

**Возвращает:**
- `boolean` - `true` если DevTools открыты, `false` если закрыты

## Важные замечания

### ⚠️ Безопасность

1. **Блокировка DevTools не является надежной защитой** - опытные пользователи могут обойти её
2. **Не используйте для защиты конфиденциальных данных** - это только дополнительный слой защиты
3. **Используйте секретный ключ** для доступа разработчиков в production

### 🔧 Разработка

1. **В development режиме** рекомендуется отключать блокировку:
   ```tsx
   useDisableDevtool({}, process.env.NODE_ENV === 'production');
   ```

2. **Для отладки** используйте секретный ключ:
   ```tsx
   // ?ddtk=your-secret-key в URL
   ```

### 📱 Мобильные устройства

Библиотека автоматически определяет мобильные устройства и оптимизирует работу. На мобильных некоторые детекторы могут быть менее эффективны.

### 🌐 SSR и Next.js

Хук автоматически проверяет наличие `window` объекта и не запускается на сервере. Это обеспечивает совместимость с SSR.

## Troubleshooting

### Ложные срабатывания

Если блокировка срабатывает без открытия DevTools:

```tsx
useDisableDevtool({
  ondevtoolopen: (type) => {
    console.warn('Triggered detector:', type);
    // Проверьте, какой детектор сработал
  },
});
```

### DevTools не блокируются

1. Проверьте, что хук вызывается:
   ```tsx
   const result = useDisableDevtool();
   console.log('Init result:', result);
   ```

2. Убедитесь, что библиотека загружена:
   ```tsx
   import DisableDevtool from 'disable-devtool';
   console.log('Is running:', DisableDevtool.isRunning);
   ```

## Ссылки

- [Оригинальная библиотека](https://github.com/theajack/disable-devtool)
- [Документация disable-devtool](https://github.com/theajack/disable-devtool#readme)
- [NPM пакет](https://www.npmjs.com/package/disable-devtool)
