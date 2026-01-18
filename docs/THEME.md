# Темная тема

Поддержка темной темы реализована через Tailwind CSS с использованием класса `dark:`.

## Настройка

Тема настраивается в `styles/themes/theme.config.js`.

## Использование хука useTheme

```tsx
import { useTheme } from '../utils/hooks/useTheme';

function MyComponent() {
  const { theme, toggleTheme, setTheme } = useTheme();
  
  return (
    <div>
      <p>Текущая тема: {theme}</p>
      <button onClick={toggleTheme}>Переключить тему</button>
      <button onClick={() => setTheme('dark')}>Темная тема</button>
      <button onClick={() => setTheme('light')}>Светлая тема</button>
    </div>
  );
}
```

## Инициализация темы

В корневом компоненте приложения:

```tsx
import { initTheme } from './styles/themes/theme.config';

// При загрузке приложения
useEffect(() => {
  initTheme();
}, []);
```

## Использование в компонентах

Все компоненты поддерживают темную тему через классы Tailwind:

```tsx
<div className="bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100">
  Контент
</div>
```

## Design Tokens для тем

Цвета для светлой и темной темы определены в `styles/tokens/colors.js`.
