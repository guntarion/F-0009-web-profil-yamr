// src/app/kenali-kami/page.tsx
'use client';

import { Suspense, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Navbar } from '@/components/website/Navbar';
import { Footer } from '@/components/website/Footer';
import { Download, Sparkles, BookOpen, Camera, NotebookPen, ArrowRight } from 'lucide-react';
import { MAJALAH_EDISI } from '@/data/kenali-kami';

/**
 * Kenali Kami - Marketing/branding channel lintas-unit Yayasan Al Muhajirin Rewwin.
 * Memperkenalkan karakter maskot Muha & Irin dan arsip majalah "Reporter Cilik".
 */
export default function KenaliKamiPage() {
  useEffect(() => {
    fetch('/api/kenali-kami/track-view', { method: 'POST' }).catch(() => {
      // Non-critical: page view tracking must never break the page itself.
    });
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Suspense fallback={<div className="h-16 bg-background"></div>}>
        <Navbar />
      </Suspense>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#006064] via-[#00838F] to-[#00BCD4] py-20">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-56 h-56 border-2 border-white rounded-full"></div>
            <div className="absolute bottom-10 right-10 w-72 h-72 border-2 border-white rounded-full"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full mb-6">
              <Sparkles className="h-5 w-5" />
              <span className="text-sm font-medium">Kenali Kami</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Kenalan Yuk dengan
              <span className="block text-[#80DEEA]">Muha &amp; Irin</span>
            </h1>

            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
              Duo reporter cilik yang meliput keseruan kegiatan di seluruh unit
              Yayasan Al Muhajirin Rewwin — dari masjid, KBTK, Daycare, Poliklinik, dan layanan umat lainnya.
            </p>
          </div>
        </section>

        {/* Karakter Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="relative rounded-3xl overflow-hidden shadow-lg mb-12">
                <Image
                  src="/images/kenali-kami/muha-irin-portrait.jpg"
                  alt="Muha dan Irin, duo reporter cilik Al Muhajirin Rewwin"
                  width={900}
                  height={633}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Muha */}
                <div className="p-6 rounded-2xl border border-gray-100 shadow-sm">
                  <div className="w-12 h-12 rounded-xl bg-[#00BCD4]/10 flex items-center justify-center mb-4">
                    <Camera className="h-6 w-6 text-[#006064]" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-1">Muha</h2>
                  <p className="text-sm font-medium text-[#006064] mb-3">Reporter Foto Cilik</p>
                  <p className="text-gray-600 leading-relaxed">
                    Selalu siap dengan kamera di tangan, Muha bertugas mengabadikan setiap
                    momen kegiatan di lingkungan Yayasan Al Muhajirin Rewwin — ceria, aktif,
                    dan penuh rasa ingin tahu.
                  </p>
                </div>

                {/* Irin */}
                <div className="p-6 rounded-2xl border border-gray-100 shadow-sm">
                  <div className="w-12 h-12 rounded-xl bg-[#4CAF50]/10 flex items-center justify-center mb-4">
                    <NotebookPen className="h-6 w-6 text-[#2E7D32]" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-1">Irin</h2>
                  <p className="text-sm font-medium text-[#2E7D32] mb-3">Reporter Tulis Cilik</p>
                  <p className="text-gray-600 leading-relaxed">
                    Dengan buku catatan &ldquo;Warta Anak&rdquo; di tangan, Irin mencatat dan
                    menceritakan setiap kegiatan dengan teliti dan lembut, agar semua orang
                    tahu apa yang sedang terjadi.
                  </p>
                </div>
              </div>

              <p className="text-center text-gray-500 max-w-2xl mx-auto mt-10">
                Bersama, Muha &amp; Irin adalah &ldquo;Reporter Cilik&rdquo; Al Muhajirin Rewwin —
                tugas mereka meliput kegiatan apa pun yang berlangsung di unit-unit Yayasan,
                lalu menceritakannya kembali lewat majalah edukasi yang seru untuk dibaca.
              </p>
            </div>
          </div>
        </section>

        {/* Majalah Archive Section */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center space-x-2 bg-[#00BCD4]/10 text-[#006064] px-4 py-2 rounded-full mb-6">
                <BookOpen className="h-5 w-5" />
                <span className="text-sm font-medium">Majalah</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Arsip Liputan Muha &amp; Irin
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Silahkan unduh gratis dan nantikan episode-episode berikutnya!
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {MAJALAH_EDISI.map((edisi) => (
                <div
                  key={edisi.slug}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[210/297] w-full">
                    <Image
                      src={edisi.cover}
                      alt={`Sampul majalah Muha & Irin ${edisi.judul}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <p className="text-xs font-semibold text-[#006064] uppercase tracking-wide mb-1">
                      Edisi {edisi.nomorEdisi} &middot; {edisi.periode}
                    </p>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{edisi.judul}</h3>
                    <p className="text-sm text-gray-600 mb-4">{edisi.subjudul}</p>

                    <Link
                      href={edisi.unitTerkait.href}
                      className="inline-flex items-center space-x-1 text-sm text-[#00BCD4] hover:text-[#006064] font-medium mb-6"
                    >
                      <span>Liputan unit {edisi.unitTerkait.nama}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>

                    <a
                      href={`/api/kenali-kami/download/${edisi.slug}`}
                      className="mt-auto inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-[#00BCD4] to-[#006064] hover:from-[#006064] hover:to-[#00BCD4] text-white px-6 py-3 rounded-full font-semibold shadow transition-all duration-300"
                    >
                      <Download className="h-5 w-5" />
                      <span>Unduh Majalah</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
