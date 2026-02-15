import type { LucideIcon } from 'lucide-react';

type SkillItemProps = {
  label: string;
  icon: LucideIcon;
};

export function SkillItem({ label, icon: Icon }: SkillItemProps) {
  return (
    <div className="flex items-center gap-2 rounded-md border border-white/10 bg-black/20 px-3 py-2 text-sm text-slate-100 sm:text-base">
      <Icon className="h-4 w-4 text-cyan-300" />
      <span>{label}</span>
    </div>
  );
}
