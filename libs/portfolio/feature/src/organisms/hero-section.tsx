import { Button } from '@portfoliov2/shared-shadcn';

import { QuickSummaryCard } from '../molecules/quick-summary-card';

type HeroSectionProps = {
  titlePrefix: string;
  titleSuffix: string;
  subtitle: string;
  summaryTitle: string;
  summaryItems: string[];
};

export function HeroSection({
  titlePrefix,
  titleSuffix,
  subtitle,
  summaryTitle,
  summaryItems,
}: HeroSectionProps) {
  return (
    <section className="grid gap-5 border-b border-border/60 px-4 py-7 sm:px-6 sm:py-9 lg:grid-cols-[minmax(0,1fr)_300px] lg:px-8 xl:px-10">
      <div className="space-y-5 sm:space-y-7">
        <div className="space-y-4">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl xl:text-6xl">
            {titlePrefix} <span className="font-medium text-muted-foreground">{titleSuffix}</span>
          </h1>
          <p className="text-base text-muted-foreground sm:text-lg md:text-2xl">{subtitle}</p>
        </div>
        <div className="flex flex-wrap gap-2.5 sm:gap-3">
          <Button className="h-10 rounded-xl bg-primary px-4 text-sm text-primary-foreground hover:opacity-90 sm:h-12 sm:px-7 sm:text-base">
            Voir mes projets
          </Button>
          <Button
            variant="outline"
            className="h-10 rounded-xl border-border bg-card px-4 text-sm text-foreground hover:bg-muted sm:h-12 sm:px-7 sm:text-base"
          >
            Me contacter
          </Button>
        </div>
      </div>

      <QuickSummaryCard title={summaryTitle} items={summaryItems} />
    </section>
  );
}
