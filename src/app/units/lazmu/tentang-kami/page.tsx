// src/app/units/lazmu/tentang-kami/page.tsx
'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Building2,
  Shield,
  Target,
  Award,
  Eye,
  Compass,
  CheckCircle2,
  FileCheck,
  Users,
  Heart,
  ArrowRight,
  MessageCircle,
  Handshake,
  Scale,
  BookOpen,
} from 'lucide-react';
import { ScrollReveal, SpotlightCard } from '@/components/motion';

export default function TentangKamiPage() {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/6281223343416?text=Assalamualaikum,%20saya%20ingin%20bertanya%20tentang%20LAZ%20Muhajirin', '_blank');
  };

  const misi = [
    'Menghimpun dana Zakat, Infaq, Sedekah, dan Wakaf secara halal, legal, dan transparan',
    'Menyalurkan dana ZISWAF kepada mustahik yang berhak secara tepat sasaran',
    'Memberikan layanan kesehatan, pendidikan, dan sosial kemanusiaan kepada masyarakat',
    'Membangun lembaga yang amanah, profesional, dan mudah diakses',
    'Mendukung program dakwah dan pemberdayaan umat di wilayah Sidoarjo dan sekitarnya',
  ];

  const keunggulan = [
    {
      icon: Shield,
      title: 'Amanah & Transparan',
      description: 'Pengelolaan dana ZISWAF secara akuntabel dengan laporan berkala kepada donatur dan masyarakat.',
    },
    {
      icon: Award,
      title: 'Profesional',
      description: 'Dikelola oleh tim yang kompeten dan berpengalaman di bidang pengelolaan zakat.',
    },
    {
      icon: Handshake,
      title: 'Terafiliasi Resmi',
      description: 'Mitra resmi LAZNAS Dewan Da\'wah Islamiyah Indonesia dengan legalitas yang jelas.',
    },
    {
      icon: Users,
      title: 'Akses Mudah',
      description: 'Berbagai channel donasi tersedia: transfer bank, QRIS, dan layanan jemput zakat.',
    },
    {
      icon: Target,
      title: 'Program Terpadu',
      description: 'Program komprehensif meliputi pendidikan, kesehatan, sosial kemanusiaan, dan dakwah.',
    },
    {
      icon: Building2,
      title: 'Berbasis Komunitas',
      description: 'Beroperasi di tengah jamaah Masjid Al Muhajirin dengan kedekatan langsung kepada mustahik.',
    },
  ];

  const legalitas = [
    {
      icon: FileCheck,
      title: 'SK Pengurus',
      value: 'NO.001/S.K PENGURUS/MPZ/IX/1446H/2025M',
    },
    {
      icon: Handshake,
      title: 'Afiliasi',
      value: 'Mitra LAZNAS Dewan Da\'wah Islamiyah Indonesia Provinsi Jawa Timur',
    },
    {
      icon: Scale,
      title: 'Pengawasan',
      value: 'Beroperasi sesuai regulasi BAZNAS dan Kementerian Agama RI',
    },
  ];

  const shine = (
    <span aria-hidden className="pointer-events-none absolute inset-y-0 w-14 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-mk-shine" />
  );

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-32 md:pt-28 md:pb-36 bg-gradient-to-br from-[#004D40] via-[#006064] to-[#00838F]">
        <div className="absolute inset-0 bg-[url('/images/pattern-islamic.png')] opacity-5"></div>

        {/* Dekorasi melayang */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
          <div className="absolute -left-24 -top-16 h-80 w-80 rounded-full bg-[#00BCD4]/30 blur-3xl animate-mk-drift"></div>
          <div className="absolute right-[6%] top-[10%] h-72 w-72 rounded-full bg-[#FFB300]/20 blur-3xl animate-mk-drift" style={{ animationDelay: '-7s' }}></div>
          <div className="absolute left-[42%] bottom-[8%] h-64 w-64 rounded-full bg-[#80DEEA]/20 blur-3xl animate-mk-drift" style={{ animationDelay: '-3s' }}></div>
          <Heart className="absolute left-[8%] bottom-[28%] hidden h-8 w-8 text-[#FFB300]/60 md:block animate-mk-float" />
          <Heart className="absolute right-[10%] bottom-[34%] hidden h-6 w-6 text-white/40 md:block animate-mk-float" style={{ animationDelay: '-3s' }} />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <ScrollReveal>
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-full mb-6">
                <Building2 className="h-5 w-5 text-[#FFB300]" />
                <span className="text-sm font-medium">Tentang Kami</span>
              </div>
            </ScrollReveal>
            <ScrollReveal delayMs={100}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight drop-shadow-lg">
                LAZ Muhajirin
              </h1>
            </ScrollReveal>
            <ScrollReveal delayMs={200}>
              <p className="text-lg md:text-xl text-[#B2EBF2] leading-relaxed">
                Lembaga Amil Zakat Muhajirin Rewwin - Mitra LAZNAS Dewan Da&apos;wah Islamiyah Indonesia Provinsi Jawa Timur
              </p>
            </ScrollReveal>
          </div>
        </div>

        {/* Wave SVG */}
        <div className="absolute bottom-0 left-0 right-0 leading-[0]">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="block w-full">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Profile Section */}
      <section className="py-20 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <ScrollReveal>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Profil <span className="text-[#00838F]">Singkat</span>
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                LAZ Muhajirin (LAZMU) adalah Lembaga Amil Zakat yang beroperasi di bawah naungan
                Yayasan Al Muhajirin Rewwin, Sidoarjo. Sebagai mitra resmi LAZNAS Dewan Da&apos;wah
                Islamiyah Indonesia Provinsi Jawa Timur, LAZMU berkomitmen menghimpun dan
                menyalurkan dana Zakat, Infaq, Sedekah, dan Wakaf (ZISWAF) secara amanah,
                profesional, dan transparan.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Sejak berdirinya Masjid Al Muhajirin Rewwin, LAZ Muhajirin telah menjadi
                bagian integral dalam melayani kebutuhan umat, menghimpun dan menyalurkan
                amanah dari para donatur kepada mereka yang membutuhkan di wilayah Sidoarjo
                dan sekitarnya.
              </p>
            </ScrollReveal>
            <ScrollReveal delayMs={150} className="flex justify-center">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-[#00BCD4] to-[#80DEEA] rounded-3xl opacity-25 blur-2xl"></div>
                <div className="absolute -inset-3 rounded-[2rem] border-2 border-dashed border-[#FFB300]/50"></div>
                <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-3xl overflow-hidden border-4 border-[#E0F7FA] shadow-2xl">
                  <Image
                    src="/images/Logo-LAZ-Muhajirin.jpg"
                    alt="LAZ Muhajirin"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Legalitas Section */}
      <section id="legalitas" className="relative overflow-hidden py-20 md:py-24 bg-[#E0F7FA]">
        <div className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-[#00BCD4]/20 blur-3xl animate-mk-drift" aria-hidden></div>
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-12 md:mb-14">
            <div className="inline-flex items-center space-x-2 bg-white text-[#00838F] px-4 py-2 rounded-full mb-6 shadow-sm">
              <FileCheck className="h-5 w-5" />
              <span className="text-sm font-semibold">Legalitas & Akreditasi</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Lembaga <span className="text-[#00838F]">Resmi</span> & Terpercaya
            </h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {legalitas.map((item, index) => (
              <ScrollReveal key={index} delayMs={index * 100} className="h-full">
                <SpotlightCard className="h-full p-6 bg-white border-transparent shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#00BCD4] to-[#006064] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm break-words">{item.value}</p>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Visi Misi Section */}
      <section id="visi-misi" className="py-20 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Visi */}
            <ScrollReveal className="h-full">
              <div className="relative overflow-hidden h-full bg-gradient-to-br from-[#004D40] via-[#006064] to-[#00838F] rounded-3xl p-8 md:p-10 text-white shadow-xl">
                <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#FFB300]/20 blur-3xl animate-mk-drift" aria-hidden></div>
                <div className="relative">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
                      <Eye className="h-7 w-7 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold text-white">Visi</h2>
                  </div>
                  <p className="text-lg text-[#B2EBF2] leading-relaxed">
                    Menjadi lembaga amil zakat terdepan di Sidoarjo yang amanah dalam mengelola
                    ZISWAF untuk mendukung dakwah dan kesejahteraan umat.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Misi */}
            <ScrollReveal delayMs={150} className="h-full">
              <div className="h-full bg-[#E0F7FA] rounded-3xl p-8 md:p-10 shadow-sm">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#00BCD4] to-[#006064] rounded-xl flex items-center justify-center">
                    <Compass className="h-7 w-7 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">Misi</h2>
                </div>
                <ul className="space-y-4">
                  {misi.map((item, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle2 className="h-5 w-5 text-[#00838F] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Keunggulan Section */}
      <section id="keunggulan" className="py-20 md:py-24 bg-gradient-to-b from-white to-[#E0F7FA]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-12 md:mb-14">
            <div className="inline-flex items-center space-x-2 bg-[#E0F7FA] text-[#00838F] px-4 py-2 rounded-full mb-6">
              <Award className="h-5 w-5" />
              <span className="text-sm font-semibold">Keunggulan Kami</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Mengapa <span className="text-[#00838F]">LAZ Muhajirin?</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Berbagai keunggulan yang menjadikan LAZ Muhajirin sebagai pilihan tepat
              untuk menyalurkan zakat, infaq, sedekah, dan wakaf Anda.
            </p>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {keunggulan.map((item, index) => (
              <ScrollReveal key={index} delayMs={(index % 3) * 100} className="h-full">
                <SpotlightCard className="h-full p-6 bg-white border-transparent shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#00BCD4] to-[#006064] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8 Golongan Mustahik */}
      <section className="relative overflow-hidden py-20 md:py-24 bg-[#E0F7FA]">
        <div className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#00BCD4]/20 blur-3xl animate-mk-drift" aria-hidden></div>
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-12 md:mb-14">
            <div className="inline-flex items-center space-x-2 bg-white text-[#00838F] px-4 py-2 rounded-full mb-6 shadow-sm">
              <BookOpen className="h-5 w-5" />
              <span className="text-sm font-semibold">Penerima Zakat</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              8 Golongan <span className="text-[#00838F]">Mustahik</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Sesuai syariat Islam, ada 8 golongan yang berhak menerima zakat
            </p>
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 max-w-4xl mx-auto">
            {[
              'Fakir',
              'Miskin',
              'Amil',
              'Muallaf',
              'Hamba Sahaya',
              'Gharimin',
              'Fisabilillah',
              'Ibnu Sabil',
            ].map((item, index) => (
              <ScrollReveal key={index} delayMs={(index % 4) * 80} className="h-full">
                <SpotlightCard className="h-full p-4 md:p-5 bg-white border-transparent rounded-xl text-center shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#00BCD4] to-[#006064] rounded-full flex items-center justify-center mx-auto mb-2 text-white font-bold group-hover:scale-110 transition-transform duration-300">
                    {index + 1}
                  </div>
                  <p className="font-semibold text-gray-900">{item}</p>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Siap Menyalurkan <span className="text-[#00838F]">ZISWAF Anda?</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Tunaikan zakat, infaq, sedekah, dan wakaf Anda melalui LAZ Muhajirin.
              Amanah dalam mengelola, profesional dalam menyalurkan.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleWhatsAppClick}
                className="relative overflow-hidden flex items-center justify-center space-x-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Hubungi Kami</span>
                {shine}
              </button>
              <Link
                href="/donasi"
                className="relative overflow-hidden flex items-center justify-center space-x-2 bg-gradient-to-r from-[#FFB300] to-[#FFC107] hover:from-[#FFA000] hover:to-[#FFB300] text-gray-900 px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
              >
                <Heart className="h-5 w-5" />
                <span>Donasi Sekarang</span>
                <ArrowRight className="h-5 w-5" />
                {shine}
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
