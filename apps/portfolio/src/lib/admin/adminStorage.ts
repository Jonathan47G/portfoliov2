import type { AdminArticle, AdminSection, AdminStore, VisitEntry } from './adminTypes';

const ADMIN_STORAGE_KEY = 'portfolio-admin-store-v1';

type CreateSectionInput = {
  title: string;
  description: string;
};

type CreateArticleInput = {
  sectionId: string | null;
  title: string;
  excerpt: string;
  content: string;
};

function createId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID()}`;
  }

  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function createEmptyStore(): AdminStore {
  return {
    sections: [],
    articles: [],
    visits: {
      totalVisits: 0,
      byPath: {},
      lastVisitedAt: null,
      history: [],
    },
    updatedAt: new Date().toISOString(),
  };
}

function getLocalStorage(): Storage | null {
  if (typeof window === 'undefined') {
    return null;
  }

  return window.localStorage;
}

function saveStore(store: AdminStore): void {
  const storage = getLocalStorage();
  if (!storage) {
    return;
  }

  storage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(store));
}

function sanitizeStore(raw: unknown): AdminStore {
  if (!raw || typeof raw !== 'object') {
    return createEmptyStore();
  }

  const input = raw as Partial<AdminStore>;
  const base = createEmptyStore();

  return {
    sections: Array.isArray(input.sections) ? (input.sections as AdminSection[]) : base.sections,
    articles: Array.isArray(input.articles) ? (input.articles as AdminArticle[]) : base.articles,
    visits:
      input.visits && typeof input.visits === 'object'
        ? {
            totalVisits:
              typeof input.visits.totalVisits === 'number' ? input.visits.totalVisits : base.visits.totalVisits,
            byPath:
              input.visits.byPath && typeof input.visits.byPath === 'object'
                ? (input.visits.byPath as Record<string, number>)
                : base.visits.byPath,
            lastVisitedAt:
              typeof input.visits.lastVisitedAt === 'string' || input.visits.lastVisitedAt === null
                ? input.visits.lastVisitedAt
                : base.visits.lastVisitedAt,
            history: Array.isArray(input.visits.history) ? (input.visits.history as VisitEntry[]) : base.visits.history,
          }
        : base.visits,
    updatedAt: typeof input.updatedAt === 'string' ? input.updatedAt : base.updatedAt,
  };
}

export function loadAdminStore(): AdminStore {
  const storage = getLocalStorage();
  if (!storage) {
    return createEmptyStore();
  }

  const payload = storage.getItem(ADMIN_STORAGE_KEY);
  if (!payload) {
    return createEmptyStore();
  }

  try {
    const parsed = JSON.parse(payload) as unknown;
    return sanitizeStore(parsed);
  } catch (error) {
    console.error('Unable to parse admin store from localStorage', error);
    return createEmptyStore();
  }
}

function updateStore(updater: (current: AdminStore) => AdminStore): AdminStore {
  const current = loadAdminStore();
  const next = updater(current);
  next.updatedAt = new Date().toISOString();
  saveStore(next);
  return next;
}

export function createSection(input: CreateSectionInput): AdminStore {
  const title = input.title.trim();
  const description = input.description.trim();
  if (!title) {
    return loadAdminStore();
  }

  return updateStore((current) => {
    const section: AdminSection = {
      id: createId('section'),
      title,
      description,
      createdAt: new Date().toISOString(),
    };

    return {
      ...current,
      sections: [section, ...current.sections],
    };
  });
}

export function deleteSection(sectionId: string): AdminStore {
  return updateStore((current) => ({
    ...current,
    sections: current.sections.filter((section) => section.id !== sectionId),
    articles: current.articles.filter((article) => article.sectionId !== sectionId),
  }));
}

export function createArticle(input: CreateArticleInput): AdminStore {
  const title = input.title.trim();
  const excerpt = input.excerpt.trim();
  const content = input.content.trim();
  if (!title || !content) {
    return loadAdminStore();
  }

  return updateStore((current) => {
    const hasSection = input.sectionId && current.sections.some((section) => section.id === input.sectionId);
    const article: AdminArticle = {
      id: createId('article'),
      sectionId: hasSection ? input.sectionId : null,
      title,
      excerpt,
      content,
      createdAt: new Date().toISOString(),
    };

    return {
      ...current,
      articles: [article, ...current.articles],
    };
  });
}

export function deleteArticle(articleId: string): AdminStore {
  return updateStore((current) => ({
    ...current,
    articles: current.articles.filter((article) => article.id !== articleId),
  }));
}

export function recordVisit(path: string): AdminStore {
  const normalizedPath = path.trim() || '/';
  return updateStore((current) => {
    const historyEntry: VisitEntry = {
      id: createId('visit'),
      path: normalizedPath,
      visitedAt: new Date().toISOString(),
    };
    const history = [historyEntry, ...current.visits.history].slice(0, 100);
    const currentCount = current.visits.byPath[normalizedPath] ?? 0;

    return {
      ...current,
      visits: {
        totalVisits: current.visits.totalVisits + 1,
        byPath: {
          ...current.visits.byPath,
          [normalizedPath]: currentCount + 1,
        },
        lastVisitedAt: historyEntry.visitedAt,
        history,
      },
    };
  });
}

export function resetVisitMetrics(): AdminStore {
  return updateStore((current) => ({
    ...current,
    visits: {
      totalVisits: 0,
      byPath: {},
      lastVisitedAt: null,
      history: [],
    },
  }));
}

