/**
 * Конфигурация тем (светлая и темная)
 * Используется для переключения между темами
 */

export const themeConfig = {
  // Класс для темной темы (используется в Tailwind)
  darkModeClass: 'dark',
  
  // Локальное хранилище для сохранения выбранной темы
  storageKey: 'theme-preference',
  
  // Значения по умолчанию
  defaultTheme: 'light',
  
  // Поддержка системной темы
  respectSystemPreference: true,
};

/**
 * Получить текущую тему
 * @returns {'light' | 'dark'}
 */
export const getCurrentTheme = () => {
  if (typeof window === 'undefined') return themeConfig.defaultTheme;
  
  // Проверяем сохраненную тему
  const savedTheme = localStorage.getItem(themeConfig.storageKey);
  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme;
  }
  
  // Проверяем системную тему
  if (themeConfig.respectSystemPreference) {
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return systemPrefersDark ? 'dark' : 'light';
  }
  
  return themeConfig.defaultTheme;
};

/**
 * Установить тему
 * @param {'light' | 'dark'} theme
 */
export const setTheme = (theme) => {
  if (typeof window === 'undefined') return;
  
  const root = document.documentElement;
  
  if (theme === 'dark') {
    root.classList.add(themeConfig.darkModeClass);
  } else {
    root.classList.remove(themeConfig.darkModeClass);
  }
  
  localStorage.setItem(themeConfig.storageKey, theme);
};

/**
 * Инициализировать тему при загрузке страницы
 */
export const initTheme = () => {
  if (typeof window === 'undefined') return;
  
  const theme = getCurrentTheme();
  setTheme(theme);
  
  // Слушаем изменения системной темы
  if (themeConfig.respectSystemPreference) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      const savedTheme = localStorage.getItem(themeConfig.storageKey);
      // Применяем системную тему только если пользователь не выбрал тему вручную
      if (!savedTheme || savedTheme === 'system') {
        setTheme(e.matches ? 'dark' : 'light');
      }
    });
  }
};
