'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Badge, Button, Card, CardContent, CardHeader, CardTitle } from '@shared/shadcn';
import { loadAdminStore } from '@/lib/admin/adminStorage';
import type { VisitMetrics } from '@/lib/admin/adminTypes';

type AdminDockProps = {
  adminMode: boolean;
  dirty: boolean;
  onEnable: () => void;
  onSave: () => void;
  onQuit: () => void;
  loadAnalytics?: () => Promise<VisitMetrics>;
};

type PopupPosition = {
  x: number;
  y: number;
};

function formatDate(value: string | null): string {
  if (!value) {
    return 'N/A';
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return 'N/A';
  }

  return date.toLocaleString('fr-FR');
}

export function AdminDock({
  adminMode,
  dirty,
  onEnable,
  onSave,
  onQuit,
  loadAnalytics,
}: AdminDockProps) {
  const [analyticsOpen, setAnalyticsOpen] = useState(false);
  const [popupPosition, setPopupPosition] = useState<PopupPosition>({ x: 40, y: 220 });
  const [metrics, setMetrics] = useState(() => loadAdminStore().visits);

  const draggingRef = useRef<{ enabled: boolean; offsetX: number; offsetY: number }>({
    enabled: false,
    offsetX: 0,
    offsetY: 0,
  });

  useEffect(() => {
    const pollMetrics = () => {
      const load = loadAnalytics ?? (async () => loadAdminStore().visits);
      void load()
        .then((nextMetrics) => setMetrics(nextMetrics))
        .catch((error) => {
          console.error('Failed to load analytics metrics', error);
        });
    };

    pollMetrics();
    const interval = window.setInterval(pollMetrics, 1200);

    return () => window.clearInterval(interval);
  }, [loadAnalytics]);

  useEffect(() => {
    const onMouseMove = (event: MouseEvent) => {
      if (!draggingRef.current.enabled) {
        return;
      }

      const nextX = Math.max(10, event.clientX - draggingRef.current.offsetX);
      const nextY = Math.max(90, event.clientY - draggingRef.current.offsetY);
      setPopupPosition({ x: nextX, y: nextY });
    };

    const onMouseUp = () => {
      draggingRef.current.enabled = false;
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, []);

  const topPaths = useMemo(() => {
    return Object.entries(metrics.byPath).sort((a, b) => b[1] - a[1]).slice(0, 5);
  }, [metrics.byPath]);

  if (!adminMode) {
    return (
      <button
        type="button"
        onClick={onEnable}
        className="fixed top-4 right-4 z-50 rounded-md border border-cyan-300/80 bg-cyan-600/90 px-3 py-1.5 text-xs font-semibold text-white shadow-[0_8px_22px_rgba(14,116,144,0.45)]"
      >
        Activer mode edition
      </button>
    );
  }

  return (
    <>
      <div className="border-b border-cyan-400/45 bg-slate-950/92 px-4 py-2.5 text-slate-100 shadow-[0_8px_20px_rgba(2,6,23,0.4)]">
        <div className="mx-auto flex w-full max-w-350 flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-cyan-200">Mode edition actif</p>
            <p className="text-xs text-slate-300">Portfolio / Mode edition</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" variant="outline" onClick={() => setAnalyticsOpen((value) => !value)}>
              Analytics
            </Button>
            <Button size="sm" onClick={onSave}>
              {dirty ? 'Sauvegarder *' : 'Sauvegarder'}
            </Button>
            <Button
              size="sm"
              variant="destructive"
              onClick={() => {
                setAnalyticsOpen(false);
                onQuit();
              }}
            >
              Quitter mode edition
            </Button>
          </div>
        </div>
      </div>

      {analyticsOpen ? (
        <Card
          className="fixed z-50 w-82.5 border border-cyan-400/40 bg-slate-950/94 text-slate-100 shadow-[0_18px_42px_rgba(2,6,23,0.55)] backdrop-blur-sm"
          style={{ left: popupPosition.x, top: popupPosition.y }}
        >
          <CardHeader
            className="cursor-move select-none border-b border-cyan-500/30 pb-2"
            onMouseDown={(event) => {
              draggingRef.current.enabled = true;
              draggingRef.current.offsetX = event.clientX - popupPosition.x;
              draggingRef.current.offsetY = event.clientY - popupPosition.y;
            }}
          >
            <CardTitle className="flex items-center justify-between text-base">
              <span>Analytics</span>
              <button
                type="button"
                onClick={() => setAnalyticsOpen(false)}
                className="rounded border border-cyan-500/40 px-2 py-0.5 text-xs text-cyan-100 hover:bg-cyan-500/20"
              >
                X
              </button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 pt-3 text-sm">
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded border border-cyan-500/35 bg-slate-900/65 p-2">
                <p className="text-xs text-slate-300">Visites totales</p>
                <p className="text-xl font-bold">{metrics.totalVisits}</p>
              </div>
              <div className="rounded border border-cyan-500/35 bg-slate-900/65 p-2">
                <p className="text-xs text-slate-300">Derniere visite</p>
                <p className="text-xs">{formatDate(metrics.lastVisitedAt)}</p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-cyan-200">Top pages</p>
              {topPaths.length === 0 ? <p className="text-xs text-slate-400">Aucune visite enregistree.</p> : null}
              {topPaths.map(([path, count]) => (
                <div key={path} className="flex items-center justify-between rounded border border-cyan-500/25 px-2 py-1 text-xs">
                  <span>{path}</span>
                  <Badge variant="outline">{count}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ) : null}
    </>
  );
}
