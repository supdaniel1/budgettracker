import { ThemeConfig } from '../types';
import { getStorageItem, setStorageItem } from '../lib/utils';

const THEME_KEY = 'budget_tracker_theme';
const DARK_MODE_KEY = 'budget_tracker_dark_mode';

export const themes: Record<string, ThemeConfig> = {
  light: {
    name: 'Light',
    colors: {
      primary: '34 197 94',
      secondary: '20 184 166',
      background: '255 255 255',
      surface: '249 250 251',
      text: '15 23 42',
      textSecondary: '100 116 139',
      border: '226 232 240',
    },
  },
  dark: {
    name: 'Dark',
    colors: {
      primary: '34 197 94',
      secondary: '20 184 166',
      background: '15 23 42',
      surface: '30 41 59',
      text: '248 250 252',
      textSecondary: '148 163 184',
      border: '51 65 85',
    },
  },
  forest: {
    name: 'Forest',
    colors: {
      primary: '34 197 94',
      secondary: '132 204 22',
      background: '240 253 244',
      surface: '220 252 231',
      text: '20 83 45',
      textSecondary: '74 222 128',
      border: '187 247 208',
    },
  },
  roseGold: {
    name: 'Rose Gold',
    colors: {
      primary: '236 72 153',
      secondary: '251 146 60',
      background: '255 251 235',
      surface: '254 243 199',
      text: '120 53 15',
      textSecondary: '217 119 6',
      border: '253 224 71',
    },
  },
};

class ThemeService {
  private currentTheme: string;
  private isDarkMode: boolean;

  constructor() {
    this.currentTheme = getStorageItem(THEME_KEY, 'light');
    this.isDarkMode = getStorageItem(DARK_MODE_KEY, false);
    this.applyTheme();
  }

  getTheme(): string {
    return this.currentTheme;
  }

  isDark(): boolean {
    return this.isDarkMode;
  }

  setTheme(theme: string): void {
    if (themes[theme]) {
      this.currentTheme = theme;
      setStorageItem(THEME_KEY, theme);
      this.applyTheme();
    }
  }

  toggleDarkMode(): void {
    this.isDarkMode = !this.isDarkMode;
    setStorageItem(DARK_MODE_KEY, this.isDarkMode);
    this.applyTheme();
  }

  setDarkMode(enabled: boolean): void {
    this.isDarkMode = enabled;
    setStorageItem(DARK_MODE_KEY, enabled);
    this.applyTheme();
  }

  private applyTheme(): void {
    const theme = this.isDarkMode ? themes.dark : themes[this.currentTheme];
    const root = document.documentElement;

    // Apply theme colors as CSS variables
    Object.entries(theme.colors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${this.camelToKebab(key)}`, value);
    });

    // Toggle dark mode class
    if (this.isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }

  private camelToKebab(str: string): string {
    return str.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
  }

  getThemeConfig(themeName?: string): ThemeConfig {
    const name = themeName || this.currentTheme;
    return themes[name] || themes.light;
  }

  getAvailableThemes(): ThemeConfig[] {
    return Object.values(themes);
  }

  detectSystemTheme(): void {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      this.setDarkMode(true);
    }
  }
}

export const themeService = new ThemeService();
