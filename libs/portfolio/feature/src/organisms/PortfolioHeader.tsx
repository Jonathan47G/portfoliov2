import type { NavItem } from '@shared/type';

import { InlineEditableText } from '../atoms/InlineEditableText';
import { ContactCtaButton } from '../molecules/ContactCtaButton';
import { SiteBrand } from '../molecules/SiteBrand';
import { ThemeToggle } from '../molecules/ThemeToggle';
import { NavLink } from '../atoms/NavLink';

type PortfolioHeaderProps = {
  items: NavItem[];
  adminMode?: boolean;
  onNavItemFieldChange?: (index: number, field: 'label' | 'href', value: string) => void;
};

export function PortfolioHeader({ items, adminMode = false, onNavItemFieldChange }: PortfolioHeaderProps) {
  return (
    <header className="border-b border-slate-200/75 bg-white/66 px-4 py-2.5 backdrop-blur-md dark:border-white/10 dark:bg-slate-900/28 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3 lg:flex-nowrap">
        <SiteBrand />
        {adminMode ? (
          <nav className="hidden items-start gap-4 lg:flex">
            {items.map((item, index) => (
              <div
                key={`${item.label}-${index}`}
                className="rounded-md border border-cyan-400/35 bg-cyan-500/6 px-2.5 py-1.5 text-xs"
              >
                <div className="font-medium text-slate-800 dark:text-slate-100">
                  <InlineEditableText
                    value={item.label}
                    as="span"
                    className="inline"
                    enabled={adminMode && !!onNavItemFieldChange}
                    onCommit={(value) => onNavItemFieldChange?.(index, 'label', value)}
                  />
                </div>
                <div className="mt-1 font-mono text-[11px] text-slate-500 dark:text-slate-300">
                  <InlineEditableText
                    value={item.href}
                    as="span"
                    className="inline"
                    enabled={adminMode && !!onNavItemFieldChange}
                    onCommit={(value) => onNavItemFieldChange?.(index, 'href', value)}
                  />
                </div>
              </div>
            ))}
          </nav>
        ) : (
          <nav className="hidden items-center gap-6 lg:flex">
            {items.map((item, index) => (
              <NavLink key={item.label} href={item.href} label={item.label} active={index === 0} />
            ))}
          </nav>
        )}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <ContactCtaButton />
        </div>
      </div>
    </header>
  );
}

