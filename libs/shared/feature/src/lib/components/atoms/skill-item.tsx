import type { LucideIcon } from 'lucide-react';

type SkillItemProps = {
  label: string;
  icon: LucideIcon;
};

export function SkillItem({ label, icon: Icon }: SkillItemProps) {
  return (
    <div className="flex items-center gap-2 border-t border-border/60 pt-3 text-lg text-foreground">
      <Icon className="h-5 w-5 text-primary" />
      <span>{label}</span>
    </div>
  );
}
