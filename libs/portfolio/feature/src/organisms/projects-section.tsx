import { ProjectCard } from '@portfoliov2/shared-feature';
import type { ProjectCardItem } from '@portfoliov2/shared-type';

type ProjectsSectionProps = {
  items: ProjectCardItem[];
};

export function ProjectsSection({ items }: ProjectsSectionProps) {
  return (
    <section id="projects" className="space-y-4 px-4 py-6 sm:space-y-5 sm:px-6 sm:py-8 lg:px-8 xl:px-10">
      <div className="flex items-center gap-3 sm:gap-6">
        <h2 className="text-2xl font-bold text-foreground sm:text-3xl lg:text-4xl">Projets recents</h2>
        <div className="h-px flex-1 bg-gradient-to-r from-border via-border/30 to-transparent" />
      </div>
      <div className="grid justify-center gap-4 [grid-template-columns:repeat(auto-fit,minmax(280px,360px))]">
        {items.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}
