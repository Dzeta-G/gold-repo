# DevTool Protection - Инструкция по использованию

## Быстрый старт

После установки пакета `disable-devtool`:

```bash
npm install disable-devtool
```

Используйте хук в вашем приложении:

```tsx
import { useDisableDevtool } from '@/utils';

function App() {
  useDisableDevtool({
    disableMenu: true,
    disableCopy: true,
  });

  return <div>Your app</div>;
}
```

## Основные сценарии использования

### 1. Production блокировка

```tsx
import { useDisableDevtool } from '@/utils';

function App() {
  // Включать только в production
  useDisableDevtool(
    {
      disableMenu: true,
      disableCopy: true,
      disableSelect: true,
    },
    process.env.NODE_ENV === 'production'
  );

  return <div>Your app</div>;
}
```

### 2. С секретным ключом для разработчиков

```tsx
import { useDisableDevtool } from '@/utils';
import DisableDevtool from 'disable-devtool';

function App() {
  const secretKey = 'your-secret-key';
  const md5Hash = DisableDevtool.md5(secretKey);

  useDisableDevtool({
    md5: md5Hash,
    tkName: 'dev-access',
    // Доступ: ?dev-access=your-secret-key
  });

  return <div>Your app</div>;
}
```

### 3. С аналитикой событий

```tsx
import { useDisableDevtool, DetectorType } from '@/utils';

function App() {
  useDisableDevtool({
    disableMenu: true,
    ondevtoolopen: (type) => {
      // Отправка аналитики
      analytics.track('devtools_opened', {
        detectorType: type,
        timestamp: Date.now(),
      });
    },
  });

  return <div>Your app</div>;
}
```

## Интеграция с Next.js

### App Router

```tsx
// app/layout.tsx
'use client';

import { useDisableDevtool } from '@/utils';

export default function RootLayout({ children }) {
  useDisableDevtool({
    disableMenu: true,
  });

  return (
    <html>
      <body>{children}</body>
    </html>
  );
}
```

### Pages Router

```tsx
// pages/_app.tsx
import { useDisableDevtool } from '@/utils';

function MyApp({ Component, pageProps }) {
  useDisableDevtool({
    disableMenu: true,
  });

  return <Component {...pageProps} />;
}

export default MyApp;
```

## Полная документация

Подробная документация доступна в [`utils/hooks/devtool/README.md`](../../utils/hooks/devtool/README.md)
