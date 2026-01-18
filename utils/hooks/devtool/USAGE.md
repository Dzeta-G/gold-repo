# Быстрый старт - Disable DevTool

## Вариант 1: Использование хука напрямую

```tsx
import { useDisableDevtool } from '@/utils';

function App() {
  // Базовое использование
  useDisableDevtool({
    disableMenu: true,
    disableCopy: true,
  });

  return <div>Your app</div>;
}
```

## Вариант 2: Использование компонента

```tsx
import { DevToolProtection } from '@/components';

function App() {
  return (
    <>
      <DevToolProtection 
        config={{
          disableMenu: true,
          disableCopy: true,
        }}
        productionOnly={true} // Только в production
      />
      <YourContent />
    </>
  );
}
```

## Вариант 3: С секретным ключом для разработчиков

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

## Интеграция с Next.js

### App Router (app/layout.tsx)

```tsx
'use client';

import { DevToolProtection } from '@/components';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <DevToolProtection productionOnly={true} />
        {children}
      </body>
    </html>
  );
}
```

### Pages Router (pages/_app.tsx)

```tsx
import { DevToolProtection } from '@/components';

function MyApp({ Component, pageProps }) {
  return (
    <>
      <DevToolProtection productionOnly={true} />
      <Component {...pageProps} />
    </>
  );
}

export default MyApp;
```

## Полная документация

См. [README.md](./README.md) для полной документации и всех опций конфигурации.
