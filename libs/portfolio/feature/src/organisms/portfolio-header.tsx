import { NavLink, ThemeToggle } from '@portfoliov2/shared-feature';
import type { NavItem } from '@portfoliov2/shared-type';

import { SiteBrand } from '../molecules/site-brand';

type PortfolioHeaderProps = {
  items: NavItem[];
};

export function PortfolioHeader({ items }: PortfolioHeaderProps) {
  return (
    <header className="rounded-t-2xl border-b border-border/60 bg-card/90 px-5 py-3 backdrop-blur-md">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SiteBrand />
        <nav className="hidden items-center gap-8 md:flex">
          {items.map((item, index) => (
            <NavLink key={item.href} href={item.href} label={item.label} active={index === 0} />
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
