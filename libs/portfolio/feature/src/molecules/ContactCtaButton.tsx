import { Button } from '@shared/shadcn';
import { BriefcaseBusiness } from 'lucide-react';

type ContactCtaButtonProps = {
  size?: 'sm' | 'lg';
  variant?: 'default' | 'outline';
};

export function ContactCtaButton({ size = 'sm', variant = 'default' }: ContactCtaButtonProps) {
  const isCompact = size === 'sm';
  return (
    <Button
      size={size}
      variant={variant === 'outline' ? 'outline' : undefined}
      className={
        isCompact
          ? 'h-8 rounded-md border border-slate-300/80 bg-white/82 px-3 text-slate-700 hover:bg-white dark:border-white/15 dark:bg-white/8 dark:text-slate-100 dark:hover:bg-white/14'
          : 'h-10 rounded-xl border border-slate-300/80 bg-white/84 px-4 text-sm text-slate-700 hover:bg-white dark:border-white/20 dark:bg-white/8 dark:text-slate-100 dark:hover:bg-white/12 sm:h-12 sm:px-7 sm:text-base'
      }
      aria-label="Me contacter"
    >
      <BriefcaseBusiness className={isCompact ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
      Me contacter
    </Button>
  );
}

