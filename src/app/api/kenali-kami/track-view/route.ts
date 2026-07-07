// src/app/api/kenali-kami/track-view/route.ts
import { NextResponse } from 'next/server';
import { prisma } from '@/utils/prisma';
import { PAGE_VIEW_METRIC_KEY } from '@/data/kenali-kami';

// Increments the /kenali-kami page view counter. No input is accepted from
// the client — the metric key is fixed server-side — so there is nothing to
// validate and no way to write arbitrary keys into the metrics table.
export async function POST() {
  await prisma.kenaliKamiMetric.upsert({
    where: { key: PAGE_VIEW_METRIC_KEY },
    create: { key: PAGE_VIEW_METRIC_KEY, count: 1 },
    update: { count: { increment: 1 } },
  });

  return NextResponse.json({ ok: true });
}
