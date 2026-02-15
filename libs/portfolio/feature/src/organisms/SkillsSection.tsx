import type { SkillItem as Skill } from '@shared/type';
import { SkillPill } from '../atoms/SkillPill';

type SkillsSectionProps = {
  items: Skill[];
};

export function SkillsSection({ items }: SkillsSectionProps) {
  return (
    <section id="skills" className="bg-white/45 px-4 pb-6 dark:bg-transparent sm:px-6 sm:pb-8 lg:px-8 xl:px-10">
      <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-slate-200/75 pt-5 dark:border-white/10">
        {items.map((item) => (
          <SkillPill key={item.label} label={item.label} icon={item.icon} />
        ))}
      </div>
    </section>
  );
}

