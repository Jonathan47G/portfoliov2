import {
  dailyWorkItems,
  hero,
  navItems,
  PortfolioHomeTemplate,
  projects,
  skills,
} from '@portfoliov2/portfolio-feature';

export default function HomePage() {
  return (
    <PortfolioHomeTemplate
      navItems={navItems}
      projects={projects}
      skills={skills}
      dailyWorkItems={dailyWorkItems}
      hero={hero}
    />
  );
}
