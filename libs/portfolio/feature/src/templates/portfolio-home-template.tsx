import type { NavItem, ProjectCardItem, SkillItem } from '@portfoliov2/shared-type';

import { HeroSection } from '../organisms/hero-section';
import { PortfolioHeader } from '../organisms/portfolio-header';
import { ProjectsSection } from '../organisms/projects-section';
import { SkillsSection } from '../organisms/skills-section';

type PortfolioHomeTemplateProps = {
  navItems: NavItem[];
  projects: ProjectCardItem[];
  skills: SkillItem[];
  hero: {
    titlePrefix: string;
    titleSuffix: string;
    subtitle: string;
    summaryTitle: string;
    summaryItems: string[];
  };
};

export function PortfolioHomeTemplate({ navItems, projects, skills, hero }: PortfolioHomeTemplateProps) {
  return (
    <main className="min-h-screen bg-[radial-gradient(1200px_600px_at_50%_0%,rgba(76,29,149,0.55),transparent_65%),radial-gradient(850px_500px_at_10%_10%,rgba(30,64,175,0.25),transparent_60%),#030616] px-2 py-3 sm:px-4 sm:py-5 lg:px-6">
      <div className="pointer-events-none fixed inset-0 opacity-45 bg-[radial-gradient(rgba(255,255,255,0.18)_1px,transparent_1px)] bg-size-[4px_4px]" />
      <div className="mx-auto flex w-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[linear-gradient(180deg,rgba(8,15,55,0.94),rgba(14,11,36,0.95))] shadow-[0_24px_70px_rgba(6,10,40,0.7)] sm:rounded-2xl">
        <PortfolioHeader items={navItems} />
        <HeroSection
          titlePrefix={hero.titlePrefix}
          titleSuffix={hero.titleSuffix}
          subtitle={hero.subtitle}
          summaryTitle={hero.summaryTitle}
          summaryItems={hero.summaryItems}
        />
        <ProjectsSection items={projects} />
        <SkillsSection items={skills} />
      </div>
    </main>
  );
}
