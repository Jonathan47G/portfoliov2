import { Button } from '@shared/shadcn';

export function FinalCtaSection() {
  return (
    <section id="final-cta" className="w-full px-4 pb-8 pt-2 sm:px-6 lg:px-8 xl:px-10">
      <div className="rounded-2xl border border-slate-200/75 bg-white/75 p-5 shadow-[0_8px_20px_rgba(15,23,42,0.05)] backdrop-blur-sm dark:border-white/12 dark:bg-slate-900/28 dark:shadow-[0_10px_24px_rgba(2,6,23,0.32)]">
        <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          Interesse par mon profil ou par un de mes projets ?
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a href="#projects" className="inline-flex">
            <Button className="h-10 rounded-xl bg-blue-600 px-5 text-sm text-white hover:bg-blue-500">
              Voir tous les projets
            </Button>
          </a>
          <Button
            variant="outline"
            className="h-10 rounded-xl border-slate-300/80 bg-white px-5 text-sm text-slate-700 hover:bg-slate-50 dark:border-white/20 dark:bg-white/8 dark:text-slate-100 dark:hover:bg-white/12"
          >
            Me contacter
          </Button>
        </div>
      </div>
    </section>
  );
}

