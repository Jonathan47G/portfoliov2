import { loadAdminStore } from '@/lib/admin/adminStorage';
import type { VisitMetrics } from '@/lib/admin/adminTypes';
import {
  loadPortfolioHomeOverrides,
  savePortfolioHomeOverrides,
  type PortfolioHomeOverrides,
} from '@/lib/admin/portfolioOverrides';

export type PortfolioContentRepository = {
  loadHomeOverrides: () => Promise<PortfolioHomeOverrides>;
  saveHomeOverrides: (overrides: PortfolioHomeOverrides) => Promise<void>;
  loadAnalytics: () => Promise<VisitMetrics>;
};

const localStorageRepository: PortfolioContentRepository = {
  async loadHomeOverrides() {
    return loadPortfolioHomeOverrides();
  },
  async saveHomeOverrides(overrides) {
    savePortfolioHomeOverrides(overrides);
  },
  async loadAnalytics() {
    return loadAdminStore().visits;
  },
};

export function getPortfolioContentRepository(): PortfolioContentRepository {
  // TODO(API): swap this implementation when backend endpoints are ready.
  return localStorageRepository;
}
