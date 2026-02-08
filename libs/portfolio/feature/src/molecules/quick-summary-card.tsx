import { Card, CardContent, CardHeader, CardTitle } from '@portfoliov2/shared-shadcn';
import { Sparkles } from 'lucide-react';

type QuickSummaryCardProps = {
  title: string;
  items: string[];
};

export function QuickSummaryCard({ title, items }: QuickSummaryCardProps) {
  return (
    <Card className="border-border/60 bg-card/80">
      <CardHeader className="border-b border-border/60 pb-3">
        <CardTitle className="flex items-center gap-2 text-xl text-foreground">
          <Sparkles className="h-4 w-4 text-primary" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 pt-4 text-sm text-muted-foreground">
        {items.map((item) => (
          <p key={item} className="leading-relaxed">
            {item}
          </p>
        ))}
      </CardContent>
    </Card>
  );
}
