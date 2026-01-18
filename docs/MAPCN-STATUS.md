# MapCN Components - Статус интеграции

## 📋 Обзор

Компоненты карт на базе **MapLibre GL**, совместимые с **shadcn/ui** и адаптированные под стандарты Gold Repo.

## ✅ Добавленные компоненты

### Основные компоненты

- ✅ **Map** - Основной контейнер карты с автоматическим определением темы
- ✅ **useMap** - Хук для доступа к экземпляру карты и состоянию загрузки
- ✅ **MapControls** - Контролы карты (масштаб, компас, локация, полноэкранный режим)
- ✅ **MapMarker** - Маркер на карте с поддержкой перетаскивания
- ✅ **MarkerContent** - Контент маркера (кастомный или дефолтный)
- ✅ **MarkerPopup** - Всплывающее окно маркера
- ✅ **MarkerTooltip** - Подсказка маркера при наведении
- ✅ **MarkerLabel** - Текстовая метка маркера
- ✅ **MapPopup** - Независимое всплывающее окно на карте
- ✅ **MapRoute** - Линия маршрута на карте
- ✅ **MapClusterLayer** - Кластеризация точек на карте

## 📦 Зависимости

- ✅ `maplibre-gl@^5.15.0` - добавлена в package.json
- ✅ `lucide-react` - уже присутствует в проекте
- ✅ `react`, `react-dom` - уже присутствуют в проекте

## 🎨 Интеграция с дизайн-системой

### Адаптации

- ✅ Заменены импорты `@/lib/utils` → `@/utils/helpers/cn`
- ✅ Добавлены JSDoc комментарии на русском языке
- ✅ Компоненты используют Tailwind CSS классы из проекта
- ✅ Поддержка темной темы через автоматическое определение класса `dark`

### Использование design tokens

Компоненты используют стандартные Tailwind классы, которые уже настроены в проекте:
- Цвета из палитры `stone`
- Семантические цвета (`bg-background`, `text-foreground`, `border-border`)
- Spacing из Tailwind (кратные 4)

## 📖 Примеры использования

### Базовый пример

```tsx
import { Map, MapControls, MapMarker, MarkerContent } from '@/components';

export function BasicMap() {
  return (
    <div className="h-[400px] w-full">
      <Map center={[37.6173, 55.7558]} zoom={10}>
        <MapControls />
        <MapMarker longitude={37.6173} latitude={55.7558}>
          <MarkerContent>
            <div className="w-4 h-4 bg-blue-500 rounded-full" />
          </MarkerContent>
        </MapMarker>
      </Map>
    </div>
  );
}
```

### Маркер с попапом

```tsx
import { 
  Map, 
  MapMarker, 
  MarkerContent, 
  MarkerPopup 
} from '@/components';

export function MapWithPopup() {
  return (
    <div className="h-[400px] w-full">
      <Map center={[37.6173, 55.7558]} zoom={12}>
        <MapMarker longitude={37.6173} latitude={55.7558}>
          <MarkerContent>
            <div className="w-6 h-6 bg-red-500 rounded-full border-2 border-white" />
          </MarkerContent>
          <MarkerPopup closeButton>
            <div className="p-2">
              <h3 className="font-semibold">Москва</h3>
              <p className="text-sm text-muted-foreground">
                Столица России
              </p>
            </div>
          </MarkerPopup>
        </MapMarker>
      </Map>
    </div>
  );
}
```

### Маршрут на карте

```tsx
import { Map, MapRoute, MapControls } from '@/components';

export function MapWithRoute() {
  const route = [
    [37.6173, 55.7558], // Москва
    [30.3159, 59.9391], // Санкт-Петербург
  ];

  return (
    <div className="h-[400px] w-full">
      <Map center={[34, 57.5]} zoom={5}>
        <MapControls />
        <MapRoute
          coordinates={route}
          color="#4285F4"
          width={4}
          onClick={() => console.log('Route clicked')}
        />
      </Map>
    </div>
  );
}
```

### Кластеризация точек

```tsx
import { Map, MapClusterLayer } from '@/components';

const points = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      geometry: { type: "Point", coordinates: [37.6173, 55.7558] },
      properties: { name: "Москва" }
    },
    {
      type: "Feature",
      geometry: { type: "Point", coordinates: [30.3159, 59.9391] },
      properties: { name: "Санкт-Петербург" }
    },
    // ... больше точек
  ]
};

export function MapWithClusters() {
  return (
    <div className="h-[400px] w-full">
      <Map center={[34, 57.5]} zoom={5}>
        <MapClusterLayer
          data={points}
          onPointClick={(feature, coords) => {
            console.log('Point clicked:', feature.properties.name);
          }}
        />
      </Map>
    </div>
  );
}
```

## 🔧 Настройка стилей карты

По умолчанию используются стили Carto:
- **Светлая тема**: Positron GL Style
- **Темная тема**: Dark Matter GL Style

Можно переопределить через проп `styles`:

```tsx
<Map
  styles={{
    light: "https://your-custom-style.json",
    dark: "https://your-custom-dark-style.json"
  }}
>
  {/* ... */}
</Map>
```

## ⚠️ Важные замечания

1. **CSS импорт**: Не забудьте импортировать стили MapLibre GL в ваш главный CSS файл:
   ```css
   @import 'maplibre-gl/dist/maplibre-gl.css';
   ```

2. **SSR совместимость**: Компоненты используют `"use client"` директиву и совместимы с Next.js App Router.

3. **Тема**: Компоненты автоматически определяют тему через класс `dark` на `document.documentElement`. Работает с `next-themes` и другими провайдерами темы.

4. **Basemap лицензия**: По умолчанию используются бесплатные стили Carto. Для коммерческого использования может потребоваться лицензия.

## 📚 Дополнительная документация

- [Официальная документация MapLibre GL](https://maplibre.org/maplibre-gl-js/docs/)
- [MapCN документация](https://mapcn.dev/docs)
- [Примеры использования MapLibre](https://maplibre.org/maplibre-gl-js/docs/examples/)

## 🎯 Следующие шаги

- [ ] Добавить примеры использования в `docs/`
- [ ] Создать README.md в `components/ui/mapcn/`
- [ ] Добавить типы для TypeScript (если необходимо)
- [ ] Протестировать компоненты в реальном проекте
