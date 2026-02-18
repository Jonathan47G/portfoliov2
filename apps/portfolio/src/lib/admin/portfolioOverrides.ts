import type { NavItem, ProjectCardItem } from '@shared/type';

const ADMIN_MODE_KEY = 'portfolio-admin-mode-v1';
const PORTFOLIO_OVERRIDES_KEY = 'portfolio-home-overrides-v2';
const OVERRIDES_UPDATED_EVENT = 'portfolio-overrides-updated';
const ADMIN_MODE_UPDATED_EVENT = 'portfolio-admin-mode-updated';

export type PortfolioHeroOverrides = {
  titlePrefix: string;
  titleSuffix: string;
  subtitle: string;
  summaryTitle: string;
  summaryItems: string[];
};

export type PortfolioDailyWorkItemOverrides = {
  title: string;
  description: string;
};

export type PortfolioHomeOverrides = {
  navItems: NavItem[];
  projects: ProjectCardItem[];
  hero: PortfolioHeroOverrides | null;
  projectsSectionTitle: string;
  whatIDoSectionTitle: string;
  dailyWorkItems: PortfolioDailyWorkItemOverrides[];
};

function createEmptyOverrides(): PortfolioHomeOverrides {
  return {
    navItems: [],
    projects: [],
    hero: null,
    projectsSectionTitle: '',
    whatIDoSectionTitle: '',
    dailyWorkItems: [],
  };
}

function getStorage(): Storage | null {
  if (typeof window === 'undefined') {
    return null;
  }

  return window.localStorage;
}

function emitEvent(eventName: string): void {
  if (typeof window === 'undefined') {
    return;
  }

  window.dispatchEvent(new Event(eventName));
}

export function getAdminMode(): boolean {
  const storage = getStorage();
  if (!storage) {
    return false;
  }

  return storage.getItem(ADMIN_MODE_KEY) === '1';
}

export function setAdminMode(enabled: boolean): void {
  const storage = getStorage();
  if (!storage) {
    return;
  }

  storage.setItem(ADMIN_MODE_KEY, enabled ? '1' : '0');
  emitEvent(ADMIN_MODE_UPDATED_EVENT);
}

export function onAdminModeUpdated(listener: () => void): () => void {
  if (typeof window === 'undefined') {
    return () => undefined;
  }

  const handler = () => listener();
  window.addEventListener(ADMIN_MODE_UPDATED_EVENT, handler);
  return () => window.removeEventListener(ADMIN_MODE_UPDATED_EVENT, handler);
}

function sanitizeHero(raw: unknown): PortfolioHeroOverrides | null {
  if (!raw || typeof raw !== 'object') {
    return null;
  }

  const candidate = raw as Partial<PortfolioHeroOverrides>;
  if (
    typeof candidate.titlePrefix !== 'string' ||
    typeof candidate.titleSuffix !== 'string' ||
    typeof candidate.subtitle !== 'string' ||
    typeof candidate.summaryTitle !== 'string' ||
    !Array.isArray(candidate.summaryItems)
  ) {
    return null;
  }

  const summaryItems = candidate.summaryItems
    .filter((item): item is string => typeof item === 'string')
    .map((item) => item.trim());

  return {
    titlePrefix: candidate.titlePrefix.trim(),
    titleSuffix: candidate.titleSuffix.trim(),
    subtitle: candidate.subtitle.trim(),
    summaryTitle: candidate.summaryTitle.trim(),
    summaryItems,
  };
}

function sanitizeProjects(raw: unknown): ProjectCardItem[] {
  if (!Array.isArray(raw)) {
    return [];
  }

  return raw
    .filter(
      (item): item is ProjectCardItem =>
        !!item &&
        typeof item === 'object' &&
        typeof item.title === 'string' &&
        typeof item.subtitle === 'string' &&
        typeof item.previewClassName === 'string'
    )
    .map((item) => ({
      title: item.title.trim(),
      subtitle: item.subtitle.trim(),
      tagline: typeof item.tagline === 'string' ? item.tagline.trim() : '',
      summary: typeof item.summary === 'string' ? item.summary.trim() : '',
      stack: typeof item.stack === 'string' ? item.stack.trim() : '',
      objective: typeof item.objective === 'string' ? item.objective.trim() : '',
      context: typeof item.context === 'string' ? item.context.trim() : '',
      role: typeof item.role === 'string' ? item.role.trim() : '',
      interesting: typeof item.interesting === 'string' ? item.interesting.trim() : '',
      previewClassName: item.previewClassName,
      imageUrl: typeof item.imageUrl === 'string' ? item.imageUrl.trim() : '',
      demoUrl: typeof item.demoUrl === 'string' ? item.demoUrl.trim() : '#',
      codeUrl: typeof item.codeUrl === 'string' ? item.codeUrl.trim() : '#',
    }));
}

function sanitizeDailyWorkItems(raw: unknown): PortfolioDailyWorkItemOverrides[] {
  if (!Array.isArray(raw)) {
    return [];
  }

  return raw
    .filter(
      (item): item is PortfolioDailyWorkItemOverrides =>
        !!item &&
        typeof item === 'object' &&
        typeof item.title === 'string' &&
        typeof item.description === 'string'
    )
    .map((item) => ({
      title: item.title.trim(),
      description: item.description.trim(),
    }));
}

function sanitizeNavItems(raw: unknown): NavItem[] {
  if (!Array.isArray(raw)) {
    return [];
  }

  return raw
    .filter((item): item is NavItem => !!item && typeof item.label === 'string' && typeof item.href === 'string')
    .map((item) => ({ label: item.label.trim(), href: item.href.trim() }));
}

function sanitizeOverrides(raw: unknown): PortfolioHomeOverrides {
  if (!raw || typeof raw !== 'object') {
    return createEmptyOverrides();
  }

  const payload = raw as Partial<PortfolioHomeOverrides>;
  return {
    navItems: sanitizeNavItems(payload.navItems),
    projects: sanitizeProjects(payload.projects),
    hero: sanitizeHero(payload.hero),
    projectsSectionTitle:
      typeof payload.projectsSectionTitle === 'string' ? payload.projectsSectionTitle.trim() : '',
    whatIDoSectionTitle: typeof payload.whatIDoSectionTitle === 'string' ? payload.whatIDoSectionTitle.trim() : '',
    dailyWorkItems: sanitizeDailyWorkItems(payload.dailyWorkItems),
  };
}

export function loadPortfolioHomeOverrides(): PortfolioHomeOverrides {
  const storage = getStorage();
  if (!storage) {
    return createEmptyOverrides();
  }

  const payload = storage.getItem(PORTFOLIO_OVERRIDES_KEY);
  if (!payload) {
    return createEmptyOverrides();
  }

  try {
    const parsed = JSON.parse(payload) as unknown;
    return sanitizeOverrides(parsed);
  } catch (error) {
    console.error('Unable to parse portfolio overrides from localStorage', error);
    return createEmptyOverrides();
  }
}

export function savePortfolioHomeOverrides(overrides: PortfolioHomeOverrides): void {
  const storage = getStorage();
  if (!storage) {
    return;
  }

  storage.setItem(PORTFOLIO_OVERRIDES_KEY, JSON.stringify(overrides));
  emitEvent(OVERRIDES_UPDATED_EVENT);
}

export function clearPortfolioHomeOverrides(): void {
  const storage = getStorage();
  if (!storage) {
    return;
  }

  storage.removeItem(PORTFOLIO_OVERRIDES_KEY);
  emitEvent(OVERRIDES_UPDATED_EVENT);
}

export function onPortfolioOverridesUpdated(listener: () => void): () => void {
  if (typeof window === 'undefined') {
    return () => undefined;
  }

  const handler = () => listener();
  window.addEventListener(OVERRIDES_UPDATED_EVENT, handler);
  return () => window.removeEventListener(OVERRIDES_UPDATED_EVENT, handler);
}
