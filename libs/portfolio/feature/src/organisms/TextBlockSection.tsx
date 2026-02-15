type TextBlockSectionProps = {
  id: string;
  title: string;
  content: string;
};

export function TextBlockSection({ id, title, content }: TextBlockSectionProps) {
  return (
    <section id={id} className="w-full px-4 py-8 sm:px-6 lg:px-8 xl:px-10">
      <div className="rounded-2xl border border-slate-200/75 bg-white/72 p-5 shadow-[0_8px_20px_rgba(15,23,42,0.05)] backdrop-blur-sm dark:border-white/12 dark:bg-slate-900/28 dark:shadow-[0_10px_24px_rgba(2,6,23,0.32)]">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 sm:text-3xl">{title}</h2>
        <p className="mt-3 max-w-4xl text-base leading-relaxed text-slate-700 dark:text-slate-300">{content}</p>
      </div>
    </section>
  );
}
