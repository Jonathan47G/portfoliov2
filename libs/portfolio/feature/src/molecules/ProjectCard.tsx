import type { ProjectCardItem } from '@shared/type';
import { Code2, ExternalLink } from 'lucide-react';
import { InlineEditableText } from '../atoms/InlineEditableText';

type ProjectCardProps = ProjectCardItem & {
  adminMode?: boolean;
  selected?: boolean;
  onSelect?: () => void;
  onTitleChange?: (value: string) => void;
  onSubtitleChange?: (value: string) => void;
  onDemoUrlChange?: (value: string) => void;
  onCodeUrlChange?: (value: string) => void;
  onImageUrlChange?: (value: string) => void;
};

export function ProjectCard({
  title,
  subtitle,
  previewClassName,
  imageUrl,
  demoUrl = '#',
  codeUrl = '#',
  adminMode = false,
  selected = false,
  onSelect,
  onTitleChange,
  onSubtitleChange,
  onDemoUrlChange,
  onCodeUrlChange,
  onImageUrlChange,
}: ProjectCardProps) {
  const resolvedDemoUrl = demoUrl || '#';
  const resolvedCodeUrl = codeUrl || '#';
  const resolvedImageUrl = imageUrl?.trim() ?? '';

  return (
    <article
      className={`w-full max-w-[320px] overflow-hidden rounded-2xl border bg-white/92 shadow-[0_12px_26px_rgba(15,23,42,0.14)] dark:bg-slate-900/42 dark:shadow-[0_20px_36px_rgba(2,6,23,0.45)] ${onSelect ? 'cursor-pointer' : ''} ${selected ? 'border-cyan-400/75 ring-2 ring-cyan-300/55 dark:border-cyan-300/70' : 'border-slate-200/80 dark:border-white/12'}`}
      onClick={() => {
        onSelect?.();
      }}
    >
      <div className="h-24 border-b border-slate-200/75 dark:border-white/10">
        {resolvedImageUrl ? (
          <img src={resolvedImageUrl} alt={title} className="h-full w-full object-cover" />
        ) : (
          <div className={`h-full w-full ${previewClassName}`} />
        )}
      </div>
      <div className="space-y-3 p-4">
        <div>
          <h3 className="text-2xl leading-tight font-semibold text-slate-900 dark:text-slate-100">
            <InlineEditableText
              value={title}
              as="span"
              className="inline"
              enabled={adminMode}
              onCommit={onTitleChange}
            />
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            <InlineEditableText
              value={subtitle}
              as="span"
              className="inline"
              enabled={adminMode}
              onCommit={onSubtitleChange}
            />
          </p>
          {adminMode ? (
            <div className="mt-2.5 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
              <p>
                Demo:{' '}
                <InlineEditableText
                  value={resolvedDemoUrl}
                  as="span"
                  className="inline font-mono"
                  editorClassName="w-full rounded border border-cyan-400 bg-white px-2 py-1 font-mono text-xs outline-none dark:bg-slate-900"
                  enabled={adminMode}
                  onCommit={onDemoUrlChange}
                />
              </p>
              <p>
                Code:{' '}
                <InlineEditableText
                  value={resolvedCodeUrl}
                  as="span"
                  className="inline font-mono"
                  editorClassName="w-full rounded border border-cyan-400 bg-white px-2 py-1 font-mono text-xs outline-none dark:bg-slate-900"
                  enabled={adminMode}
                  onCommit={onCodeUrlChange}
                />
              </p>
              <p>
                Image URL:{' '}
                <InlineEditableText
                  value={resolvedImageUrl}
                  as="span"
                  className="inline font-mono"
                  editorClassName="w-full rounded border border-cyan-400 bg-white px-2 py-1 font-mono text-xs outline-none dark:bg-slate-900"
                  enabled={adminMode}
                  allowEmpty
                  emptyPlaceholder="ajouter-url-image"
                  onCommit={onImageUrlChange}
                />
              </p>
            </div>
          ) : null}
        </div>
        <div className="grid grid-cols-2 gap-2">
          <a
            href={resolvedDemoUrl}
            onClick={(event) => {
              event.stopPropagation();
              if (adminMode) {
                event.preventDefault();
              }
            }}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md border border-blue-300/45 bg-blue-50 px-3 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 dark:border-cyan-300/35 dark:bg-cyan-400/18 dark:text-cyan-100 dark:hover:bg-cyan-400/28"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Demo
          </a>
          <a
            href={resolvedCodeUrl}
            onClick={(event) => {
              event.stopPropagation();
              if (adminMode) {
                event.preventDefault();
              }
            }}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-slate-100 px-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-200 dark:border-white/20 dark:bg-white/8 dark:text-slate-100 dark:hover:bg-white/14"
          >
            <Code2 className="h-3.5 w-3.5" />
            Code
          </a>
        </div>
      </div>
    </article>
  );
}

