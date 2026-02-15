import type { ProjectCardItem } from '@shared/type';
import { ProjectCard } from '../molecules/ProjectCard';

type ProjectsSectionProps = {
  items: ProjectCardItem[];
};

export function ProjectsSection({ items }: ProjectsSectionProps) {
  return (
    <section id="projects" className="w-full bg-white/45 py-6 dark:bg-transparent sm:py-8">
      <div className="px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="flex items-center gap-3 sm:gap-6">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 sm:text-3xl lg:text-4xl">Projets principaux</h2>
          <div className="h-px flex-1 bg-gradient-to-r from-slate-300/80 via-slate-200/55 to-transparent dark:from-white/25 dark:via-white/10" />
        </div>
      </div>
      <div className="mt-4 w-full px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="mx-auto grid w-full max-w-[1160px] justify-center gap-4 [grid-template-columns:repeat(auto-fit,minmax(240px,320px))]">
          {items.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}

