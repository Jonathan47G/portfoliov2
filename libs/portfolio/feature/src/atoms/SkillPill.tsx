import type { LucideIcon } from 'lucide-react';

type SkillPillProps = {
  label: string;
  icon: LucideIcon;
};

export function SkillPill({ label, icon: Icon }: SkillPillProps) {
  return (
    <div className="flex items-center gap-2 text-base text-slate-700 dark:text-slate-100">
      <Icon className="h-4 w-4 text-cyan-500 dark:text-cyan-300" />
      <span className="font-medium">{label}</span>
    </div>
  );
}
