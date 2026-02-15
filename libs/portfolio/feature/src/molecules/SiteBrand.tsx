import { ChevronDown } from 'lucide-react';

import { LogoMark } from '../atoms/LogoMark';

export function SiteBrand() {
  return (
    <div className="flex items-center gap-2.5">
      <LogoMark />
      <p className="text-base font-semibold text-slate-900 dark:text-slate-100">Front</p>
      <ChevronDown className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
    </div>
  );
}
