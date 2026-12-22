// src/app/units/masjid/tentang-kami/page.tsx
'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ScrollReveal, SpotlightCard } from '@/components/motion';
import {
  Heart,
  Users,
  Target,
  Eye,
  CheckCircle,
  ArrowRight,
  MessageCircle,
  Building,
  BookOpen,
  Shield,
  Wrench,
  Calendar,
  Megaphone,
  FileText,
} from 'lucide-react';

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

const GRADIENT_HEADING = 'bg-gradient-to-r from-[#004D52] via-[#006064] to-[#00838F] bg-clip-text text-transparent';

export default function TentangKamiPage() {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/6282126380665?text=Assalamualaikum,%20saya%20ingin%20bertanya%20tentang%20Masjid%20Al%20Muhajirin%20Rewwin', '_blank');
  };

  const fungsiKetakmiran = [
    {
      icon: Wrench,
      title: 'Idharah (Manajemen)',
      description: 'Bertanggung jawab atas pengelolaan sehari-hari masjid, termasuk kebersihan, kenyamanan, dan keamanan.',
      color: 'from-[#00BCD4] to-[#006064]',
    },
    {
      icon: Heart,
      title: 'Imarah (Memakmurkan)',
      description: 'Menyusun dan melaksanakan berbagai program keagamaan yang mendukung pengembangan iman dan ilmu jamaah.',
      color: 'from-[#4CAF50] to-[#2E7D32]',
    },
  ];

  const tugasKetakmiran = [
    {
      icon: Building,
      title: 'Manajemen Operasional',
      items: [
        'Menjadi saluran infaq dan donasi',
        'Menyusun jadwal kegiatan harian masjid',
        'Mengelola jadwal imam dan muadzin',
        'Melaksanakan pelatihan calon imam rawatib',
      ],
    },
    {
      icon: BookOpen,
      title: 'Penyelenggaraan Ibadah',
      items: [
        "Menyelenggarakan sholat Jum'at dan sholat sunnah",
        'Mengatur pelaksanaan kajian rutin',
        'Melaksanakan ikrar masuk Islam',
        "Pembinaan mua'llaf",
      ],
    },
    {
      icon: Shield,
      title: 'Pengelolaan Fasilitas',
      items: [
        'Pemeliharaan rutin infrastruktur masjid',
        'Mengawasi kebersihan fasilitas',
        'Pemeliharaan tempat wudhu dan ruang sholat',
        'Koordinasi dengan bagian pembangunan',
      ],
    },
    {
      icon: Users,
      title: 'Pengembangan Jamaah',
      items: [
        'Program dakwah untuk menarik jamaah',
        'Menyelenggarakan seminar dan workshop',
        'Kegiatan kajian pengetahuan umum',
        'Membangun ukhuwah islamiyah',
      ],
    },
    {
      icon: Calendar,
      title: 'Kegiatan & Program',
      items: [
        'Program Hari Besar Islam (PHBI)',
        'Rangkaian kegiatan Ramadhan',
        'Halal bihalal Syawal',
        'Peringatan Maulid Nabi',
      ],
    },
    {
      icon: Megaphone,
      title: 'Komunikasi & Publikasi',
      items: [
        'Informasi kegiatan via media sosial',
        'Papan pengumuman masjid',
        'Menjaga hubungan baik dengan jamaah',
        'Koordinasi dengan komunitas sekitar',
      ],
    },
  ];

  const visiMisi = {
    visi: 'Menjadikan Masjid Al Muhajirin sebagai pusat ibadah, dakwah, dan kegiatan sosial yang memakmurkan umat dan masyarakat sekitar.',
    misi: [
      'Menyelenggarakan sholat berjamaah lima waktu dengan imam yang fasih dan khusyuk',
      'Menyelenggarakan kajian rutin harian dengan ustadz yang kompeten',
      'Memberikan pelayanan sosial kepada masyarakat melalui program Jumat Berkah dan Poliklinik Gratis',
      'Membina muallaf dan penghijrah dengan program berkelanjutan',
      'Menjadi wadah ukhuwah islamiyah bagi jamaah dan masyarakat',
    ],
  };

  const fasilitas = [
    'Ruang sholat utama ber-AC dengan kapasitas 500+ jamaah',
    'Tempat wudhu pria dan wanita yang bersih',
    'Area parkir yang luas',
    'Sound system dan multimedia',
    'Perpustakaan masjid',
    'Sekretariat ketakmiran',
    'Ruang pertemuan',
    'Toilet yang bersih dan terawat',
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#004D52] via-[#006064] to-[#00838F] pt-24 pb-28 md:pt-28 md:pb-36">
        <DarkBackdrop />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <ScrollReveal>
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-4 py-2 rounded-full mb-6">
                <Heart className="h-5 w-5 text-[#E6C877]" />
                <span className="text-sm font-medium">Tentang Kami</span>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={100}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Unit Ketakmiran Masjid Al Muhajirin
              </h1>
            </ScrollReveal>

            <ScrollReveal delayMs={200}>
              <p className="text-lg md:text-xl text-white/90 leading-relaxed">
                Memakmurkan masjid melalui pengelolaan profesional dan program-program keagamaan
                yang mendukung pengembangan iman dan ilmu jamaah.
              </p>
            </ScrollReveal>
          </div>
        </div>

        <div className="absolute bottom-0 inset-x-0 text-white" aria-hidden>
          <WaveDivider />
        </div>
      </section>

      {/* Fungsi Ketakmiran Section */}
      <section className="relative py-20 md:py-24 bg-white overflow-hidden">
        <div className="absolute -top-20 -right-24 w-[360px] h-[360px] rounded-full blur-3xl bg-[#00BCD4]/10 pointer-events-none" aria-hidden />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className={`text-3xl md:text-4xl font-bold mb-4 pb-1 ${GRADIENT_HEADING}`}>
                Fungsi Ketakmiran
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Unit Ketakmiran menjalankan dua fungsi utama dalam memakmurkan masjid
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
            {fungsiKetakmiran.map((fungsi, index) => (
              <ScrollReveal key={index} delayMs={index * 120} className="h-full">
                <SpotlightCard className="h-full p-0 bg-white shadow-lg group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-gray-100">
                  <div className={`h-2 bg-gradient-to-r ${fungsi.color}`}></div>
                  <div className="p-6 md:p-8">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${fungsi.color} flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform duration-300`}>
                      <fungsi.icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{fungsi.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{fungsi.description}</p>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delayMs={150}>
            <div className="mt-12 p-6 bg-gray-50 border border-gray-100 rounded-2xl max-w-4xl mx-auto">
              <p className="text-gray-600 text-center leading-relaxed">
                <strong className="text-[#006064]">Catatan:</strong> Fungsi ri&apos;ayah (pemeliharaan aset) termasuk pembangunan dan renovasi dipegang oleh yayasan sebagai pengelola resmi aset.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Visi & Misi Section */}
      <section id="visi-misi" className="relative bg-white">
        <div className="text-gray-50" aria-hidden>
          <WaveDivider className="!h-8 md:!h-12" />
        </div>
        <div className="bg-gradient-to-b from-gray-50 to-[#E0F7FA]/60 -mt-px">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-6 md:pb-24">
            <div className="max-w-5xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                {/* Visi */}
                <ScrollReveal className="h-full">
                  <SpotlightCard className="h-full p-6 md:p-8 bg-white shadow-lg group hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border-white">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-[#00BCD4] to-[#006064] flex items-center justify-center group-hover:rotate-6 transition-transform duration-300">
                        <Eye className="h-7 w-7 text-white" />
                      </div>
                      <h2 className="text-2xl font-bold text-gray-900">Visi</h2>
                    </div>
                    <p className="text-gray-600 leading-relaxed text-lg">{visiMisi.visi}</p>
                  </SpotlightCard>
                </ScrollReveal>

                {/* Misi */}
                <ScrollReveal delayMs={120} className="h-full">
                  <SpotlightCard className="h-full p-6 md:p-8 bg-white shadow-lg group hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border-white">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-[#4CAF50] to-[#2E7D32] flex items-center justify-center group-hover:rotate-6 transition-transform duration-300">
                        <Target className="h-7 w-7 text-white" />
                      </div>
                      <h2 className="text-2xl font-bold text-gray-900">Misi</h2>
                    </div>
                    <ul className="space-y-4">
                      {visiMisi.misi.map((item, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <CheckCircle className="h-5 w-5 text-[#4CAF50] mt-1 flex-shrink-0" />
                          <span className="text-gray-600 leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tugas Ketakmiran Section */}
      <section id="struktur" className="relative py-20 md:py-24 bg-white overflow-hidden">
        <div className="absolute -bottom-24 -left-24 w-[340px] h-[340px] rounded-full blur-3xl bg-[#C9A24B]/10 pointer-events-none" aria-hidden />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal>
            <div className="text-center mb-12">
              <div className="inline-flex items-center space-x-2 bg-[#00BCD4]/10 text-[#006064] px-4 py-2 rounded-full mb-6">
                <FileText className="h-5 w-5" />
                <span className="text-sm font-medium">Tugas & Tanggung Jawab</span>
              </div>
              <h2 className={`text-3xl md:text-4xl font-bold mb-4 pb-1 ${GRADIENT_HEADING}`}>
                Tugas Ketakmiran
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Berbagai tugas dan tanggung jawab yang diemban oleh Unit Ketakmiran
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {tugasKetakmiran.map((tugas, index) => (
              <ScrollReveal key={index} delayMs={(index % 3) * 100} className="h-full">
                <SpotlightCard className="h-full p-6 group border-gray-100 hover:border-[#00BCD4]/40 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-[#00BCD4]/10 to-[#006064]/10 flex items-center justify-center shrink-0 group-hover:from-[#00BCD4] group-hover:to-[#006064] group-hover:rotate-6 transition-all duration-300">
                      <tugas.icon className="h-6 w-6 text-[#00838F] group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">{tugas.title}</h3>
                  </div>
                  <ul className="space-y-2">
                    {tugas.items.map((item, idx) => (
                      <li key={idx} className="text-gray-600 text-sm leading-relaxed flex items-start space-x-2">
                        <span className="w-1.5 h-1.5 bg-[#00BCD4] rounded-full mt-2 flex-shrink-0"></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Fasilitas Section */}
      <section id="fasilitas" className="relative py-20 md:py-24 bg-gradient-to-b from-gray-50 to-[#E0F7FA]/50 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <ScrollReveal>
                <div className="inline-flex items-center space-x-2 bg-[#4CAF50]/10 text-[#2E7D32] px-4 py-2 rounded-full mb-6">
                  <Building className="h-5 w-5" />
                  <span className="text-sm font-medium">Fasilitas</span>
                </div>
                <h2 className={`text-3xl md:text-4xl font-bold mb-6 pb-1 ${GRADIENT_HEADING}`}>
                  Fasilitas Masjid
                </h2>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Masjid Al Muhajirin dilengkapi dengan berbagai fasilitas untuk kenyamanan jamaah dalam beribadah.
                </p>
              </ScrollReveal>

              <div className="grid grid-cols-1 gap-2">
                {fasilitas.map((item, index) => (
                  <ScrollReveal key={index} delayMs={index * 70} y={12}>
                    <div className="flex items-center space-x-3 rounded-xl px-3 py-2 hover:bg-white/80 transition-colors">
                      <CheckCircle className="h-5 w-5 text-[#4CAF50] flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>

            <ScrollReveal delayMs={150} y={30}>
              <div className="relative">
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative h-56 md:h-64 rounded-2xl overflow-hidden shadow-lg group">
                    <Image
                      src="/images/masjid/tahsin.jpeg"
                      alt="Fasilitas Masjid"
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="relative h-56 md:h-64 rounded-2xl overflow-hidden shadow-lg mt-8 group">
                    <Image
                      src="/images/masjid/tadarus-senin.jpeg"
                      alt="Kegiatan Masjid"
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-[#00BCD4] to-[#006064] rounded-2xl -z-10"></div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 md:py-24 bg-gradient-to-br from-[#004D52] via-[#006064] to-[#00838F] overflow-hidden">
        <DarkBackdrop />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <ScrollReveal>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Bergabung Bersama Kami
              </h2>
              <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
                Mari bersama memakmurkan masjid. Hadirilah kajian rutin dan jadilah bagian dari jamaah yang aktif.
              </p>
            </ScrollReveal>
            <ScrollReveal delayMs={150}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={handleWhatsAppClick}
                  className="relative overflow-hidden flex items-center justify-center space-x-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>Hubungi Kami</span>
                  <span aria-hidden className="pointer-events-none absolute inset-y-0 w-14 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-mk-shine" />
                </button>
                <Link
                  href="/kajian"
                  className="group flex items-center justify-center space-x-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <span>Lihat Jadwal Kajian</span>
                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
