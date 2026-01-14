import { useState, useEffect } from 'react';
import { themeService } from '../services/themeService';
import { ThemeConfig } from '../types';

export const useTheme = () => {
  const [theme, setThemeState] = useState(themeService.getTheme());
  const [isDarkMode, setIsDarkMode] = useState(themeService.isDark());

  useEffect(() => {
    // Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      if (!localStorage.getItem('budget_tracker_dark_mode')) {
        themeService.detectSystemTheme();
        setIsDarkMode(themeService.isDark());
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const changeTheme = (newTheme: string) => {
    themeService.setTheme(newTheme);
    setThemeState(newTheme);
  };

  const toggleDarkMode = () => {
    themeService.toggleDarkMode();
    setIsDarkMode(themeService.isDark());
  };

  const setDarkMode = (enabled: boolean) => {
    themeService.setDarkMode(enabled);
    setIsDarkMode(enabled);
  };

  const getThemeConfig = (themeName?: string): ThemeConfig => {
    return themeService.getThemeConfig(themeName);
  };

  const availableThemes = themeService.getAvailableThemes();

  return {
    theme,
    isDarkMode,
    changeTheme,
    toggleDarkMode,
    setDarkMode,
    getThemeConfig,
    availableThemes,
  };
};
