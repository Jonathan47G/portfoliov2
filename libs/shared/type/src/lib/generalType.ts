import type { LucideIcon } from 'lucide-react';

export type ThemeMode = 'light' | 'dark';

export type NavItem = {
  href: string;
  label: string;
};

export type ProjectCardItem = {
  title: string;
  subtitle: string;
  previewClassName: string;
  demoUrl?: string;
  codeUrl?: string;
};

export type SkillItem = {
  label: string;
  icon: LucideIcon;
};
