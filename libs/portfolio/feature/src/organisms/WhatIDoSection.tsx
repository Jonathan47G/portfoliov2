import type { DailyWorkItem } from '../content/portfolioContent';

type WhatIDoSectionProps = {
  items: DailyWorkItem[];
};

export function WhatIDoSection({ items }: WhatIDoSectionProps) {
  return (
    <section id="competences" className="w-full bg-white/44 px-4 py-8 dark:bg-transparent sm:px-6 lg:px-8 xl:px-10">
      <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 sm:text-3xl">Ce que je fais au quotidien</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-slate-200/75 bg-white/80 p-4 shadow-[0_8px_20px_rgba(15,23,42,0.06)] backdrop-blur-sm dark:border-white/12 dark:bg-slate-900/35 dark:shadow-[0_10px_24px_rgba(2,6,23,0.35)]"
          >
            <div className="mb-2 flex items-center gap-2">
              <item.icon className="h-4 w-4 text-cyan-500 dark:text-cyan-300" />
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{item.title}</h3>
            </div>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
