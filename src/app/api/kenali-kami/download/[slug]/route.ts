// src/app/api/kenali-kami/download/[slug]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/utils/prisma';
import { findEdisiBySlug } from '@/data/kenali-kami';

// Increments the download counter for a magazine edition, then redirects to
// the static PDF. `slug` is only ever resolved against the fixed edition list
// in src/data/kenali-kami.ts — an unknown slug never reaches Prisma.
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const edisi = findEdisiBySlug(slug);

  if (!edisi) {
    return NextResponse.json({ error: 'Edisi majalah tidak ditemukan' }, { status: 404 });
  }

  await prisma.kenaliKamiMetric.upsert({
    where: { key: edisi.metricKey },
    create: { key: edisi.metricKey, count: 1 },
    update: { count: { increment: 1 } },
  });

  return NextResponse.redirect(new URL(edisi.file, request.url));
}
