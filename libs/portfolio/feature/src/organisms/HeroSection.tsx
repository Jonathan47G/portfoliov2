import { Button } from '@shared/shadcn';

import { InlineEditableText } from '../atoms/InlineEditableText';
import { ContactCtaButton } from '../molecules/ContactCtaButton';
import { QuickSummaryCard } from '../molecules/QuickSummaryCard';

type HeroSectionProps = {
  titlePrefix: string;
  titleSuffix: string;
  subtitle: string;
  summaryTitle: string;
  summaryItems: string[];
  adminMode?: boolean;
  onFieldChange?: (
    field: 'titlePrefix' | 'titleSuffix' | 'subtitle' | 'summaryTitle',
    value: string
  ) => void;
  onSummaryItemChange?: (index: number, value: string) => void;
};

export function HeroSection({
  titlePrefix,
  titleSuffix,
  subtitle,
  summaryTitle,
  summaryItems,
  adminMode = false,
  onFieldChange,
  onSummaryItemChange,
}: HeroSectionProps) {
  return (
    <section className={`relative grid gap-6 border-b border-slate-200/75 bg-[radial-gradient(60rem_24rem_at_24%_0%,rgba(59,130,246,0.16),transparent_65%),radial-gradient(42rem_18rem_at_82%_10%,rgba(6,182,212,0.12),transparent_62%),linear-gradient(180deg,rgba(255,255,255,0.72),rgba(247,250,255,0.42))] px-4 py-8 dark:border-white/10 dark:[background-image:radial-gradient(52rem_22rem_at_24%_0%,rgba(59,130,246,0.2),transparent_68%),radial-gradient(40rem_16rem_at_82%_10%,rgba(168,85,247,0.16),transparent_64%),linear-gradient(180deg,rgba(7,12,40,0.22),rgba(7,12,40,0))] sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:px-8 xl:px-10 ${adminMode ? 'outline outline-1 outline-dashed outline-cyan-400/60' : ''}`}>
      {adminMode ? (
        <span className="absolute top-2 left-2 inline-flex items-center rounded-md border border-cyan-400/55 bg-cyan-500/15 px-2 py-1 text-xs font-semibold text-cyan-100 dark:text-cyan-200">
          Modifier section
        </span>
      ) : null}
      <div className="space-y-5 sm:space-y-7">
        <div className="space-y-4">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl md:text-5xl xl:text-6xl">
            <InlineEditableText
              value={titlePrefix}
              as="span"
              className="inline"
              enabled={adminMode && !!onFieldChange}
              onCommit={(value) => onFieldChange?.('titlePrefix', value)}
            />{' '}
            <InlineEditableText
              value={titleSuffix}
              as="span"
              className="font-medium text-slate-600 dark:text-slate-300"
              enabled={adminMode && !!onFieldChange}
              onCommit={(value) => onFieldChange?.('titleSuffix', value)}
            />
          </h1>
          <p className="text-base text-slate-700 dark:text-slate-300 sm:text-lg md:text-2xl">
            <InlineEditableText
              value={subtitle}
              as="span"
              className="inline"
              enabled={adminMode && !!onFieldChange}
              onCommit={(value) => onFieldChange?.('subtitle', value)}
            />
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 sm:gap-3">
          <a href="#projects" className="inline-flex">
            <Button className="h-10 rounded-xl bg-blue-600 px-4 text-sm text-white shadow-[0_10px_24px_rgba(59,130,246,0.3)] hover:bg-blue-500 sm:h-12 sm:px-7 sm:text-base">
              Voir mes projets
            </Button>
          </a>
          <ContactCtaButton size="lg" variant="outline" />
        </div>
      </div>

      <QuickSummaryCard
        title={summaryTitle}
        items={summaryItems}
        adminMode={adminMode}
        onTitleChange={(value) => onFieldChange?.('summaryTitle', value)}
        onItemChange={onSummaryItemChange}
      />
    </section>
  );
}

