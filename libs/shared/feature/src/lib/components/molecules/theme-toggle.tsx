'use client';

import { Button } from '@portfoliov2/shared-shadcn';
import type { ThemeMode } from '@portfoliov2/shared-type';
import { applyTheme, getStoredTheme } from '@portfoliov2/shared-utils';
import { BriefcaseBusiness, Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

export function ThemeToggle() {
  const [mode, setMode] = useState<ThemeMode>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const initial = getStoredTheme();
    setMode(initial);
    applyTheme(initial);
    setMounted(true);
  }, []);

  const toggle = () => {
    const next: ThemeMode = mode === 'dark' ? 'light' : 'dark';
    setMode(next);
    localStorage.setItem('theme', next);
    applyTheme(next);
  };

  return (
    <div className="flex items-center gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={toggle}
        className="h-9 border-border/50 bg-background/30 text-muted-foreground hover:bg-background/50 hover:text-foreground"
      >
        {mounted && mode === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        {mounted ? (mode === 'dark' ? 'Light' : 'Dark') : 'Theme'}
      </Button>
      <Button
        size="sm"
        className="h-9 rounded-lg border border-primary/30 bg-primary/15 px-3 text-foreground hover:bg-primary/25"
      >
        <BriefcaseBusiness className="h-3.5 w-3.5" />
        Me recruter (?)
      </Button>
    </div>
  );
}
