import type { NavItem } from '@shared/type';

import { ContactCtaButton } from '../molecules/ContactCtaButton';
import { SiteBrand } from '../molecules/SiteBrand';
import { ThemeToggle } from '../molecules/ThemeToggle';
import { NavLink } from '../atoms/NavLink';

type PortfolioHeaderProps = {
  items: NavItem[];
};

export function PortfolioHeader({ items }: PortfolioHeaderProps) {
  return (
    <header className="border-b border-slate-200/75 bg-white/66 px-4 py-2.5 backdrop-blur-md dark:border-white/10 dark:bg-slate-900/28 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3 lg:flex-nowrap">
        <SiteBrand />
        <nav className="hidden items-center gap-6 lg:flex">
          {items.map((item, index) => (
            <NavLink key={item.label} href={item.href} label={item.label} active={index === 0} />
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <ContactCtaButton />
        </div>
      </div>
    </header>
  );
}

