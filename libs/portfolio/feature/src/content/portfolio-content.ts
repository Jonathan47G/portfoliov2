import type { NavItem, ProjectCardItem, SkillItem } from '@portfoliov2/shared-type';
import { Braces, Gauge, Layers, Server } from 'lucide-react';

export const navItems: NavItem[] = [
  { href: '#projects', label: 'Projets' },
  { href: '#skills', label: 'Compétences' },
  { href: '#articles', label: 'Articles' },
  { href: '#about', label: 'À propos' },
  { href: '#contact', label: 'Contact' },
];

export const projects: ProjectCardItem[] = [
  {
    title: "Gestion d'heures",
    subtitle: 'Next.js - Suivi projet interne',
    previewClassName:
      'h-36 bg-[linear-gradient(135deg,oklch(0.25_0.04_260),oklch(0.35_0.12_265),oklch(0.22_0.05_230))]',
  },
  {
    title: 'Todo App',
    subtitle: 'Simple, rapide et efficace',
    previewClassName:
      'h-36 bg-[linear-gradient(135deg,oklch(0.88_0.03_255),oklch(0.8_0.09_240),oklch(0.92_0.03_255))]',
  },
  {
    title: 'Site Portfolio',
    subtitle: 'Vitrine dev frontend',
    previewClassName:
      'h-36 bg-[linear-gradient(135deg,oklch(0.3_0.11_286),oklch(0.45_0.18_284),oklch(0.26_0.07_250))]',
  },
];

export const skills: SkillItem[] = [
  { label: 'UI Design System', icon: Layers },
  { label: 'Optimisations & perf', icon: Gauge },
  { label: 'Backend / API', icon: Server },
  { label: 'Architecture front', icon: Braces },
];

export const hero = {
  titlePrefix: 'Développeur Front-end',
  titleSuffix: 'React / Next.js',
  subtitle: 'Culture backend & architecture UI robuste.',
  summaryTitle: 'IA',
  summaryItems: [
    'Stack : Next.js + TypeScript',
    'Qualité : Tests + Perf',
    'Intérêt : IA & assistance',
  ],
};
