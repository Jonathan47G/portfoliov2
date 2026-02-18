'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { recordVisit } from '@/lib/admin/adminStorage';

const VISIT_DEDUP_KEY = 'portfolio-visit-dedup-v1';
const DEDUP_WINDOW_MS = 1500;

type DedupPayload = {
  path: string;
  timestamp: number;
};

function shouldTrack(path: string): boolean {
  try {
    const payloadRaw = sessionStorage.getItem(VISIT_DEDUP_KEY);
    if (!payloadRaw) {
      sessionStorage.setItem(VISIT_DEDUP_KEY, JSON.stringify({ path, timestamp: Date.now() }));
      return true;
    }

    const payload = JSON.parse(payloadRaw) as DedupPayload;
    const isSamePath = payload.path === path;
    const isTooSoon = Date.now() - payload.timestamp < DEDUP_WINDOW_MS;
    if (isSamePath && isTooSoon) {
      return false;
    }

    sessionStorage.setItem(VISIT_DEDUP_KEY, JSON.stringify({ path, timestamp: Date.now() }));
    return true;
  } catch (error) {
    console.error('Visit dedup failed, tracking anyway', error);
    return true;
  }
}

export function VisitTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) {
      return;
    }

    if (!shouldTrack(pathname)) {
      return;
    }

    recordVisit(pathname);
  }, [pathname]);

  return null;
}

