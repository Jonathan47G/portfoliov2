import type { SkillItem as Skill } from '@shared/type';
import { SkillPill } from '../atoms/SkillPill';

type SkillsSectionProps = {
  items: Skill[];
  adminMode?: boolean;
};

export function SkillsSection({ items, adminMode = false }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      className={`relative bg-white/45 px-4 pb-6 dark:bg-transparent sm:px-6 sm:pb-8 lg:px-8 xl:px-10 ${adminMode ? 'outline outline-1 outline-dashed outline-cyan-400/60' : ''}`}
    >
      {adminMode ? (
        <span className="absolute top-2 left-2 inline-flex items-center rounded-md border border-cyan-400/55 bg-cyan-500/15 px-2 py-1 text-xs font-semibold text-cyan-100 dark:text-cyan-200">
          Modifier section
        </span>
      ) : null}
      <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-slate-200/75 pt-5 dark:border-white/10">
        {items.map((item) => (
          <SkillPill key={item.label} label={item.label} icon={item.icon} />
        ))}
      </div>
    </section>
  );
}

