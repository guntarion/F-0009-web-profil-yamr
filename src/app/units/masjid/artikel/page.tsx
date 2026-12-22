// src/app/units/masjid/artikel/page.tsx
import { Suspense } from 'react';
import { Metadata } from 'next';
import { getArticles, getCategoriesForUnit, getUnitBySlug } from '@/lib/blog/queries';
import { ArticleList, Pagination } from '@/components/blog';
import Link from 'next/link';
import { Newspaper, Filter } from 'lucide-react';
import { ScrollReveal } from '@/components/motion';

/** Pembatas lengkung antar-section; warna mengikuti `text-*` dari induk. */
function WaveDivider({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      className={`pointer-events-none block w-full h-10 md:h-16 ${className}`}
      aria-hidden
    >
      <path d="M0,44 C240,92 480,4 720,32 C960,60 1200,92 1440,40 L1440,80 L0,80 Z" fill="currentColor" />
    </svg>
  );
}

/** Latar dekoratif untuk section gelap: pola titik + blob melayang. */
function DarkBackdrop() {
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden>
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.18) 1px, transparent 0)',
          backgroundSize: '28px 28px',
        }}
      />
      <div className="absolute -top-24 -left-24 w-[340px] h-[340px] rounded-full blur-3xl bg-[#00BCD4]/30 animate-mk-drift" />
      <div className="absolute top-1/3 -right-24 w-[300px] h-[300px] rounded-full blur-3xl bg-[#C9A24B]/20 animate-mk-drift" style={{ animationDelay: '-7s' }} />
      <div className="absolute top-16 left-10 w-56 h-56 border border-white/15 rounded-full animate-mk-spin-slow border-dashed hidden sm:block" />
      <div className="absolute bottom-16 right-10 w-80 h-80 border border-white/15 rounded-full animate-mk-spin-slow hidden md:block" />
    </div>
  );
}

type CategoryItem = Awaited<ReturnType<typeof getCategoriesForUnit>>[number];

export const metadata: Metadata = {
  title: 'Artikel & Berita - Masjid Al Muhajirin',
  description: 'Artikel, berita, dan informasi terkini dari Ketakmiran Masjid Al Muhajirin Rewwin',
};

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

async function ArticleListSection({ searchParams }: { searchParams: { [key: string]: string | string[] | undefined } }) {
  const page = Number(searchParams.page) || 1;
  const categorySlug = searchParams.kategori as string | undefined;

  const unit = await getUnitBySlug('masjid');
  if (!unit) return null;

  const categories = await getCategoriesForUnit(unit.id);
  const selectedCategory = categorySlug
    ? categories.find((c: CategoryItem) => c.slug === categorySlug)
    : undefined;

  const { data: articles, meta } = await getArticles({
    unitId: unit.id,
    categoryId: selectedCategory?.id,
    status: 'PUBLISHED',
    page,
    limit: 12,
    sortBy: 'publishedAt',
    sortOrder: 'desc',
  });

  return (
    <>
      {/* Category Filter */}
      <ScrollReveal>
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 mb-8 md:mb-10 border border-gray-100">
        <div className="flex items-center space-x-2 mb-4">
          <Filter className="h-5 w-5 text-[#00838F]" />
          <span className="font-semibold text-gray-900">Kategori</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/artikel"
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              !categorySlug
                ? 'bg-gradient-to-r from-[#00838F] to-[#004D52] text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-[#E0F7FA] hover:text-[#006064]'
            }`}
          >
            Semua
          </Link>
          {categories.map((category: CategoryItem) => (
            <Link
              key={category.id}
              href={`/artikel?kategori=${category.slug}`}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                categorySlug === category.slug
                  ? 'bg-gradient-to-r from-[#00838F] to-[#004D52] text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-[#E0F7FA] hover:text-[#006064]'
              }`}
            >
              {category.name} ({category._count.articles})
            </Link>
          ))}
        </div>
      </div>
      </ScrollReveal>

      {/* Articles Grid */}
      <ArticleList
        articles={articles}
        layout="grid"
        emptyMessage="Belum ada artikel di kategori ini"
      />

      {/* Pagination */}
      {meta.totalPages > 1 && (
        <div className="mt-8">
          <Pagination
            currentPage={meta.page}
            totalPages={meta.totalPages}
            baseUrl="/artikel"
          />
        </div>
      )}
    </>
  );
}

export default async function ArtikelMasjidPage({ searchParams }: PageProps) {
  const params = await searchParams;

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#004D52] via-[#006064] to-[#00838F] pt-24 pb-28 md:pt-28 md:pb-36">
        <DarkBackdrop />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <ScrollReveal>
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-4 py-2 rounded-full mb-6">
                <Newspaper className="h-5 w-5 text-[#E6C877]" />
                <span className="text-sm font-medium">Artikel & Berita</span>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={100}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Informasi Terkini
              </h1>
            </ScrollReveal>

            <ScrollReveal delayMs={200}>
              <p className="text-lg md:text-xl text-white/90 leading-relaxed">
                Berita, artikel, dan informasi seputar kegiatan Masjid Al Muhajirin Rewwin
              </p>
            </ScrollReveal>
          </div>
        </div>

        <div className="absolute bottom-0 inset-x-0 text-white" aria-hidden>
          <WaveDivider />
        </div>
      </section>

      {/* Content Section */}
      <section className="relative py-16 md:py-20 bg-gradient-to-b from-gray-50 to-[#E0F7FA]/50 overflow-hidden">
        <div className="absolute -top-20 -right-24 w-[360px] h-[360px] rounded-full blur-3xl bg-[#00BCD4]/10 pointer-events-none" aria-hidden />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-6xl mx-auto">
            <Suspense fallback={<ArticleListSkeleton />}>
              <ArticleListSection searchParams={params} />
            </Suspense>
          </div>
        </div>
      </section>
    </div>
  );
}

function ArticleListSkeleton() {
  return (
    <>
      {/* Filter Skeleton */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-100 animate-pulse">
        <div className="h-5 bg-gray-200 rounded w-24 mb-4"></div>
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-10 bg-gray-200 rounded-full w-24"></div>
          ))}
        </div>
      </div>

      {/* Grid Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse">
            <div className="aspect-[16/10] bg-gray-200" />
            <div className="p-6 space-y-3">
              <div className="h-4 bg-gray-200 rounded w-1/4" />
              <div className="h-5 bg-gray-200 rounded w-3/4" />
              <div className="h-4 bg-gray-200 rounded w-full" />
              <div className="h-4 bg-gray-200 rounded w-2/3" />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
