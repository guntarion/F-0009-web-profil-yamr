// src/app/units/masjid/page.tsx
'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ScrollReveal, SpotlightCard, CountUp } from '@/components/motion';
import {
  BookOpen,
  Heart,
  Users,
  Clock,
  Calendar,
  MapPin,
  ArrowRight,
  MessageCircle,
  Star,
  CheckCircle,
  Newspaper,
  HandHeart,
  Copy,
  Check,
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

const GRADIENT_HEADING = 'bg-gradient-to-r from-[#006064] via-[#00838F] to-[#00BCD4] bg-clip-text text-transparent';

export default function MasjidPage() {
  const [copied, setCopied] = React.useState(false);

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/6282126380665?text=Assalamualaikum,%20saya%20ingin%20bertanya%20tentang%20Masjid%20Al%20Muhajirin%20Rewwin', '_blank');
  };

  const handleCopyRekening = () => {
    navigator.clipboard.writeText('7195656578');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const kajianSchedule = [
    {
      day: 'Sabtu',
      time: "Ba'da Subuh",
      title: 'Kitab Riyadhus Shalihin',
      ustadz: 'Ust. H. Ma\'ruf Nur Salam, LC.',
      color: 'from-[#00BCD4] to-[#006064]',
    },
    {
      day: 'Ahad',
      time: "Ba'da Subuh",
      title: 'Aqidah',
      ustadz: 'Ust. H. M. Nur Yasin Zain, LC.',
      color: 'from-[#4CAF50] to-[#2E7D32]',
    },
    {
      day: 'Ahad',
      time: "Ba'da Maghrib",
      title: 'TARJIM (Belajar Menterjemahkan Al-Qur\'an)',
      ustadz: 'Ust. H. M. Sya\'roni, M.Pd.I.',
      color: 'from-[#9C27B0] to-[#6A1B9A]',
    },
    {
      day: 'Selasa',
      time: "Ba'da Maghrib",
      title: 'TAHSIN (Belajar Memperbaiki Bacaan Al-Qur\'an)',
      ustadz: 'Ust. M. Ramdhani, SP. MM.',
      color: 'from-[#FF9800] to-[#E65100]',
    },
    {
      day: 'Rabu',
      time: "Ba'da Maghrib",
      title: 'Tadabbur Al-Qur\'an',
      ustadz: 'Ust. H. Nur Halim, M.Pd.',
      color: 'from-[#00BCD4] to-[#006064]',
    },
    {
      day: 'Kamis',
      time: "Ba'da Subuh",
      title: 'Kajian Tematik',
      ustadz: 'Ust. H. Asmara Tambunan',
      color: 'from-[#4CAF50] to-[#2E7D32]',
    },
  ];

  const features = [
    {
      icon: BookOpen,
      title: 'Kajian Rutin',
      description: 'Kajian harian dengan berbagai tema, dari tahsin hingga tafsir Al-Qur\'an.',
    },
    {
      icon: Users,
      title: 'Sholat Berjamaah',
      description: 'Lima waktu sholat berjamaah dengan imam yang fasih dan khusyuk.',
    },
    {
      icon: HandHeart,
      title: 'Jumat Berkah',
      description: 'Program pembagian nasi bungkus setiap Jumat untuk jamaah dan masyarakat.',
    },
    {
      icon: Heart,
      title: 'Poliklinik Gratis',
      description: 'Layanan kesehatan gratis setiap Selasa dan Jumat pukul 09.00 WIB.',
    },
    {
      icon: Calendar,
      title: 'Program PHBI',
      description: 'Peringatan Hari Besar Islam: Isra Mi\'raj, Ramadhan, Idul Adha, Maulid Nabi.',
    },
    {
      icon: Star,
      title: 'Pembinaan Muallaf',
      description: 'Ikrar masuk Islam dan pembinaan berkelanjutan bagi muallaf.',
    },
  ];

  const stats = [
    { value: 5, suffix: 'x', label: 'Sholat Berjamaah' },
    { value: 6, suffix: '+', label: 'Kajian Rutin/Minggu' },
    { value: 250, suffix: '+', label: 'Jamaah Aktif' },
    { value: 24, suffix: '', label: 'Jam Buka Masjid' },
  ];

  const galleryImages = [
    { src: '/images/masjid/tahsin.jpeg', alt: 'Kajian Tahsin' },
    { src: '/images/masjid/lomba-adzan.jpg', alt: 'Lomba Adzan' },
    { src: '/images/masjid/pelatihan-kaligrafi.jpeg', alt: 'Pelatihan Kaligrafi' },
    { src: '/images/masjid/almuhajirin-berkisah.jpg', alt: 'Al Muhajirin Berkisah' },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center bg-gradient-to-br from-[#004D52] via-[#006064] to-[#00838F] pt-16 pb-28 md:pb-32">
        {/* Latar: pola titik + blob melayang + cincin berputar */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.18) 1px, transparent 0)',
              backgroundSize: '28px 28px',
            }}
          />
          <div className="absolute -top-24 -left-24 w-[380px] h-[380px] rounded-full blur-3xl bg-[#00BCD4]/30 animate-mk-drift" />
          <div className="absolute top-1/3 -right-24 w-[320px] h-[320px] rounded-full blur-3xl bg-[#C9A24B]/20 animate-mk-drift" style={{ animationDelay: '-7s' }} />
          <div className="absolute bottom-0 left-1/3 w-[300px] h-[300px] rounded-full blur-3xl bg-[#00BCD4]/20 animate-mk-drift" style={{ animationDelay: '-12s' }} />
          <div className="absolute top-20 left-10 w-64 h-64 border border-white/15 rounded-full animate-mk-spin-slow border-dashed hidden sm:block"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 border border-white/15 rounded-full animate-mk-spin-slow hidden md:block"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/10 rounded-full hidden lg:block"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <ScrollReveal>
                <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-4 py-2 rounded-full mb-6">
                  <MapPin className="h-5 w-5 text-[#E6C877]" />
                  <span className="text-sm font-medium">Rewwin, Waru, Sidoarjo</span>
                </div>
              </ScrollReveal>

              <ScrollReveal delayMs={100}>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                  Masjid Al Muhajirin
                  <span className="block bg-gradient-to-r from-[#80DEEA] via-white to-[#E6C877] bg-clip-text text-transparent">Rewwin</span>
                </h1>
              </ScrollReveal>

              <ScrollReveal delayMs={200}>
                <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
                  Memakmurkan masjid melalui <strong>kajian rutin</strong>, <strong>program dakwah</strong>,
                  dan <strong>pelayanan umat</strong>. Bersama membangun jamaah yang beriman, berilmu, dan beramal shalih.
                </p>
              </ScrollReveal>

              <ScrollReveal delayMs={300}>
                <div className="flex flex-col sm:flex-row gap-4">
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
                    className="group flex items-center justify-center space-x-2 bg-white hover:bg-gray-100 text-[#006064] px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <span>Jadwal Kajian</span>
                    <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </ScrollReveal>

              {/* Stats Row */}
              <ScrollReveal delayMs={400}>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-white/20">
                  {stats.map((stat, index) => (
                    <div key={index} className="text-center rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm py-3 px-2">
                      <div className="text-3xl md:text-4xl font-bold text-[#80DEEA]">
                        <CountUp value={stat.value} suffix={stat.suffix} />
                      </div>
                      <div className="text-sm text-white/80">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>

            <ScrollReveal delayMs={250} y={30}>
              <div className="relative hidden lg:block">
                {/* Cincin emas di belakang foto */}
                <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[#C9A24B]/50 via-transparent to-[#00BCD4]/40 blur-sm" aria-hidden />
                <div className="relative w-full h-[500px] rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/30">
                  <Image
                    src="/images/masjid/tahsin.jpeg"
                    alt="Masjid Al Muhajirin"
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#006064]/70 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <p className="text-lg font-semibold">Kajian Tahsin</p>
                    <p className="text-sm text-white/80">Belajar memperbaiki bacaan Al-Qur&apos;an</p>
                  </div>
                </div>
                {/* Logo melayang */}
                <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white shadow-xl flex items-center justify-center animate-mk-float" style={{ animationDelay: '-3s' }}>
                  <Image src="/images/Logo-Circle-YAMR.png" alt="Logo Yayasan Al Muhajirin" width={72} height={72} className="object-contain" />
                </div>
                {/* Floating Card */}
                <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 max-w-[200px] animate-mk-float">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#00BCD4] to-[#006064] rounded-xl flex items-center justify-center">
                      <Clock className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Buka 24 Jam</p>
                      <p className="text-xs text-gray-500">Untuk Ibadah</p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 text-white" aria-hidden>
          <WaveDivider />
        </div>
      </section>

      {/* Quick Info Bar */}
      <section className="relative z-20 -mt-14 md:-mt-16 pb-4">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="max-w-4xl mx-auto rounded-2xl bg-white shadow-xl border border-[#B2EBF2] px-6 py-5">
              <div className="flex flex-col md:flex-row flex-wrap justify-center items-center gap-4 md:gap-6 text-[#006064]">
                <div className="flex items-center space-x-2">
                  <span className="w-9 h-9 rounded-full bg-[#00BCD4]/15 flex items-center justify-center shrink-0">
                    <Clock className="h-5 w-5" />
                  </span>
                  <span className="font-medium">Poliklinik Gratis: Selasa & Jumat, 09.00 WIB</span>
                </div>
                <div className="hidden md:block w-px h-8 bg-[#C9A24B]/50"></div>
                <div className="flex items-center space-x-2">
                  <span className="w-9 h-9 rounded-full bg-[#C9A24B]/15 flex items-center justify-center shrink-0">
                    <HandHeart className="h-5 w-5" />
                  </span>
                  <span className="font-medium">Jumat Berkah: Pembagian Nasi Bungkus</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* About Section */}
      <section className="relative py-20 bg-white overflow-hidden">
        <div className="absolute -top-20 -right-24 w-[360px] h-[360px] rounded-full blur-3xl bg-[#00BCD4]/10 pointer-events-none" aria-hidden />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <ScrollReveal>
                <div className="inline-flex items-center space-x-2 bg-[#00BCD4]/10 text-[#006064] px-4 py-2 rounded-full mb-6">
                  <Heart className="h-5 w-5" />
                  <span className="text-sm font-medium">Tentang Ketakmiran</span>
                </div>

                <h2 className={`text-3xl md:text-4xl font-bold mb-6 pb-1 ${GRADIENT_HEADING}`}>
                  Memakmurkan Masjid, Membangun Umat
                </h2>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  Unit Ketakmiran Masjid Al Muhajirin menjalankan dua fungsi utama:
                  <strong> Idharah (manajemen)</strong> untuk pengelolaan sehari-hari masjid, dan
                  <strong> Imarah (memakmurkan)</strong> untuk menyusun dan melaksanakan berbagai program keagamaan.
                </p>

                <p className="text-gray-600 mb-8 leading-relaxed">
                  Kami berkomitmen membentuk komunitas masjid yang solid melalui kegiatan yang
                  meningkatkan kebersamaan dan ukhuwah islamiyah.
                </p>
              </ScrollReveal>

              <div className="space-y-4">
                {[
                  'Kajian rutin harian dengan ustadz berpengalaman',
                  'Sholat berjamaah 5 waktu dengan imam yang fasih',
                  'Program Jumat Berkah untuk masyarakat',
                  'Layanan poliklinik gratis',
                  'Pembinaan muallaf dan penghijrah',
                ].map((item, index) => (
                  <ScrollReveal key={index} delayMs={index * 80} y={12}>
                    <div className="flex items-center space-x-3 rounded-xl px-3 py-2 hover:bg-[#00BCD4]/5 transition-colors">
                      <CheckCircle className="h-5 w-5 text-[#4CAF50] shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              <ScrollReveal delayMs={200}>
                <Link
                  href="/tentang-kami"
                  className="group inline-flex items-center space-x-2 mt-8 text-[#00838F] hover:text-[#006064] font-semibold transition-colors"
                >
                  <span>Pelajari Lebih Lanjut</span>
                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </ScrollReveal>
            </div>

            <ScrollReveal delayMs={150} y={30}>
              <div className="relative">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="relative h-48 rounded-2xl overflow-hidden shadow-lg group">
                      <Image
                        src="/images/masjid/tadarus-senin.jpeg"
                        alt="Tadarus"
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg group">
                      <Image
                        src="/images/masjid/almuhajirin-berkisah.jpg"
                        alt="Al Muhajirin Berkisah"
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </div>
                  <div className="space-y-4 pt-8">
                    <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg group">
                      <Image
                        src="/images/masjid/pelatihan-kaligrafi.jpeg"
                        alt="Pelatihan Kaligrafi"
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="relative h-48 rounded-2xl overflow-hidden shadow-lg group">
                      <Image
                        src="/images/masjid/lomba-adzan.jpg"
                        alt="Lomba Adzan"
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </div>
                </div>

                {/* Decorative Element */}
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-[#00BCD4] to-[#006064] rounded-2xl -z-10 animate-mk-float"></div>
                <div className="absolute -top-5 -left-5 w-20 h-20 rounded-full border-2 border-[#C9A24B]/60 -z-10 animate-mk-float" style={{ animationDelay: '-2s' }}></div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Kajian Schedule Section */}
      <section className="relative bg-white">
        <div className="text-gray-50" aria-hidden>
          <WaveDivider className="!h-8 md:!h-12" />
        </div>
        <div className="bg-gradient-to-b from-gray-50 to-[#E0F7FA]/60 -mt-px">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-4">
          <ScrollReveal>
            <div className="text-center mb-12">
              <div className="inline-flex items-center space-x-2 bg-[#00BCD4]/10 text-[#006064] px-4 py-2 rounded-full mb-6">
                <BookOpen className="h-5 w-5" />
                <span className="text-sm font-medium">Jadwal Kajian</span>
              </div>
              <h2 className={`text-3xl md:text-4xl font-bold mb-4 pb-1 ${GRADIENT_HEADING}`}>
                Kajian Rutin Mingguan
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Hadirilah kajian rutin untuk menambah ilmu dan mendekatkan diri kepada Allah SWT
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {kajianSchedule.map((kajian, index) => (
              <ScrollReveal key={index} delayMs={(index % 3) * 100} className="h-full">
                <SpotlightCard className="h-full p-0 bg-white shadow-lg group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-white">
                  <div className={`h-2 bg-gradient-to-r ${kajian.color}`}></div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4 gap-2">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold text-white bg-gradient-to-r ${kajian.color}`}>
                        {kajian.day}
                      </span>
                      <span className="text-sm text-gray-500 flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {kajian.time}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{kajian.title}</h3>
                    <p className="text-gray-600 text-sm flex items-center">
                      <Users className="h-4 w-4 mr-2 text-[#00838F] shrink-0" />
                      {kajian.ustadz}
                    </p>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="text-center mt-10">
              <Link
                href="/kajian"
                className="group relative overflow-hidden inline-flex items-center space-x-2 bg-gradient-to-r from-[#00BCD4] to-[#006064] hover:from-[#006064] hover:to-[#00BCD4] text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <span>Lihat Detail Kajian</span>
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                <span aria-hidden className="pointer-events-none absolute inset-y-0 w-14 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-mk-shine" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-20 bg-white overflow-hidden">
        <div className="absolute -bottom-24 -left-24 w-[340px] h-[340px] rounded-full blur-3xl bg-[#C9A24B]/10 pointer-events-none" aria-hidden />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal>
            <div className="text-center mb-12">
              <div className="inline-flex items-center space-x-2 bg-[#4CAF50]/10 text-[#2E7D32] px-4 py-2 rounded-full mb-6">
                <Star className="h-5 w-5" />
                <span className="text-sm font-medium">Program Unggulan</span>
              </div>
              <h2 className={`text-3xl md:text-4xl font-bold mb-4 pb-1 ${GRADIENT_HEADING}`}>
                Layanan & Program Masjid
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Berbagai program dan layanan untuk memakmurkan masjid dan melayani umat
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <ScrollReveal key={index} delayMs={(index % 3) * 100} className="h-full">
                <SpotlightCard className="h-full p-6 group border-gray-100 hover:border-[#00BCD4]/40 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-[#00BCD4]/10 to-[#006064]/10 flex items-center justify-center mb-4 group-hover:from-[#00BCD4] group-hover:to-[#006064] group-hover:rotate-6 transition-all duration-300">
                    <feature.icon className="h-6 w-6 text-[#00838F] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <section className="relative py-20 bg-gradient-to-br from-[#004D52] via-[#006064] to-[#00838F] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)',
              backgroundSize: '28px 28px',
            }}
          />
          <div className="absolute -top-20 -left-20 w-[340px] h-[340px] rounded-full blur-3xl bg-[#00BCD4]/25 animate-mk-drift" />
          <div className="absolute -bottom-24 -right-16 w-[320px] h-[320px] rounded-full blur-3xl bg-[#C9A24B]/20 animate-mk-drift" style={{ animationDelay: '-8s' }} />
          <div className="absolute top-10 right-10 w-56 h-56 border border-white/10 rounded-full animate-mk-spin-slow hidden md:block" />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <ScrollReveal>
                <div className="text-white">
                  <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-4 py-2 rounded-full mb-6">
                    <HandHeart className="h-5 w-5 text-[#E6C877]" />
                    <span className="text-sm font-medium">Infaq & Donasi</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Mari Berinfaq untuk Kemakmuran Masjid
                  </h2>
                  <p className="text-[#B2EBF2] mb-6">
                    Setiap infaq Anda akan digunakan untuk operasional masjid, program kajian,
                    dan berbagai kegiatan sosial untuk umat.
                  </p>
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={handleWhatsAppClick}
                      className="relative overflow-hidden bg-[#25D366] hover:bg-[#128C7E] text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all flex items-center space-x-2"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Konfirmasi Infaq</span>
                      <span aria-hidden className="pointer-events-none absolute inset-y-0 w-14 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-mk-shine" />
                    </button>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delayMs={150} y={28}>
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-2xl">
                  <p className="text-white/80 text-sm mb-2">Transfer ke:</p>
                  <div className="bg-white rounded-xl p-4 mb-4 border-t-4 border-[#C9A24B]">
                    <div className="flex items-center justify-between mb-2">
                      <Image
                        src="/images/Logo-Yayasan-AlMuhajirin.png"
                        alt="BSI"
                        width={60}
                        height={30}
                        className="object-contain"
                      />
                      <span className="text-sm text-gray-500">Bank BSI</span>
                    </div>
                    <p className="text-2xl font-bold text-[#006064]">719.5656.578</p>
                    <p className="text-sm text-gray-600">a/n. Infaq Masjid Al-Muhajirin Rewwin</p>
                  </div>
                  <button
                    onClick={handleCopyRekening}
                    className="w-full bg-white/10 hover:bg-white/20 border border-white/20 text-white py-3 rounded-xl font-medium transition-colors flex items-center justify-center space-x-2"
                  >
                    {copied ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
                    <span>{copied ? 'Nomor Rekening Tersalin!' : 'Salin Nomor Rekening'}</span>
                  </button>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Preview Section */}
      <section className="relative py-20 bg-white overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <div className="inline-flex items-center space-x-2 bg-[#FFB300]/10 text-[#FF8F00] px-4 py-2 rounded-full mb-6">
                <Star className="h-5 w-5" />
                <span className="text-sm font-medium">Galeri</span>
              </div>
              <h2 className={`text-3xl md:text-4xl font-bold mb-4 pb-1 ${GRADIENT_HEADING}`}>
                Dokumentasi Kegiatan
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Momen-momen berharga dari berbagai kegiatan masjid
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <ScrollReveal key={index} delayMs={index * 90}>
                <div
                  className={`relative aspect-square rounded-2xl overflow-hidden group cursor-pointer shadow-md hover:shadow-xl transition-shadow duration-300 ${index % 2 === 1 ? 'md:translate-y-6' : ''}`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <p className="text-white font-medium">{image.alt}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="text-center mt-16">
              <Link
                href="/galeri"
                className="group relative overflow-hidden inline-flex items-center space-x-2 bg-gradient-to-r from-[#00BCD4] to-[#006064] hover:from-[#006064] hover:to-[#00BCD4] text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <span>Lihat Semua Galeri</span>
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                <span aria-hidden className="pointer-events-none absolute inset-y-0 w-14 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-mk-shine" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Articles Preview Section */}
      <section className="relative py-20 bg-gradient-to-b from-gray-50 to-[#E0F7FA]/50 overflow-hidden">
        <Newspaper className="absolute top-8 right-[8%] h-28 w-28 text-[#00BCD4]/10 animate-mk-float pointer-events-none hidden md:block" aria-hidden />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal>
            <div className="text-center mb-12">
              <div className="inline-flex items-center space-x-2 bg-[#00BCD4]/10 text-[#006064] px-4 py-2 rounded-full mb-6">
                <Newspaper className="h-5 w-5" />
                <span className="text-sm font-medium">Artikel & Berita</span>
              </div>
              <h2 className={`text-3xl md:text-4xl font-bold mb-4 pb-1 ${GRADIENT_HEADING}`}>
                Informasi Terkini
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Berita dan artikel seputar kegiatan masjid
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={100}>
            <div className="text-center">
              <Link
                href="/artikel"
                className="group relative overflow-hidden inline-flex items-center space-x-2 bg-gradient-to-r from-[#00BCD4] to-[#006064] hover:from-[#006064] hover:to-[#00BCD4] text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <span>Lihat Semua Artikel</span>
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                <span aria-hidden className="pointer-events-none absolute inset-y-0 w-14 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-mk-shine" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="relative max-w-5xl mx-auto overflow-hidden rounded-3xl bg-gradient-to-br from-[#004D52] via-[#006064] to-[#00838F] px-6 py-14 md:px-12 md:py-16 shadow-2xl">
              <div className="absolute inset-0 pointer-events-none" aria-hidden>
                <div className="absolute -top-20 -left-16 w-[300px] h-[300px] rounded-full blur-3xl bg-[#00BCD4]/30 animate-mk-drift" />
                <div className="absolute -bottom-24 -right-16 w-[300px] h-[300px] rounded-full blur-3xl bg-[#C9A24B]/25 animate-mk-drift" style={{ animationDelay: '-9s' }} />
                <div className="absolute top-6 right-8 w-40 h-40 border border-white/15 rounded-full animate-mk-spin-slow hidden sm:block" />
              </div>
              <div className="relative z-10 max-w-3xl mx-auto text-center">
                <div className="mx-auto mb-6 h-1 w-16 rounded-full bg-[#C9A24B]"></div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  Mari Bersama Memakmurkan Masjid
                </h2>
                <p className="text-lg text-[#B2EBF2] mb-8">
                  Setiap langkah ke masjid adalah pahala. Hadirilah kajian rutin,
                  sholat berjamaah, dan jadilah bagian dari jamaah yang aktif.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={handleWhatsAppClick}
                    className="relative overflow-hidden flex items-center justify-center space-x-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <MessageCircle className="h-5 w-5" />
                    <span>Hubungi via WhatsApp</span>
                    <span aria-hidden className="pointer-events-none absolute inset-y-0 w-14 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-mk-shine" />
                  </button>
                  <Link
                    href="/kontak"
                    className="group flex items-center justify-center space-x-2 bg-white hover:bg-gray-100 text-[#006064] px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <span>Lokasi & Kontak</span>
                    <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
