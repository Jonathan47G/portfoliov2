import { useEffect, useMemo, useRef, useState } from 'react';
import type { ProjectCardItem } from '@shared/type';
import { Badge, Button, Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from '@shared/shadcn';
import { BriefcaseBusiness, Code2, ExternalLink, FileText, Layers3, Lightbulb, Target, UserRound } from 'lucide-react';
import { InlineEditableText } from '../atoms/InlineEditableText';
import { ProjectCard } from '../molecules/ProjectCard';

type ProjectsSectionProps = {
  items: ProjectCardItem[];
  title?: string;
  adminMode?: boolean;
  onTitleChange?: (value: string) => void;
  onProjectFieldChange?: (
    index: number,
    field:
      | 'title'
      | 'subtitle'
      | 'tagline'
      | 'summary'
      | 'stack'
      | 'objective'
      | 'context'
      | 'role'
      | 'interesting'
      | 'demoUrl'
      | 'codeUrl'
      | 'imageUrl',
    value: string
  ) => void;
};

export function ProjectsSection({
  items,
  title = 'Projets principaux',
  adminMode = false,
  onTitleChange,
  onProjectFieldChange,
}: ProjectsSectionProps) {
  const SHEET_INITIAL_WIDTH_PERCENT = 20;
  const SHEET_MAX_WIDTH_PERCENT = 40;
  const SHEET_MIN_WIDTH_PX = 320;
  const [selectedProjectIndex, setSelectedProjectIndex] = useState<number | null>(null);
  const [sheetWidth, setSheetWidth] = useState<number | null>(null);
  const [isResizing, setIsResizing] = useState(false);
  const resizeActiveRef = useRef(false);

  useEffect(() => {
    if (selectedProjectIndex !== null && selectedProjectIndex >= items.length) {
      setSelectedProjectIndex(items.length > 0 ? items.length - 1 : null);
    }
  }, [items.length, selectedProjectIndex]);

  const selectedProject = useMemo(() => {
    if (selectedProjectIndex === null) {
      return null;
    }

    return items[selectedProjectIndex] ?? null;
  }, [items, selectedProjectIndex]);

  const resolvedTagline = selectedProject?.tagline?.trim() || selectedProject?.subtitle || '';
  const resolvedSummary = selectedProject?.summary?.trim() || selectedProject?.subtitle || '';
  const resolvedStack = selectedProject?.stack?.trim() || 'Stack a renseigner';
  const resolvedObjective = selectedProject?.objective?.trim() || 'Objectif a renseigner';
  const resolvedContext = selectedProject?.context?.trim() || 'Contexte a renseigner';
  const resolvedRole = selectedProject?.role?.trim() || 'Role a renseigner';
  const stackTags = useMemo(() => {
    return resolvedStack
      .split(/[;,|]/g)
      .map((item) => item.trim())
      .filter(Boolean);
  }, [resolvedStack]);
  const interestingPoints = useMemo(() => {
    if (!selectedProject?.interesting?.trim()) {
      return [];
    }

    return selectedProject.interesting
      .split(/\n|;/g)
      .map((item) => item.trim())
      .filter(Boolean);
  }, [selectedProject?.interesting]);

  useEffect(() => {
    if (typeof window === 'undefined' || adminMode || selectedProjectIndex === null) {
      return;
    }

    const maxWidth = (window.innerWidth * SHEET_MAX_WIDTH_PERCENT) / 100;
    const minWidth = Math.min(SHEET_MIN_WIDTH_PX, maxWidth);
    setSheetWidth((current) => {
      if (current === null) {
        const initialWidth = (window.innerWidth * SHEET_INITIAL_WIDTH_PERCENT) / 100;
        return Math.max(minWidth, Math.min(initialWidth, maxWidth));
      }

      return Math.max(minWidth, Math.min(current, maxWidth));
    });
  }, [adminMode, selectedProjectIndex]);

  useEffect(() => {
    if (typeof window === 'undefined' || adminMode || !isResizing) {
      return;
    }

    const getClampedWidth = (nextWidth: number) => {
      const maxWidth = (window.innerWidth * SHEET_MAX_WIDTH_PERCENT) / 100;
      const minWidth = Math.min(SHEET_MIN_WIDTH_PX, maxWidth);
      return Math.max(minWidth, Math.min(nextWidth, maxWidth));
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (!resizeActiveRef.current) {
        return;
      }

      const nextWidth = window.innerWidth - event.clientX;
      setSheetWidth(getClampedWidth(nextWidth));
    };

    const handleMouseUp = () => {
      resizeActiveRef.current = false;
      setIsResizing(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [adminMode, isResizing]);

  return (
    <section
      id="projects"
      className={`relative w-full bg-white/45 py-6 dark:bg-transparent sm:py-8 ${adminMode ? 'outline outline-1 outline-dashed outline-cyan-400/60' : ''}`}
    >
      {adminMode ? (
        <span className="absolute top-2 left-2 inline-flex items-center rounded-md border border-cyan-400/55 bg-cyan-500/15 px-2 py-1 text-xs font-semibold text-cyan-100 dark:text-cyan-200">
          Modifier section
        </span>
      ) : null}
      <div className="px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="flex items-center gap-3 sm:gap-6">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 sm:text-3xl lg:text-4xl">
            <InlineEditableText
              value={title}
              as="span"
              className="inline"
              enabled={adminMode && !!onTitleChange}
              onCommit={onTitleChange}
            />
          </h2>
          <div className="h-px flex-1 bg-gradient-to-r from-slate-300/80 via-slate-200/55 to-transparent dark:from-white/25 dark:via-white/10" />
        </div>
      </div>
      <div className="mt-4 w-full px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="mx-auto grid w-full max-w-[1160px] justify-center gap-4 [grid-template-columns:repeat(auto-fit,minmax(240px,320px))]">
          {items.map((project, index) => (
            <ProjectCard
              key={`${project.title}-${index}`}
              {...project}
              adminMode={adminMode && !!onProjectFieldChange}
              selected={selectedProjectIndex === index}
              onSelect={() => setSelectedProjectIndex(index)}
              onTitleChange={(value) => onProjectFieldChange?.(index, 'title', value)}
              onSubtitleChange={(value) => onProjectFieldChange?.(index, 'subtitle', value)}
              onDemoUrlChange={(value) => onProjectFieldChange?.(index, 'demoUrl', value)}
              onCodeUrlChange={(value) => onProjectFieldChange?.(index, 'codeUrl', value)}
              onImageUrlChange={(value) => onProjectFieldChange?.(index, 'imageUrl', value)}
            />
          ))}
        </div>
      </div>

      <Sheet
        open={selectedProjectIndex !== null && !!selectedProject}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedProjectIndex(null);
          }
        }}
      >
        <SheetContent
          side="right"
          className={`h-full w-full overflow-hidden border-cyan-400/35 bg-white/95 p-0 backdrop-blur-sm dark:border-cyan-300/35 dark:bg-slate-950/90 ${
            adminMode ? 'sm:max-w-md' : 'sm:max-w-none'
          }`}
          style={!adminMode && sheetWidth !== null ? { width: `${sheetWidth}px`, maxWidth: '40vw' } : undefined}
        >
          {!adminMode ? (
            <button
              type="button"
              aria-label="Redimensionner le panneau"
              onMouseDown={() => {
                resizeActiveRef.current = true;
                setIsResizing(true);
              }}
              className="absolute top-0 -left-1 z-50 h-full w-2 cursor-col-resize bg-transparent after:absolute after:top-0 after:left-0 after:h-full after:w-px after:bg-cyan-300/45 hover:after:bg-cyan-300/85"
            />
          ) : null}
          <SheetHeader className="border-b border-slate-200/70 pb-3 dark:border-white/10">
            <SheetTitle className="text-base text-slate-900 dark:text-slate-100">
              {selectedProject?.title || (adminMode ? 'Edition projet' : 'Resume projet')}
            </SheetTitle>
            <SheetDescription className="text-xs text-slate-600 dark:text-slate-300">
              {adminMode
                ? 'Modifie contenu, liens et image de la card selectionnee.'
                : 'Details rapides du projet selectionne.'}
            </SheetDescription>
          </SheetHeader>

          {selectedProject && adminMode && onProjectFieldChange && selectedProjectIndex !== null ? (
            <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                Titre
                <input
                  className="mt-1 w-full rounded-md border border-slate-300/85 bg-white px-2 py-1.5 text-sm text-slate-900 outline-none ring-cyan-400/60 focus:ring-2 dark:border-white/20 dark:bg-slate-900 dark:text-slate-100"
                  value={selectedProject.title}
                  onChange={(event) => onProjectFieldChange(selectedProjectIndex, 'title', event.target.value)}
                />
              </label>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                Sous-titre
                <textarea
                  className="mt-1 min-h-20 w-full rounded-md border border-slate-300/85 bg-white px-2 py-1.5 text-sm text-slate-900 outline-none ring-cyan-400/60 focus:ring-2 dark:border-white/20 dark:bg-slate-900 dark:text-slate-100"
                  value={selectedProject.subtitle}
                  onChange={(event) => onProjectFieldChange(selectedProjectIndex, 'subtitle', event.target.value)}
                />
              </label>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                Tagline
                <input
                  className="mt-1 w-full rounded-md border border-slate-300/85 bg-white px-2 py-1.5 text-sm text-slate-900 outline-none ring-cyan-400/60 focus:ring-2 dark:border-white/20 dark:bg-slate-900 dark:text-slate-100"
                  value={selectedProject.tagline ?? ''}
                  onChange={(event) => onProjectFieldChange(selectedProjectIndex, 'tagline', event.target.value)}
                />
              </label>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                Resume
                <textarea
                  className="mt-1 min-h-20 w-full rounded-md border border-slate-300/85 bg-white px-2 py-1.5 text-sm text-slate-900 outline-none ring-cyan-400/60 focus:ring-2 dark:border-white/20 dark:bg-slate-900 dark:text-slate-100"
                  value={selectedProject.summary ?? ''}
                  onChange={(event) => onProjectFieldChange(selectedProjectIndex, 'summary', event.target.value)}
                />
              </label>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                Stack
                <input
                  className="mt-1 w-full rounded-md border border-slate-300/85 bg-white px-2 py-1.5 text-sm text-slate-900 outline-none ring-cyan-400/60 focus:ring-2 dark:border-white/20 dark:bg-slate-900 dark:text-slate-100"
                  value={selectedProject.stack ?? ''}
                  onChange={(event) => onProjectFieldChange(selectedProjectIndex, 'stack', event.target.value)}
                />
              </label>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                Objectif
                <textarea
                  className="mt-1 min-h-18 w-full rounded-md border border-slate-300/85 bg-white px-2 py-1.5 text-sm text-slate-900 outline-none ring-cyan-400/60 focus:ring-2 dark:border-white/20 dark:bg-slate-900 dark:text-slate-100"
                  value={selectedProject.objective ?? ''}
                  onChange={(event) => onProjectFieldChange(selectedProjectIndex, 'objective', event.target.value)}
                />
              </label>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                Contexte
                <textarea
                  className="mt-1 min-h-18 w-full rounded-md border border-slate-300/85 bg-white px-2 py-1.5 text-sm text-slate-900 outline-none ring-cyan-400/60 focus:ring-2 dark:border-white/20 dark:bg-slate-900 dark:text-slate-100"
                  value={selectedProject.context ?? ''}
                  onChange={(event) => onProjectFieldChange(selectedProjectIndex, 'context', event.target.value)}
                />
              </label>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                Mon role
                <textarea
                  className="mt-1 min-h-18 w-full rounded-md border border-slate-300/85 bg-white px-2 py-1.5 text-sm text-slate-900 outline-none ring-cyan-400/60 focus:ring-2 dark:border-white/20 dark:bg-slate-900 dark:text-slate-100"
                  value={selectedProject.role ?? ''}
                  onChange={(event) => onProjectFieldChange(selectedProjectIndex, 'role', event.target.value)}
                />
              </label>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                Pourquoi ce projet est interessant
                <textarea
                  className="mt-1 min-h-20 w-full rounded-md border border-slate-300/85 bg-white px-2 py-1.5 text-sm text-slate-900 outline-none ring-cyan-400/60 focus:ring-2 dark:border-white/20 dark:bg-slate-900 dark:text-slate-100"
                  value={selectedProject.interesting ?? ''}
                  onChange={(event) => onProjectFieldChange(selectedProjectIndex, 'interesting', event.target.value)}
                />
              </label>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                Lien Demo
                <input
                  className="mt-1 w-full rounded-md border border-slate-300/85 bg-white px-2 py-1.5 font-mono text-xs text-slate-900 outline-none ring-cyan-400/60 focus:ring-2 dark:border-white/20 dark:bg-slate-900 dark:text-slate-100"
                  value={selectedProject.demoUrl ?? ''}
                  onChange={(event) => onProjectFieldChange(selectedProjectIndex, 'demoUrl', event.target.value)}
                />
              </label>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                Lien Code
                <input
                  className="mt-1 w-full rounded-md border border-slate-300/85 bg-white px-2 py-1.5 font-mono text-xs text-slate-900 outline-none ring-cyan-400/60 focus:ring-2 dark:border-white/20 dark:bg-slate-900 dark:text-slate-100"
                  value={selectedProject.codeUrl ?? ''}
                  onChange={(event) => onProjectFieldChange(selectedProjectIndex, 'codeUrl', event.target.value)}
                />
              </label>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                URL image
                <input
                  className="mt-1 w-full rounded-md border border-slate-300/85 bg-white px-2 py-1.5 font-mono text-xs text-slate-900 outline-none ring-cyan-400/60 focus:ring-2 dark:border-white/20 dark:bg-slate-900 dark:text-slate-100"
                  value={selectedProject.imageUrl ?? ''}
                  onChange={(event) => onProjectFieldChange(selectedProjectIndex, 'imageUrl', event.target.value)}
                />
              </label>
            </div>
          ) : selectedProject ? (
            <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden">
              <div className="min-h-full">
                <div className="relative border-b border-slate-200/70 dark:border-white/10">
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(36rem_20rem_at_20%_0%,rgba(59,130,246,0.2),transparent_60%),radial-gradient(28rem_16rem_at_80%_90%,rgba(6,182,212,0.16),transparent_58%)]" />
                  <div className="relative flex h-full min-h-[20rem] items-center p-4">
                    <div className="relative w-full overflow-hidden rounded-2xl border border-white/40 bg-slate-900/80 shadow-[0_20px_44px_rgba(15,23,42,0.3)]">
                      <div className="aspect-[16/10] w-full">
                        {selectedProject.imageUrl ? (
                          <img src={selectedProject.imageUrl} alt={selectedProject.title} className="h-full w-full object-cover" />
                        ) : (
                          <div className={`h-full w-full ${selectedProject.previewClassName}`} />
                        )}
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/45 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 space-y-2 p-4 text-white">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-200">Fiche produit</p>
                        <h3 className="text-xl font-semibold">{selectedProject.title}</h3>
                        <p className="text-sm text-slate-200">{resolvedTagline}</p>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {stackTags.slice(0, 6).map((tag) => (
                            <Badge key={`cover-${tag}`} variant="outline" className="border-cyan-200/70 bg-cyan-400/15 text-cyan-100">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="min-w-0 space-y-3 p-4">
                  <section className="rounded-lg border border-slate-200/80 bg-white/72 p-3 dark:border-white/15 dark:bg-slate-900/40">
                    <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-cyan-700 dark:text-cyan-300">
                      <BriefcaseBusiness className="h-3.5 w-3.5" />
                      Contexte
                    </h4>
                    <p className="mt-1 break-words text-sm text-slate-700 dark:text-slate-300">{resolvedContext}</p>
                  </section>
                  <section className="rounded-lg border border-slate-200/80 bg-white/72 p-3 dark:border-white/15 dark:bg-slate-900/40">
                    <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-cyan-700 dark:text-cyan-300">
                      <UserRound className="h-3.5 w-3.5" />
                      Mon role
                    </h4>
                    <p className="mt-1 break-words text-sm text-slate-700 dark:text-slate-300">{resolvedRole}</p>
                  </section>
                  <section className="rounded-lg border border-slate-200/80 bg-white/72 p-3 dark:border-white/15 dark:bg-slate-900/40">
                    <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-cyan-700 dark:text-cyan-300">
                      <FileText className="h-3.5 w-3.5" />
                      Resume
                    </h4>
                    <p className="mt-1 break-words text-sm text-slate-700 dark:text-slate-300">{resolvedSummary}</p>
                  </section>
                  <section className="rounded-lg border border-slate-200/80 bg-white/72 p-3 dark:border-white/15 dark:bg-slate-900/40">
                    <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-cyan-700 dark:text-cyan-300">
                      <Layers3 className="h-3.5 w-3.5" />
                      Stack
                    </h4>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {stackTags.map((tag) => (
                        <Badge key={tag} variant="outline" className="max-w-full break-all">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </section>
                  <section className="rounded-lg border border-slate-200/80 bg-white/72 p-3 dark:border-white/15 dark:bg-slate-900/40">
                    <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-cyan-700 dark:text-cyan-300">
                      <Target className="h-3.5 w-3.5" />
                      Objectif
                    </h4>
                    <p className="mt-1 break-words text-sm text-slate-700 dark:text-slate-300">{resolvedObjective}</p>
                  </section>
                  {interestingPoints.length > 0 ? (
                    <section className="rounded-lg border border-slate-200/80 bg-white/72 p-3 dark:border-white/15 dark:bg-slate-900/40">
                      <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-cyan-700 dark:text-cyan-300">
                        <Lightbulb className="h-3.5 w-3.5" />
                        Pourquoi ce projet est interessant
                      </h4>
                      <ul className="mt-2 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                        {interestingPoints.map((point, index) => (
                          <li key={`interesting-${index}`} className="flex gap-2">
                            <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-cyan-500/80 dark:bg-cyan-300/85" />
                            <span className="break-words">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  ) : null}
                </div>
              </div>
            </div>
          ) : null}

          {selectedProject ? (
            <SheetFooter className="border-t border-slate-200/70 pt-3 dark:border-white/10">
              <div className="w-full space-y-2">
                <div className="flex flex-wrap gap-2">
                  {selectedProject.demoUrl && selectedProject.demoUrl !== '#' ? (
                    <Button asChild size="sm">
                      <a href={selectedProject.demoUrl} target="_blank" rel="noreferrer">
                        <ExternalLink className="h-3.5 w-3.5" />
                        Voir la demo
                      </a>
                    </Button>
                  ) : null}
                  {selectedProject.codeUrl && selectedProject.codeUrl !== '#' ? (
                    <Button asChild size="sm" variant="outline">
                      <a href={selectedProject.codeUrl} target="_blank" rel="noreferrer">
                        <Code2 className="h-3.5 w-3.5" />
                        Voir le code
                      </a>
                    </Button>
                  ) : null}
                  {!selectedProject.demoUrl || selectedProject.demoUrl === '#' ? (
                    !selectedProject.codeUrl || selectedProject.codeUrl === '#' ? (
                      <p className="text-xs text-slate-500 dark:text-slate-400">Liens externes a venir.</p>
                    ) : null
                  ) : null}
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Fiche orientee recrutement: contexte, stack et objectif du projet.
                </p>
              </div>
            </SheetFooter>
          ) : null}
        </SheetContent>
      </Sheet>
    </section>
  );
}

