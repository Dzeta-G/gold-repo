import { useState, useEffect } from 'react';
import { getCurrentTheme, setTheme as setThemeUtil, initTheme } from '../../styles/themes/theme.config';

/**
 * React хук для работы с темой
 * @returns {{ theme: 'light' | 'dark', toggleTheme: () => void, setTheme: (theme: 'light' | 'dark') => void }}
 */
export const useTheme = () => {
  const [theme, setThemeState] = useState(() => getCurrentTheme());
  
  useEffect(() => {
    // Инициализируем тему при монтировании
    initTheme();
    setThemeState(getCurrentTheme());
  }, []);
  
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setThemeUtil(newTheme);
    setThemeState(newTheme);
  };
  
  const setTheme = (newTheme) => {
    setThemeUtil(newTheme);
    setThemeState(newTheme);
  };
  
  return {
    theme,
    toggleTheme,
    setTheme,
  };
};
