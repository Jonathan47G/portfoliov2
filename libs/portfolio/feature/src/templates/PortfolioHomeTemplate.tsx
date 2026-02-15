import type { NavItem, ProjectCardItem, SkillItem } from '@shared/type';
import type { DailyWorkItem } from '../content/portfolioContent';

import { HeroSection } from '../organisms/HeroSection';
import { PortfolioHeader } from '../organisms/PortfolioHeader';
import { ProjectsSection } from '../organisms/ProjectsSection';
import { SkillsSection } from '../organisms/SkillsSection';
import { WhatIDoSection } from '../organisms/WhatIDoSection';

type PortfolioHomeTemplateProps = {
  navItems: NavItem[];
  projects: ProjectCardItem[];
  skills: SkillItem[];
  dailyWorkItems: DailyWorkItem[];
  hero: {
    titlePrefix: string;
    titleSuffix: string
    subtitle: string;
    summaryTitle: string;
    summaryItems: string[];
  };
};

export function PortfolioHomeTemplate({
  navItems,
  projects,
  skills,
  dailyWorkItems,
  hero,
}: PortfolioHomeTemplateProps) {
  return (
    <main className="relative min-h-dvh overflow-hidden bg-slate-100 p-0 dark:bg-slate-950">
      <div className="pointer-events-none absolute inset-0 bg-[url('/images/portfolio-bg-light.svg')] bg-cover bg-center dark:bg-[url('/images/portfolio-bg-dark.svg')]" />
      <div className="relative mx-auto flex min-h-dvh w-full max-w-none flex-col overflow-hidden border border-slate-200/65 bg-white/52 shadow-[0_16px_42px_rgba(15,23,42,0.12)] backdrop-blur-sm dark:border-white/10 dark:bg-slate-900/45 dark:bg-[linear-gradient(180deg,rgba(8,15,55,0.5),rgba(14,11,36,0.58))] dark:shadow-[0_24px_70px_rgba(3,8,28,0.5)]">
        <PortfolioHeader items={navItems} />
        <HeroSection
          titlePrefix={hero.titlePrefix}
          titleSuffix={hero.titleSuffix}
          subtitle={hero.subtitle}
          summaryTitle={hero.summaryTitle}
          summaryItems={hero.summaryItems}
        />
        <WhatIDoSection items={dailyWorkItems} />
        <ProjectsSection items={projects} />
        <SkillsSection items={skills} />
      </div>
    </main>
  );
}

