import { Button, Card, CardContent, CardHeader, CardTitle } from '@portfoliov2/shared-shadcn';
import type { ProjectCardItem } from '@portfoliov2/shared-type';
import { Code2, ExternalLink } from 'lucide-react';

type ProjectCardProps = ProjectCardItem;

export function ProjectCard({ title, subtitle, previewClassName }: ProjectCardProps) {
  return (
    <Card className="w-full max-w-[360px] overflow-hidden rounded-2xl border-border/60 bg-card/80">
      <div className={`h-36 border-b border-border/60 ${previewClassName}`} />
      <CardHeader className="pb-3">
        <CardTitle className="text-3xl font-bold text-foreground sm:text-4xl">{title}</CardTitle>
        <p className="text-sm text-muted-foreground sm:text-base">{subtitle}</p>
      </CardHeader>
      <CardContent className="flex items-center gap-2 pb-4">
        <Button size="sm" className="h-9 flex-1 rounded-lg">
          <ExternalLink className="h-3.5 w-3.5" />
          Demo
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="h-9 flex-1 rounded-lg border-border bg-card text-foreground hover:bg-muted"
        >
          <Code2 className="h-3.5 w-3.5" />
          Code
        </Button>
      </CardContent>
    </Card>
  );
}
