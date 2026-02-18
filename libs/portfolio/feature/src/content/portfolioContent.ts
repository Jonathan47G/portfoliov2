import type { NavItem, ProjectCardItem, SkillItem } from '@shared/type';
import {
  Accessibility,
  Braces,
  Gauge,
  Layers,
  PlugZap,
  Server,
  ShieldCheck,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type DailyWorkItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const navItems: NavItem[] = [
  { href: '#projects', label: 'Projets' },
  { href: '#competences', label: 'Competences' },
  { href: '#', label: 'Articles' },
  { href: '#', label: 'A propos' },
  { href: '#', label: 'Contact' },
];

export const projects: ProjectCardItem[] = [
  {
    title: "Gestion d'heures",
    subtitle: 'Application metier de gestion du temps avec regles internes, validations et alertes.',
    tagline: 'Application metier B2B workflows et validations',
    summary: "Pilotage des temps de travail avec workflows de validation et controles metier.",
    stack: 'React, TypeScript, API REST',
    objective: "Fiabiliser le suivi d'activite et reduire les erreurs de saisie.",
    context: 'Application interne pour equipes RH et managers multi-sites.',
    role: 'Front-end React, conception UX des formulaires et integration API.',
    interesting: 'Gestion de regles metier complexes cote front;Workflow de validation en plusieurs etapes;Ergonomie orientee saisie rapide',
    previewClassName:
      'bg-[linear-gradient(140deg,oklch(0.3_0.06_255),oklch(0.47_0.14_253),oklch(0.25_0.04_261))]',
    demoUrl: '#',
    codeUrl: '#',
  },
  {
    title: 'Todo App',
    subtitle: 'Application simple orientee UX et etat applicatif, concue pour etre rapide et maintenable.',
    tagline: 'Suivi de taches orientee productivite et lisibilite',
    summary: 'Gestion de taches claire avec priorites, filtres et interaction fluide.',
    stack: 'React, Zustand, Tailwind',
    objective: "Construire une base solide pour tester UX, state management et perf.",
    context: "Projet d'entrainement produit pour iterer vite sur les parcours utilisateur.",
    role: "Conception front complete: UI, architecture d'etat et interactions.",
    interesting: 'Refactor progressif sans regressions;Accessibilite clavier et feedback visuel;Optimisation des rerenders',
    previewClassName:
      'bg-[linear-gradient(135deg,oklch(0.94_0.03_244),oklch(0.8_0.14_230),oklch(0.92_0.04_250))]',
    demoUrl: '#',
    codeUrl: '#',
  },
  {
    title: 'Site Portfolio',
    subtitle: 'Site vitrine technique avec dark mode, design system et micro-interactions.',
    tagline: 'Portfolio evolutif avec edition admin et analytics',
    summary: 'Presentation de projets, competences et parcours avec edition admin.',
    stack: 'Next.js, TypeScript, Shadcn',
    objective: 'Montrer les choix techniques, la qualite UI et la maintenabilite.',
    context: 'Vitrine professionnelle destinee a des recruteurs techniques et managers.',
    role: 'Architecture front, implementation UI, theming et parcours admin.',
    interesting: "Systeme d'edition en place;Composants reutilisables et typage strict;Preparation au branchement API",
    previewClassName:
      'bg-[linear-gradient(135deg,oklch(0.31_0.06_278),oklch(0.45_0.18_294),oklch(0.29_0.07_250))]',
    demoUrl: '#',
    codeUrl: '#',
  },
  {
    title: 'Autres',
    subtitle:
      'Certains projets presentes plus loin ont ete realises dans un cadre de formation. Je les conserve pour montrer mon evolution technique et ma facon de prendre du recul sur mon travail.',
    tagline: "Selection de projets complementaires pour montrer l'evolution",
    summary: 'Selection de travaux annexes servant de reference pour suivre la progression.',
    stack: 'React, JavaScript, CSS',
    objective: 'Documenter l evolution et les axes d amelioration sur la duree.',
    context: 'Projets de formation et experimentations personnelles.',
    role: 'Developpement front et relecture critique des choix techniques.',
    interesting: 'Comparaison des approches dans le temps;Amelioration continue de la qualite;Consolidation des fondamentaux',
    previewClassName:
      'bg-[linear-gradient(140deg,oklch(0.83_0.03_245),oklch(0.9_0.02_250),oklch(0.8_0.02_255))] dark:bg-[linear-gradient(135deg,oklch(0.24_0.04_260),oklch(0.32_0.06_258),oklch(0.2_0.03_262))]',
    demoUrl: '#',
    codeUrl: '#',
  },
];

export const skills: SkillItem[] = [
  { label: 'UI & Design System', icon: Layers },
  { label: 'Performance Optimisation', icon: Gauge },
  { label: 'API & Backend Integration', icon: Server },
  { label: 'Architecture Front', icon: Braces },
];

export const hero = {
  titlePrefix: 'Developpeur Front-end',
  titleSuffix: 'React / Next.js',
  subtitle: 'Front-end moderne oriente performance, maintenabilite et regles metier.',
  summaryTitle: 'Apercu IA',
  summaryItems: ['Stack : React, Next.js, TypeScript', 'Qualite : Tests, perf, accessibilite', 'Interet : IA d assistance'],
};

export const dailyWorkItems: DailyWorkItem[] = [
  {
    title: 'Architecture Front',
    description:
      'Structuration d applications React/Next.js avec une approche scalable : decoupage clair et responsabilites bien definies.',
    icon: Braces,
  },
  {
    title: 'Qualite & Tests',
    description:
      'Mise en place de tests cibles (unitaires, composants, E2E) pour securiser les parcours critiques sans sur-tester.',
    icon: ShieldCheck,
  },
  {
    title: 'Integration API & Metier',
    description:
      'Consommation d API, gestion de regles metier cote front, validations et messages clairs pour l utilisateur.',
    icon: PlugZap,
  },
  {
    title: 'UX & Accessibilite',
    description: 'Interfaces lisibles, coherentes et utilisables, pensees pour durer et evoluer.',
    icon: Accessibility,
  },
];

