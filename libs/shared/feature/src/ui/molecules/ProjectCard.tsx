import { Button, Card, CardContent, CardHeader, CardTitle } from '@shared/shadcn';
import type { ProjectCardItem } from '@shared/type';
import { Code2, ExternalLink } from 'lucide-react';

type ProjectCardProps = ProjectCardItem;

export function ProjectCard({ title, subtitle, previewClassName }: ProjectCardProps) {
  return (
    <Card className="w-full max-w-90 overflow-hidden rounded-xl border border-white/12 bg-black/25 shadow-[0_12px_30px_rgba(0,0,0,0.35)]">
      <div className={`h-32 border-b border-white/10 ${previewClassName}`} />
      <CardHeader className="pb-3">
        <CardTitle className="text-4xl font-bold text-slate-100">{title}</CardTitle>
        <p className="text-sm text-slate-300 sm:text-base">{subtitle}</p>
      </CardHeader>
      <CardContent className="flex items-center gap-2 pb-4">
        <Button size="sm" className="h-8 flex-1 rounded-md border border-blue-300/25 bg-blue-500/20 text-slate-100 hover:bg-blue-500/35">
          <ExternalLink className="h-3.5 w-3.5" />
          Demo
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="h-8 flex-1 rounded-md border-white/15 bg-white/5 text-slate-100 hover:bg-white/10"
        >
          <Code2 className="h-3.5 w-3.5" />
          Code
        </Button>
      </CardContent>
    </Card>
  );
}

