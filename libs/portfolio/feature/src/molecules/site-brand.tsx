import { ChevronDown } from 'lucide-react';

import { LogoMark } from '../atoms/logo-mark';

export function SiteBrand() {
  return (
    <div className="flex items-center gap-2.5">
      <LogoMark />
      <p className="text-xl font-semibold text-foreground">Front</p>
      <ChevronDown className="h-4 w-4 text-muted-foreground" />
    </div>
  );
}
