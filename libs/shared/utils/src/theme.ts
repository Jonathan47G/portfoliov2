import type { ThemeMode } from '@portfoliov2/shared-type';

export function applyTheme(mode: ThemeMode) {
  document.documentElement.classList.toggle('dark', mode === 'dark');
}

export function getStoredTheme(): ThemeMode {
  return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light';
}
