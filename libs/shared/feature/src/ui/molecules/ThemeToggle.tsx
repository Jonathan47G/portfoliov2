'use client';

import { Button } from '@shared/shadcn';
import type { ThemeMode } from '@shared/type';
import { applyTheme, getStoredTheme } from '@shared/utils';
import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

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
      className="h-8 border-white/15 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-slate-100"
      aria-label={mounted ? (mode === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre') : 'Changer le theme'}
    >
      {mounted && mode === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      {mounted ? (mode === 'dark' ? 'Light' : 'Dark') : 'Theme'}
    </Button>
  );
}

