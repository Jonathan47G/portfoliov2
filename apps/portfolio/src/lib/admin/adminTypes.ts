export type AdminSection = {
  id: string;
  title: string;
  description: string;
  createdAt: string;
};

export type AdminArticle = {
  id: string;
  sectionId: string | null;
  title: string;
  excerpt: string;
  content: string;
  createdAt: string;
};

export type VisitEntry = {
  id: string;
  path: string;
  visitedAt: string;
};

export type VisitMetrics = {
  totalVisits: number;
  byPath: Record<string, number>;
  lastVisitedAt: string | null;
  history: VisitEntry[];
};

export type AdminStore = {
  sections: AdminSection[];
  articles: AdminArticle[];
  visits: VisitMetrics;
  updatedAt: string;
};

