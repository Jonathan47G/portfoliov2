import type { ProjectCardItem } from '@shared/type';
import { Code2, ExternalLink } from 'lucide-react';

type ProjectCardProps = ProjectCardItem;

export function ProjectCard({
  title,
  subtitle,
  previewClassName,
  demoUrl = '#',
  codeUrl = '#',
}: ProjectCardProps) {
  return (
    <article className="w-full max-w-[320px] overflow-hidden rounded-2xl border border-slate-200/80 bg-white/92 shadow-[0_12px_26px_rgba(15,23,42,0.14)] dark:border-white/12 dark:bg-slate-900/42 dark:shadow-[0_20px_36px_rgba(2,6,23,0.45)]">
      <div className={`h-24 border-b border-slate-200/75 dark:border-white/10 ${previewClassName}`} />
      <div className="space-y-3 p-4">
        <div>
          <h3 className="text-[2rem] leading-none font-semibold text-slate-900 dark:text-slate-100">{title}</h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{subtitle}</p>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <a
            href={demoUrl}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md border border-blue-300/45 bg-blue-50 px-3 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 dark:border-cyan-300/35 dark:bg-cyan-400/18 dark:text-cyan-100 dark:hover:bg-cyan-400/28"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Demo
          </a>
          <a
            href={codeUrl}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-slate-100 px-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-200 dark:border-white/20 dark:bg-white/8 dark:text-slate-100 dark:hover:bg-white/14"
          >
            <Code2 className="h-3.5 w-3.5" />
            Code
          </a>
        </div>
      </div>
    </article>
  );
}

