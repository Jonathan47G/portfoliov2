import { SkillItem } from '@portfoliov2/shared-feature';
import type { SkillItem as Skill } from '@portfoliov2/shared-type';

type SkillsSectionProps = {
  items: Skill[];
};

export function SkillsSection({ items }: SkillsSectionProps) {
  return (
    <section id="skills" className="px-4 pb-6 sm:px-6 sm:pb-8 lg:px-8 xl:px-10">
      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
        {items.map((item) => (
          <SkillItem key={item.label} label={item.label} icon={item.icon} />
        ))}
      </div>
    </section>
  );
}
