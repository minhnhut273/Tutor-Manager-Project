import { Language } from './translations';

export type ThemeMode = 'system' | 'light' | 'dark';

export interface UserPreferences {
  theme: ThemeMode;
  language: Language;
}

const PREFERENCES_KEY = 'hcmut-tutor-preferences';

export function loadPreferences(): UserPreferences {
  if (typeof window === 'undefined') {
    return { theme: 'system', language: 'vi' };
  }

  try {
    const stored = localStorage.getItem(PREFERENCES_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Failed to load preferences:', error);
  }

  return { theme: 'system', language: 'vi' };
}

export function savePreferences(preferences: UserPreferences): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
  } catch (error) {
    console.error('Failed to save preferences:', error);
  }
}

export function getEffectiveTheme(mode: ThemeMode): 'light' | 'dark' {
  if (mode === 'system') {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  }
  return mode;
}

/**
 * Apply the resolved theme to the document element for Tailwind's `dark` class
 * and native UI color-scheme.
 */
export function applyDocumentTheme(mode: ThemeMode): 'light' | 'dark' {
  const effectiveTheme = getEffectiveTheme(mode);

  if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle('dark', effectiveTheme === 'dark');
    document.documentElement.dataset.theme = effectiveTheme;
    document.documentElement.style.colorScheme = effectiveTheme;
  }

  return effectiveTheme;
}
