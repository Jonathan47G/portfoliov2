import { Card, CardContent, CardHeader, CardTitle } from '@shared/shadcn';
import { Sparkles } from 'lucide-react';
import { InlineEditableText } from '../atoms/InlineEditableText';

type QuickSummaryCardProps = {
  title: string;
  items: string[];
  adminMode?: boolean;
  onTitleChange?: (value: string) => void;
  onItemChange?: (index: number, value: string) => void;
};

export function QuickSummaryCard({
  title,
  items,
  adminMode = false,
  onTitleChange,
  onItemChange,
}: QuickSummaryCardProps) {
  return (
    <Card className="border-slate-200/75 bg-white/72 shadow-[0_14px_24px_rgba(15,23,42,0.09)] backdrop-blur-sm dark:border-white/14 dark:bg-slate-900/38 dark:shadow-[0_14px_36px_rgba(2,6,23,0.42)]">
      <CardHeader className="border-b border-slate-200/70 pb-3 dark:border-white/10">
        <CardTitle className="flex items-center gap-2 text-lg text-slate-900 dark:text-slate-100">
          <Sparkles className="h-4 w-4 text-blue-500 dark:text-cyan-300" />
          <InlineEditableText
            value={title}
            as="span"
            className="inline"
            enabled={adminMode && !!onTitleChange}
            onCommit={onTitleChange}
          />
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 pt-4 text-sm text-slate-700 dark:text-slate-300">
        {items.map((item, index) => (
          <p key={`summary-item-${index}`} className="leading-relaxed">
            <InlineEditableText
              value={item}
              as="span"
              className="inline"
              enabled={adminMode && !!onItemChange}
              onCommit={(value) => onItemChange?.(index, value)}
            />
          </p>
        ))}
      </CardContent>
    </Card>
  );
}

