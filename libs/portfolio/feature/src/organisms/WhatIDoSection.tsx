import type { DailyWorkItem } from '../content/portfolioContent';
import { InlineEditableText } from '../atoms/InlineEditableText';

type WhatIDoSectionProps = {
  items: DailyWorkItem[];
  title?: string;
  adminMode?: boolean;
  onTitleChange?: (value: string) => void;
  onItemFieldChange?: (index: number, field: 'title' | 'description', value: string) => void;
};

export function WhatIDoSection({
  items,
  title = 'Ce que je fais au quotidien',
  adminMode = false,
  onTitleChange,
  onItemFieldChange,
}: WhatIDoSectionProps) {
  return (
    <section
      id="competences"
      className={`relative w-full bg-white/44 px-4 py-8 dark:bg-transparent sm:px-6 lg:px-8 xl:px-10 ${adminMode ? 'outline outline-1 outline-dashed outline-cyan-400/60' : ''}`}
    >
      {adminMode ? (
        <span className="absolute top-2 left-2 inline-flex items-center rounded-md border border-cyan-400/55 bg-cyan-500/15 px-2 py-1 text-xs font-semibold text-cyan-100 dark:text-cyan-200">
          Modifier section
        </span>
      ) : null}
      <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 sm:text-3xl">
        <InlineEditableText
          value={title}
          as="span"
          className="inline"
          enabled={adminMode && !!onTitleChange}
          onCommit={onTitleChange}
        />
      </h2>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {items.map((item, index) => (
          <article
            key={`${item.title}-${index}`}
            className="rounded-2xl border border-slate-200/75 bg-white/80 p-4 shadow-[0_8px_20px_rgba(15,23,42,0.06)] backdrop-blur-sm dark:border-white/12 dark:bg-slate-900/35 dark:shadow-[0_10px_24px_rgba(2,6,23,0.35)]"
          >
            <div className="mb-2 flex items-center gap-2">
              <item.icon className="h-4 w-4 text-cyan-500 dark:text-cyan-300" />
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                <InlineEditableText
                  value={item.title}
                  as="span"
                  className="inline"
                  enabled={adminMode && !!onItemFieldChange}
                  onCommit={(value) => onItemFieldChange?.(index, 'title', value)}
                />
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              <InlineEditableText
                value={item.description}
                as="span"
                className="inline"
                multiline
                enabled={adminMode && !!onItemFieldChange}
                onCommit={(value) => onItemFieldChange?.(index, 'description', value)}
              />
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
