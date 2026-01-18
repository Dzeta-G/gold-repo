# MapCN Components

Компоненты карт на базе **MapLibre GL**, совместимые с **shadcn/ui** и адаптированные под стандарты Gold Repo.

## 📦 Установка

Компоненты уже включены в проект. Убедитесь, что установлена зависимость:

```bash
npm install maplibre-gl
```

## ⚠️ Важно: Импорт стилей

**Обязательно** добавьте импорт стилей MapLibre GL в ваш главный CSS файл (например, `globals.css` или `app/globals.css`):

```css
@import 'maplibre-gl/dist/maplibre-gl.css';
```

Без этого импорта карта не будет отображаться корректно!

## 📖 Использование

### Базовый пример

```tsx
import { Map, MapControls } from '@/components';

export function BasicMap() {
  return (
    <div className="h-[400px] w-full">
      <Map center={[37.6173, 55.7558]} zoom={10}>
        <MapControls />
      </Map>
    </div>
  );
}
```

### Маркер с попапом

```tsx
import { Map, MapMarker, MarkerContent, MarkerPopup } from '@/components';

<Map center={[37.6173, 55.7558]} zoom={12}>
  <MapMarker longitude={37.6173} latitude={55.7558}>
    <MarkerContent>
      <div className="w-6 h-6 bg-blue-500 rounded-full" />
    </MarkerContent>
    <MarkerPopup closeButton>
      <p>Москва</p>
    </MarkerPopup>
  </MapMarker>
</Map>
```

## 🧩 Компоненты

- **Map** - Основной контейнер карты
- **useMap** - Хук для доступа к карте
- **MapControls** - Контролы карты
- **MapMarker** - Маркер на карте
- **MarkerContent** - Контент маркера
- **MarkerPopup** - Всплывающее окно маркера
- **MarkerTooltip** - Подсказка маркера
- **MarkerLabel** - Метка маркера
- **MapPopup** - Независимое всплывающее окно
- **MapRoute** - Линия маршрута
- **MapClusterLayer** - Кластеризация точек

## 📚 Документация

Подробная документация доступна в [docs/MAPCN-STATUS.md](../../../docs/MAPCN-STATUS.md)
