// src/app/kenali-kami/stats/page.tsx
import Link from 'next/link';
import { Metadata } from 'next';
import { prisma } from '@/utils/prisma';
import { MAJALAH_EDISI, PAGE_VIEW_METRIC_KEY } from '@/data/kenali-kami';
import { Eye, Download, ArrowLeft } from 'lucide-react';

// Hidden stats page - not linked from any navigation. Reachable only by
// visiting this URL directly, and requires no login by design (see
// docs/Plan/branding-almuhajirin).
export const metadata: Metadata = {
  title: 'Statistik Kenali Kami',
  robots: { index: false, follow: false },
};

export const dynamic = 'force-dynamic';

async function getMetric(key: string) {
  const metric = await prisma.kenaliKamiMetric.findUnique({ where: { key } });
  return metric?.count ?? 0;
}

export default async function KenaliKamiStatsPage() {
  const pageViews = await getMetric(PAGE_VIEW_METRIC_KEY);
  const downloadCounts = await Promise.all(
    MAJALAH_EDISI.map(async (edisi) => ({
      edisi,
      count: await getMetric(edisi.metricKey),
    }))
  );

  const totalDownloads = downloadCounts.reduce((sum, item) => sum + item.count, 0);

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <Link
          href="/kenali-kami"
          className="inline-flex items-center space-x-2 text-sm text-gray-500 hover:text-gray-700 mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Kenali Kami</span>
        </Link>

        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          Statistik Kenali Kami
        </h1>
        <p className="text-gray-500 mb-10">
          Halaman internal untuk memantau performa kanal Muha &amp; Irin.
        </p>

        <div className="grid sm:grid-cols-2 gap-6 mb-10">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-[#00BCD4]/10 flex items-center justify-center">
                <Eye className="h-5 w-5 text-[#006064]" />
              </div>
              <p className="text-sm font-medium text-gray-500">Kunjungan Halaman</p>
            </div>
            <p className="text-4xl font-bold text-gray-900">{pageViews.toLocaleString('id-ID')}</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-[#4CAF50]/10 flex items-center justify-center">
                <Download className="h-5 w-5 text-[#2E7D32]" />
              </div>
              <p className="text-sm font-medium text-gray-500">Total Unduhan Majalah</p>
            </div>
            <p className="text-4xl font-bold text-gray-900">{totalDownloads.toLocaleString('id-ID')}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <p className="text-sm font-semibold text-gray-900">Unduhan per Edisi</p>
          </div>
          <ul className="divide-y divide-gray-100">
            {downloadCounts.map(({ edisi, count }) => (
              <li key={edisi.slug} className="px-6 py-4 flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">
                    Edisi {edisi.nomorEdisi} &middot; {edisi.judul}
                  </p>
                  <p className="text-sm text-gray-500">{edisi.unitTerkait.nama}</p>
                </div>
                <p className="text-xl font-bold text-[#006064]">{count.toLocaleString('id-ID')}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
