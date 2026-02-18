'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  dailyWorkItems as defaultDailyWorkItems,
  hero as defaultHero,
  navItems as defaultNavItems,
  PortfolioHomeTemplate,
  projects as defaultProjects,
  skills,
} from '@portfoliov2/portfolio-feature';
import {
  getAdminMode,
  onAdminModeUpdated,
  onPortfolioOverridesUpdated,
  setAdminMode as setAdminModeStorage,
  type PortfolioDailyWorkItemOverrides,
  type PortfolioHomeOverrides,
} from '@/lib/admin/portfolioOverrides';
import { getPortfolioContentRepository } from '@/lib/content/portfolioContentRepository';
import { AdminDock } from './_components/AdminDock';

type HomeDraft = {
  navItems: typeof defaultNavItems;
  hero: typeof defaultHero;
  projects: typeof defaultProjects;
  projectsSectionTitle: string;
  whatIDoSectionTitle: string;
  dailyWorkItems: typeof defaultDailyWorkItems;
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

function resolveDailyWorkItems(overrides: PortfolioDailyWorkItemOverrides[]): typeof defaultDailyWorkItems {
  return defaultDailyWorkItems.map((item, index) => ({
    ...item,
    ...(overrides[index] ?? {}),
  }));
}

function buildDraftFromOverrides(overrides: PortfolioHomeOverrides): HomeDraft {
  return {
    navItems: overrides.navItems.length ? overrides.navItems : defaultNavItems,
    hero: overrides.hero
      ? {
          ...defaultHero,
          ...overrides.hero,
          summaryItems: overrides.hero.summaryItems.length ? overrides.hero.summaryItems : defaultHero.summaryItems,
        }
      : defaultHero,
    projects: overrides.projects.length ? overrides.projects : defaultProjects,
    projectsSectionTitle: overrides.projectsSectionTitle || 'Projets principaux',
    whatIDoSectionTitle: overrides.whatIDoSectionTitle || 'Ce que je fais au quotidien',
    dailyWorkItems: resolveDailyWorkItems(overrides.dailyWorkItems),
  };
}

export default function HomePage() {
  const contentRepository = useMemo(() => getPortfolioContentRepository(), []);
  const [draft, setDraft] = useState<HomeDraft>(() => buildDraftFromOverrides(createEmptyOverrides()));
  const [adminMode, setAdminMode] = useState(false);
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    let active = true;
    setAdminMode(getAdminMode());

    const refreshDraft = () => {
      void contentRepository
        .loadHomeOverrides()
        .then((overrides) => {
          if (!active) {
            return;
          }

          setDraft(buildDraftFromOverrides(overrides));
          setDirty(false);
        })
        .catch((error) => {
          console.error('Failed to load portfolio content overrides', error);
        });
    };

    refreshDraft();

    const unsubscribeOverrides = onPortfolioOverridesUpdated(refreshDraft);
    const unsubscribeMode = onAdminModeUpdated(() => {
      setAdminMode(getAdminMode());
    });

    return () => {
      active = false;
      unsubscribeOverrides();
      unsubscribeMode();
    };
  }, [contentRepository]);

  const handleSave = () => {
    void contentRepository
      .saveHomeOverrides({
        navItems: draft.navItems,
        projects: draft.projects,
        hero: draft.hero,
        projectsSectionTitle: draft.projectsSectionTitle,
        whatIDoSectionTitle: draft.whatIDoSectionTitle,
        dailyWorkItems: draft.dailyWorkItems.map((item) => ({
          title: item.title,
          description: item.description,
        })),
      })
      .then(() => {
        setDirty(false);
      })
      .catch((error) => {
        console.error('Failed to save portfolio content overrides', error);
      });
  };

  const handleQuit = () => {
    if (dirty && !window.confirm('Des modifications non sauvegardees seront perdues. Quitter ?')) {
      return;
    }

    setAdminModeStorage(false);
    setAdminMode(false);
  };

  const handleHeroFieldChange = (
    field: 'titlePrefix' | 'titleSuffix' | 'subtitle' | 'summaryTitle',
    value: string
  ) => {
    setDraft((prev) => ({
      ...prev,
      hero: {
        ...prev.hero,
        [field]: value,
      },
    }));
    setDirty(true);
  };

  const handleHeroSummaryItemChange = (index: number, value: string) => {
    setDraft((prev) => ({
      ...prev,
      hero: {
        ...prev.hero,
        summaryItems: prev.hero.summaryItems.map((item, itemIndex) => (itemIndex === index ? value : item)),
      },
    }));
    setDirty(true);
  };

  const handleProjectFieldChange = (
    index: number,
    field:
      | 'title'
      | 'subtitle'
      | 'tagline'
      | 'summary'
      | 'stack'
      | 'objective'
      | 'context'
      | 'role'
      | 'interesting'
      | 'demoUrl'
      | 'codeUrl'
      | 'imageUrl',
    value: string
  ) => {
    setDraft((prev) => ({
      ...prev,
      projects: prev.projects.map((project, projectIndex) =>
        projectIndex === index ? { ...project, [field]: value } : project
      ),
    }));
    setDirty(true);
  };

  const handleNavItemFieldChange = (index: number, field: 'label' | 'href', value: string) => {
    setDraft((prev) => ({
      ...prev,
      navItems: prev.navItems.map((item, itemIndex) => (itemIndex === index ? { ...item, [field]: value } : item)),
    }));
    setDirty(true);
  };

  const handleDailyWorkItemFieldChange = (index: number, field: 'title' | 'description', value: string) => {
    setDraft((prev) => ({
      ...prev,
      dailyWorkItems: prev.dailyWorkItems.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item
      ),
    }));
    setDirty(true);
  };

  return (
    <PortfolioHomeTemplate
      navItems={draft.navItems}
      projects={draft.projects}
      skills={skills}
      dailyWorkItems={draft.dailyWorkItems}
      hero={draft.hero}
      adminMode={adminMode}
      projectsSectionTitle={draft.projectsSectionTitle}
      whatIDoSectionTitle={draft.whatIDoSectionTitle}
      onNavItemFieldChange={handleNavItemFieldChange}
      onProjectsSectionTitleChange={(value) => {
        setDraft((prev) => ({ ...prev, projectsSectionTitle: value }));
        setDirty(true);
      }}
      onWhatIDoSectionTitleChange={(value) => {
        setDraft((prev) => ({ ...prev, whatIDoSectionTitle: value }));
        setDirty(true);
      }}
      onDailyWorkItemFieldChange={handleDailyWorkItemFieldChange}
      onHeroFieldChange={handleHeroFieldChange}
      onHeroSummaryItemChange={handleHeroSummaryItemChange}
      onProjectFieldChange={handleProjectFieldChange}
      adminToolbar={
        <AdminDock
          adminMode={adminMode}
          dirty={dirty}
          onEnable={() => {
            setAdminModeStorage(true);
            setAdminMode(true);
          }}
          onSave={handleSave}
          onQuit={handleQuit}
          loadAnalytics={contentRepository.loadAnalytics}
        />
      }
    />
  );
}
