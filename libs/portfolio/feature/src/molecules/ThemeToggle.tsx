'use client';

import { Button } from '@shared/shadcn';
import type { ThemeMode } from '@shared/type';
import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

function applyTheme(mode: ThemeMode) {
  document.documentElement.classList.toggle('dark', mode === 'dark');
}

function getStoredTheme(): ThemeMode {
  const stored = localStorage.getItem('theme');
  return stored === 'dark' || stored === 'light' ? stored : 'light';
}

export function ThemeToggle() {
  const [mode, setMode] = useState<ThemeMode>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const initial = getStoredTheme();
    applyTheme(initial);

    const timeout = setTimeout(() => {
      setMode(initial);
      setMounted(true);
    }, 0);

    return () => clearTimeout(timeout);
  }, []);

  const toggle = () => {
    const next: ThemeMode = mode === 'dark' ? 'light' : 'dark';
    setMode(next);
    localStorage.setItem('theme', next);
    applyTheme(next);
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggle}
      className="h-8 border-slate-300/80 bg-white/84 text-slate-700 backdrop-blur-sm hover:bg-white dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
      aria-label={mounted ? (mode === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre') : 'Changer le theme'}
    >
      {mounted && mode === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      {mounted ? (mode === 'dark' ? 'Light' : 'Dark') : 'Theme'}
    </Button>
  );
}

