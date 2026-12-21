// src/app/units/lazmu/page.tsx
'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Heart,
  GraduationCap,
  Stethoscope,
  Users,
  Quote,
  ArrowRight,
  CheckCircle2,
  Phone,
  CreditCard,
  QrCode,
  Truck,
  Shield,
  Building2,
  Target,
  Award,
  Ambulance,
  MessageCircle,
} from 'lucide-react';
import { ScrollReveal, SpotlightCard } from '@/components/motion';

export default function LazmuPage() {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/6281223343416?text=Assalamualaikum,%20saya%20ingin%20bertanya%20tentang%20LAZ%20Muhajirin', '_blank');
  };

  const programs = [
    {
      icon: GraduationCap,
      title: 'Beasiswa Pendidikan',
      description: 'Memberikan beasiswa kepada siswa kurang mampu untuk melanjutkan pendidikan.',
      target: '40 siswa/tahun',
      color: 'bg-blue-500',
    },
    {
      icon: Ambulance,
      title: 'Ambulance Gratis',
      description: 'Layanan ambulance gratis untuk masyarakat yang membutuhkan, tersedia 24 jam.',
      target: 'Call: 081-55-4444-576',
      color: 'bg-red-500',
    },
    {
      icon: Stethoscope,
      title: 'Poliklinik Gratis',
      description: 'Layanan kesehatan gratis meliputi pemeriksaan dan pengobatan dasar.',
      target: 'Selasa & Jumat',
      color: 'bg-green-500',
    },
    {
      icon: Users,
      title: 'Khitan Ceria',
      description: 'Program khitan massal gratis untuk anak-anak kurang mampu setiap tahun.',
      target: '75 peserta/tahun',
      color: 'bg-purple-500',
    },
  ];

  const features = [
    {
      icon: Shield,
      title: 'Amanah & Transparan',
      description: 'Pengelolaan dana ZISWAF secara akuntabel dengan laporan berkala kepada donatur.',
    },
    {
      icon: Award,
      title: 'Terafiliasi Resmi',
      description: 'Mitra resmi LAZNAS Dewan Da\'wah Islamiyah Indonesia dengan legalitas jelas.',
    },
    {
      icon: Target,
      title: 'Program Terpadu',
      description: 'Program komprehensif meliputi pendidikan, kesehatan, sosial, dan dakwah.',
    },
    {
      icon: Building2,
      title: 'Berbasis Komunitas',
      description: 'Beroperasi di tengah jamaah Masjid Al Muhajirin dengan kedekatan langsung.',
    },
  ];

  const donationMethods = [
    {
      icon: CreditCard,
      title: 'Transfer Bank',
      description: 'Bank Muamalat',
      detail: '707.000.7500',
    },
    {
      icon: QrCode,
      title: 'QRIS',
      description: 'Scan & Pay',
      detail: 'Semua E-Wallet',
    },
    {
      icon: Truck,
      title: 'Jemput Zakat',
      description: 'Layanan Antar',
      detail: '0812-2334-3416',
    },
  ];

  const shine = (
    <span aria-hidden className="pointer-events-none absolute inset-y-0 w-14 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-mk-shine" />
  );

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-[#004D40] via-[#006064] to-[#00838F]">
        <div className="absolute inset-0 bg-[url('/images/pattern-islamic.png')] opacity-5"></div>

        {/* Dekorasi melayang */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
          <div className="absolute -left-24 -top-16 h-96 w-96 rounded-full bg-[#00BCD4]/30 blur-3xl animate-mk-drift"></div>
          <div className="absolute right-[6%] top-[12%] h-80 w-80 rounded-full bg-[#FFB300]/20 blur-3xl animate-mk-drift" style={{ animationDelay: '-7s' }}></div>
          <div className="absolute left-[40%] bottom-[10%] h-72 w-72 rounded-full bg-[#80DEEA]/20 blur-3xl animate-mk-drift" style={{ animationDelay: '-3s' }}></div>
          <Heart className="absolute left-[8%] bottom-[22%] hidden h-9 w-9 text-[#FFB300]/60 md:block animate-mk-float" />
          <Heart className="absolute right-[10%] bottom-[28%] hidden h-6 w-6 text-white/40 md:block animate-mk-float" style={{ animationDelay: '-3s' }} />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 pb-32 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <ScrollReveal>
                <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-full mb-6">
                  <Shield className="h-5 w-5 text-[#FFB300]" />
                  <span className="text-sm font-medium">Mitra LAZNAS Dewan Da&apos;wah Jawa Timur</span>
                </div>
              </ScrollReveal>
              <ScrollReveal delayMs={100}>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight text-white drop-shadow-lg">
                  Bersihkan Harta,<br />
                  <span className="bg-gradient-to-r from-[#FFD54F] via-[#FFB300] to-[#FFE082] bg-clip-text text-transparent">Berbagi Sesama</span>
                </h1>
              </ScrollReveal>
              <ScrollReveal delayMs={200}>
                <p className="text-lg md:text-xl text-[#B2EBF2] mb-8 leading-relaxed">
                  Salurkan Zakat, Infaq, dan Sedekah Anda melalui LAZ Muhajirin - Lembaga Amil Zakat
                  terpercaya yang telah melayani umat sejak berdirinya Masjid Al Muhajirin Rewwin.
                </p>
              </ScrollReveal>
              <ScrollReveal delayMs={300}>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/donasi"
                    className="relative overflow-hidden flex items-center justify-center space-x-2 bg-gradient-to-r from-[#FFB300] to-[#FFC107] hover:from-[#FFA000] hover:to-[#FFB300] text-gray-900 px-8 py-4 rounded-full font-bold shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                  >
                    <Heart className="h-6 w-6" />
                    <span>Tunaikan Zakat Sekarang</span>
                    {shine}
                  </Link>
                  <button
                    onClick={handleWhatsAppClick}
                    className="flex items-center justify-center space-x-2 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border-2 border-white/40 px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <Phone className="h-5 w-5" />
                    <span>Jadwalkan Jemput Zakat</span>
                  </button>
                </div>
              </ScrollReveal>
            </div>
            <div className="hidden lg:flex justify-center">
              <div className="relative animate-mk-float">
                <div className="absolute -inset-4 bg-gradient-to-r from-[#FFB300] to-[#80DEEA] rounded-full opacity-30 blur-3xl"></div>
                <div className="absolute -inset-6 rounded-full border-2 border-dashed border-[#FFB300]/50 animate-mk-spin-slow"></div>
                <div className="absolute -inset-12 rounded-full border border-white/15"></div>
                <div className="relative w-80 h-80 rounded-full overflow-hidden border-8 border-white/20 shadow-2xl">
                  <Image
                    src="/images/Logo-LAZ-Muhajirin.jpg"
                    alt="LAZ Muhajirin"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Wave SVG */}
        <div className="absolute bottom-0 left-0 right-0 leading-[0]">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="block w-full">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Tagline Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-12 h-1 bg-gradient-to-r from-transparent to-[#FFB300] rounded"></div>
              <Shield className="h-8 w-8 text-[#00838F]" />
              <div className="w-12 h-1 bg-gradient-to-l from-transparent to-[#FFB300] rounded"></div>
            </div>
            <p className="text-xl md:text-2xl text-gray-600 italic">
              &quot;Ambillah zakat dari sebagian harta mereka, dengan zakat itu kamu membersihkan
              dan menyucikan mereka...&quot;
            </p>
            <p className="text-[#00838F] font-semibold mt-2">— QS. At-Taubah: 103</p>
          </ScrollReveal>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gradient-to-b from-white to-[#E0F7FA]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div className="inline-flex items-center space-x-2 bg-[#E0F7FA] text-[#00838F] px-4 py-2 rounded-full mb-6">
                <Building2 className="h-5 w-5" />
                <span className="text-sm font-semibold">Tentang Kami</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                LAZ Muhajirin <span className="text-[#00838F]">(LAZMU)</span>
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                LAZ Muhajirin adalah Lembaga Amil Zakat yang beroperasi di bawah naungan
                Yayasan Al Muhajirin Rewwin, Sidoarjo. Sebagai mitra resmi LAZNAS Dewan Da&apos;wah
                Islamiyah Indonesia Provinsi Jawa Timur, LAZMU berkomitmen menghimpun dan
                menyalurkan dana Zakat, Infaq, Sedekah, dan Wakaf (ZISWAF) secara amanah,
                profesional, dan transparan.
              </p>
              <div className="space-y-3 mb-8">
                <div className="flex items-center space-x-3">
                  <CheckCircle2 className="h-5 w-5 text-[#4CAF50]" />
                  <span className="text-gray-700">SK NO.001/S.K PENGURUS/MPZ/IX/1446H/2025M</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle2 className="h-5 w-5 text-[#4CAF50]" />
                  <span className="text-gray-700">Mitra LAZNAS Dewan Da&apos;wah Jawa Timur</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle2 className="h-5 w-5 text-[#4CAF50]" />
                  <span className="text-gray-700">Beroperasi sesuai regulasi BAZNAS</span>
                </div>
              </div>
              <Link
                href="/tentang-kami"
                className="inline-flex items-center space-x-2 text-[#00838F] font-semibold hover:text-[#006064] transition-colors"
              >
                <span>Selengkapnya</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </ScrollReveal>
            <div className="grid grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <ScrollReveal key={index} delayMs={index * 100} className="h-full">
                  <SpotlightCard className="h-full p-6 bg-white border-transparent shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                    <div className="w-14 h-14 bg-gradient-to-br from-[#00BCD4] to-[#006064] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <feature.icon className="h-7 w-7 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </SpotlightCard>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="relative overflow-hidden py-20 bg-[#E0F7FA]">
        <div className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-[#00BCD4]/20 blur-3xl animate-mk-drift" aria-hidden></div>
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-white text-[#00838F] px-4 py-2 rounded-full mb-6 shadow-sm">
              <Heart className="h-5 w-5" />
              <span className="text-sm font-semibold">Program Unggulan 2025</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Program <span className="text-[#00838F]">Kami</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Berbagai program sosial dan kemanusiaan yang kami selenggarakan untuk membantu
              sesama dan meningkatkan kesejahteraan umat.
            </p>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map((program, index) => (
              <ScrollReveal key={index} delayMs={index * 100} className="h-full">
                <SpotlightCard className="h-full p-0 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2">
                  <div className={`h-2 ${program.color}`}></div>
                  <div className="p-6">
                    <div className={`w-16 h-16 ${program.color} rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                      <program.icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{program.title}</h3>
                    <p className="text-gray-600 text-sm mb-4">{program.description}</p>
                    <div className="pt-4 border-t border-gray-100">
                      <span className="text-sm font-semibold text-[#00838F]">{program.target}</span>
                    </div>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/program"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#00BCD4] to-[#006064] text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <span>Lihat Semua Program</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Donation Methods Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-[#FFF8E1] text-[#FF8F00] px-4 py-2 rounded-full mb-6">
              <Heart className="h-5 w-5" />
              <span className="text-sm font-semibold">Cara Berdonasi</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Salurkan <span className="text-[#FFB300]">Donasi Anda</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Berbagai kemudahan untuk menyalurkan zakat, infaq, sedekah, dan wakaf Anda.
            </p>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {donationMethods.map((method, index) => (
              <ScrollReveal key={index} delayMs={index * 120} className="h-full">
                <div className="h-full bg-gradient-to-br from-[#E0F7FA] to-[#B2EBF2] p-8 rounded-2xl text-center hover:shadow-xl transition-all duration-300 group hover:-translate-y-2">
                  <div className="w-20 h-20 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                    <method.icon className="h-10 w-10 text-[#00838F]" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{method.title}</h3>
                  <p className="text-gray-600 mb-2">{method.description}</p>
                  <p className="text-2xl font-bold text-[#006064]">{method.detail}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal className="relative overflow-hidden mt-12 bg-gradient-to-r from-[#006064] to-[#00838F] rounded-2xl p-8 max-w-4xl mx-auto shadow-xl">
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#FFB300]/20 blur-3xl animate-mk-drift" aria-hidden></div>
            <div className="relative grid md:grid-cols-3 gap-6 text-center text-white">
              <div>
                <p className="text-[#B2EBF2] text-sm mb-1">Zakat, Infaq, Sedekah</p>
                <p className="font-bold">Bank Muamalat</p>
                <p className="text-2xl font-mono text-[#FFD54F]">707.000.7500</p>
              </div>
              <div>
                <p className="text-[#B2EBF2] text-sm mb-1">Wakaf</p>
                <p className="font-bold">Bank Muamalat</p>
                <p className="text-2xl font-mono text-[#FFD54F]">707.000.7498</p>
              </div>
              <div>
                <p className="text-[#B2EBF2] text-sm mb-1">Zakat Maal</p>
                <p className="font-bold">Bank Muamalat</p>
                <p className="text-2xl font-mono text-[#FFD54F]">707.000.7499</p>
              </div>
            </div>
            <p className="relative text-center text-[#B2EBF2] mt-4">a.n. LAZ Muhajirin Rewwin</p>
          </ScrollReveal>
          <div className="text-center mt-10">
            <Link
              href="/donasi"
              className="relative overflow-hidden inline-flex items-center space-x-2 bg-gradient-to-r from-[#FFB300] to-[#FFC107] text-gray-900 px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <Heart className="h-5 w-5" />
              <span>Donasi Sekarang</span>
              <ArrowRight className="h-5 w-5" />
              {shine}
            </Link>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="relative overflow-hidden py-24 bg-gradient-to-br from-[#004D40] via-[#006064] to-[#00838F]">
        <div className="pointer-events-none absolute -left-16 top-0 h-72 w-72 rounded-full bg-[#00BCD4]/25 blur-3xl animate-mk-drift" aria-hidden></div>
        <div className="pointer-events-none absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-[#FFB300]/20 blur-3xl animate-mk-drift" style={{ animationDelay: '-6s' }} aria-hidden></div>
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-3xl mx-auto text-center">
            <Quote className="h-12 w-12 text-[#FFB300] mx-auto mb-6 animate-mk-float" />
            <blockquote className="text-2xl md:text-3xl font-medium text-white italic mb-6">
              &quot;Jadikan Harta Anda Berkah. Tunaikan kewajiban zakat Anda sekarang.
              Setiap rupiah yang Anda salurkan akan menjadi berkah bagi sesama.&quot;
            </blockquote>
            <div className="w-24 h-1 bg-[#FFB300] mx-auto mb-6 rounded"></div>
            <p className="text-[#B2EBF2] text-lg">
              LAZ Muhajirin - Amanah dalam Mengelola, Profesional dalam Menyalurkan
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-white to-[#E0F7FA]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Jadilah Bagian dari <span className="text-[#00838F]">Kebaikan</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Mari bergabung menjadi donatur tetap LAZ Muhajirin Rewwin. Dengan menjadi donatur tetap,
              Anda membantu keberlanjutan program-program sosial kami dan menjadi bagian dari gerakan kepedulian umat.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleWhatsAppClick}
                className="relative overflow-hidden flex items-center justify-center space-x-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Hubungi via WhatsApp</span>
                {shine}
              </button>
              <Link
                href="/donasi"
                className="flex items-center justify-center space-x-2 bg-gradient-to-r from-[#00BCD4] to-[#006064] text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>Daftar Donatur Tetap</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="relative overflow-hidden py-12 bg-gradient-to-r from-red-500 to-red-600 text-white">
        <div className="pointer-events-none absolute -left-10 -top-10 h-44 w-44 rounded-full bg-white/10 blur-2xl animate-mk-drift" aria-hidden></div>
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center animate-pulse">
                  <Ambulance className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Ambulance Gratis 24 Jam</h3>
                  <p className="text-red-100">Layanan darurat untuk masyarakat</p>
                </div>
              </div>
              <a
                href="tel:081554444576"
                className="flex items-center space-x-2 bg-white text-red-600 px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
              >
                <Phone className="h-5 w-5" />
                <span>081-55-4444-576</span>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
