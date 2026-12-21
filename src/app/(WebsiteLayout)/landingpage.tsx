// src/app/(WebsiteLayout)/landingpage.tsx
'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Building2,
  Users,
  Heart,
  GraduationCap,
  Baby,
  HandHeart,
  ArrowRight,
  MessageCircle,
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  Landmark,
  Eye,
  Briefcase,
  Award,
} from 'lucide-react';
import { ScrollReveal, SpotlightCard, CountUp } from '@/components/motion';

export default function LandingPage() {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/6282126380665?text=Assalamualaikum,%20saya%20ingin%20bertanya%20tentang%20Yayasan%20Al%20Muhajirin%20Rewwin', '_blank');
  };

  const featuredUnits = [
    {
      icon: Building2,
      title: 'Masjid Al Muhajirin',
      subtitle: 'Unit Ketakmiran',
      description: 'Memakmurkan masjid melalui kajian rutin, program dakwah, dan pelayanan umat. Buka 24 jam dengan 6+ kajian per minggu.',
      features: ['Kajian Rutin', 'Sholat Berjamaah', 'Jumat Berkah', 'Poliklinik Gratis'],
      color: 'from-[#00BCD4] to-[#006064]',
      bgColor: 'bg-[#00BCD4]/10',
      href: 'https://masjid.muhajirinrewwin.or.id',
      contact: '0821-2638-0665',
    },
    {
      icon: Baby,
      title: 'Daycare Al Muhajirin',
      subtitle: 'Tempat Penitipan Anak',
      description: 'Pengasuhan penuh kasih sayang dengan nilai Islami untuk anak usia 3 bulan - 6 tahun. Fasilitas lengkap & tim berpengalaman.',
      features: ['Fullday Care', 'After School', 'Harian', 'Program Islami'],
      color: 'from-[#4CAF50] to-[#2E7D32]',
      bgColor: 'bg-[#4CAF50]/10',
      href: 'https://daycare.muhajirinrewwin.or.id',
      contact: '0813-1466-1918',
    },
    {
      icon: GraduationCap,
      title: 'KBTK Al Muhajirin',
      subtitle: 'Kelompok Bermain & TK',
      description: 'Pendidikan anak usia dini dengan metode BCCT & Montessori Islami. 15+ tahun pengalaman membimbing generasi berakhlak.',
      features: ['Kelompok Bermain', 'TK A & TK B', 'Hafalan Juz 30', '7 Sentra'],
      color: 'from-[#9C27B0] to-[#6A1B9A]',
      bgColor: 'bg-[#9C27B0]/10',
      href: 'https://kbtk.muhajirinrewwin.or.id',
      contact: '+62 812-9235-9103',
    },
    {
      icon: HandHeart,
      title: 'LAZMU',
      subtitle: 'Lembaga Amil Zakat',
      description: 'Pengelolaan zakat, infaq, dan sedekah yang amanah untuk kesejahteraan umat dan program pemberdayaan mustahik.',
      features: ['Zakat', 'Infaq', 'Sedekah', 'Pemberdayaan'],
      color: 'from-[#FFB300] to-[#FF8F00]',
      bgColor: 'bg-[#FFB300]/10',
      href: 'https://lazmu.muhajirinrewwin.or.id',
      contact: '0821-2638-0665',
    },
  ];

  // Struktur periode 2027-2031 (bagan organisasi 17 Desember 2026)
  const organs = [
    {
      icon: Landmark,
      name: 'Pembina',
      description: 'Mengangkat dan memberhentikan Pengurus dan Pengawas, mengesahkan program kerja dan RAPB tahunan, serta menetapkan kebijakan umum yayasan.',
    },
    {
      icon: Eye,
      name: 'Pengawas',
      description: 'Mengawasi dan menasihati Pengurus, memeriksa pembukuan, serta mengevaluasi program dan melaporkannya kepada Pembina.',
    },
    {
      icon: Briefcase,
      name: 'Pengurus',
      description: 'Dipimpin Ketua Pengurus bersama Bendahara dan Sekretaris, menjalankan program yayasan melalui tiga bidang dan unit-unit kesekretariatan.',
    },
    {
      icon: Award,
      name: 'Badan Wakaf',
      description: 'Badan baru pada periode 2027–2031 yang menangani perwakafan yayasan.',
    },
  ];

  const bidangList = [
    {
      icon: Building2,
      name: 'Bidang Keagamaan',
      color: 'bg-[#00BCD4]',
      units: ['Ketakmiran Masjid', 'Remas / Amal', 'Kemuslimahan', 'KBIH'],
    },
    {
      icon: GraduationCap,
      name: 'Bidang Pendidikan',
      color: 'bg-[#4CAF50]',
      units: ['KB (Kelompok Bermain)', 'TK', 'Daycare', 'TPQ'],
    },
    {
      icon: HandHeart,
      name: 'Bidang Kemanusiaan dan Sosial',
      color: 'bg-[#FFB300]',
      units: ['LAZ Muhajirin', 'Ambulans', 'Perawatan Jenazah', 'Poliklinik'],
    },
    {
      icon: Users,
      name: 'Kesekretariatan dan Umum',
      color: 'bg-[#9C27B0]',
      units: [
        'Penjamin Mutu dan HRD',
        'Maintenance',
        'Teknik Pembangunan',
        'Usaha',
        'Pengadaan',
        'Humas dan Publikasi Medsos',
        'Kebersihan dan Keamanan',
      ],
    },
  ];

  // Ringkasan kepengurusan 2022-2026 (LPJ 2022-2026, angka menurut laporan unit)
  const highlights = [
    { value: '243', label: 'anak mengikuti Khitan Ceria (2023–2026)' },
    { value: '4', label: 'penggalangan donasi bencana oleh LAZ (Cianjur, Turki, Semeru, NTT)' },
    { value: '45', label: 'santri TPQ pada 2025/2026, naik dari 30 pada 2022/2023' },
    { value: '36', label: 'edisi Buletin Shuhufi (April 2022–Juni 2025)' },
    { value: '89', label: 'dokumen Pedoman Tata Kelola dan SOP' },
    { value: '2022', label: 'tahun Daycare Al Muhajirin Rewwin dibuka resmi (1 Desember)' },
  ];

  const achievements = [
    'KBTK Al Zaitun resmi berganti nama menjadi KBTK Al Muhajirin Rewwin, menyatukan identitas sekolah dengan yayasan dan Daycare.',
    'Daycare Al Muhajirin Rewwin berdiri pada 2022 dan menjadi jalur masuk dua arah dengan KBTK.',
    'Status hukum wakaf diperkuat melalui Akta Ikrar Wakaf dan pelatihan sertifikasi nazhir.',
    'Layanan baru: Poli Gigi (2026), Khitan Ceria, senam air lansia, serta Run-Madan dan futsal antar masjid menyambut Ramadhan 2026.',
    'Pencatatan Qurban didigitalkan dari penyembelihan sampai pelaporan, dan situs unit KBTK, Daycare, dan Ketakmiran tayang.',
    'Cara kerja dirapikan lewat Pedoman Tata Kelola, SOP, dan perjanjian kerja tertulis.',
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-[#006064] via-[#00838F] to-[#00BCD4]">
        {/* Decorative Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-64 h-64 border-2 border-white rounded-full animate-mk-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 border-2 border-white rounded-full animate-mk-float [animation-delay:-3s]"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white rounded-full"></div>
        </div>
        {/* Cahaya melayang */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -left-16 w-[420px] h-[420px] rounded-full bg-[#00BCD4]/30 blur-3xl animate-mk-drift"></div>
          <div className="absolute bottom-[-80px] right-[8%] w-[380px] h-[380px] rounded-full bg-[#C9A24B]/25 blur-3xl animate-mk-drift [animation-delay:-8s]"></div>
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/10 to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal y={24}>
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full mb-6 border border-white/20">
                <MapPin className="h-5 w-5" />
                <span className="text-sm font-medium">Rewwin, Waru, Sidoarjo</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Yayasan
                <span className="block bg-gradient-to-r from-[#80DEEA] via-white to-[#E6C77A] bg-clip-text text-transparent">Al Muhajirin</span>
                <span className="text-3xl md:text-4xl font-normal">Rewwin</span>
              </h1>

              <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
                Lembaga sosial keagamaan yang menaungi berbagai unit bidang <strong>keagamaan</strong>,
                <strong> pendidikan</strong>, serta <strong>kemanusiaan dan sosial</strong> untuk kesejahteraan umat.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleWhatsAppClick}
                  className="flex items-center justify-center space-x-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>Hubungi Kami</span>
                </button>
                <a
                  href="#units"
                  className="flex items-center justify-center space-x-2 bg-white hover:bg-gray-100 text-[#006064] px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <span>Lihat Unit Kami</span>
                  <ArrowRight className="h-5 w-5" />
                </a>
              </div>
            </ScrollReveal>

            <div className="relative hidden lg:flex justify-center">
              <div className="relative w-96 h-96 animate-mk-float">
                <div className="absolute -inset-6 rounded-full border border-dashed border-white/30 animate-mk-spin-slow"></div>
                <div className="absolute inset-0 bg-white/10 backdrop-blur-sm rounded-full"></div>
                <div className="absolute inset-4 rounded-full shadow-2xl">
                  <Image
                    src="/images/Logo-Circle-YAMR.png"
                    alt="Logo Yayasan Al Muhajirin Rewwin"
                    fill
                    sizes="352px"
                    className="object-contain"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Info Bar */}
      <section id="contact" className="py-6 bg-gradient-to-r from-[#B2EBF2] via-[#80DEEA] to-[#B2EBF2]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center items-center gap-6 text-[#006064]">
            <div className="flex items-center space-x-2">
              <MapPin className="h-5 w-5" />
              <span className="font-medium">Jl. Rajawali No. 207, Rewwin, Waru</span>
            </div>
            <div className="hidden md:block w-px h-6 bg-[#006064]/30"></div>
            <div className="flex items-center space-x-2">
              <Phone className="h-5 w-5" />
              <span className="font-medium">0821-2638-0665</span>
            </div>
            <div className="hidden md:block w-px h-6 bg-[#006064]/30"></div>
            <div className="flex items-center space-x-2">
              <Mail className="h-5 w-5" />
              <span className="font-medium">info@muhajirinrewwin.or.id</span>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-[#00BCD4]/10 text-[#006064] px-4 py-2 rounded-full mb-6">
              <Building2 className="h-5 w-5" />
              <span className="text-sm font-medium">Tentang Yayasan</span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Melayani Umat dengan Amanah
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Yayasan Al Muhajirin Rewwin berkedudukan di Jl. Rajawali No. 207, RT 11, RW 06
              Desa Kepuh Kiriman, Kecamatan Waru, Kabupaten Sidoarjo, Provinsi Jawa Timur.
              Kami menaungi berbagai unit yang bergerak di bidang keagamaan, pendidikan,
              kemanusiaan dan sosial, serta kesekretariatan dan umum untuk kesejahteraan umat.
            </p>

            {/* Organ Yayasan */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12 text-left">
              {organs.map((organ, i) => (
                <ScrollReveal key={organ.name} delayMs={i * 90}>
                <SpotlightCard className="h-full rounded-xl bg-gray-50 border border-gray-100 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 p-5 group">
                  <organ.icon className="h-6 w-6 text-[#00BCD4] mb-3 group-hover:text-[#006064] transition-colors" />
                  <h3 className="font-bold text-gray-900 mb-1">{organ.name}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{organ.description}</p>
                </SpotlightCard>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Units Section */}
      <section id="units" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-[#4CAF50]/10 text-[#2E7D32] px-4 py-2 rounded-full mb-6">
              <Users className="h-5 w-5" />
              <span className="text-sm font-medium">Unit Unggulan</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Unit-Unit Yayasan Al Muhajirin
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Berbagai unit yang melayani umat dalam bidang keagamaan, pendidikan, serta kemanusiaan dan sosial
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {featuredUnits.map((unit, index) => (
              <ScrollReveal key={index} delayMs={(index % 2) * 120}>
              <div
                className="h-full bg-white rounded-2xl shadow-lg overflow-hidden group hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className={`h-2 bg-gradient-to-r ${unit.color}`}></div>
                <div className="p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${unit.color} flex items-center justify-center`}>
                      <unit.icon className="h-8 w-8 text-white" />
                    </div>
                    <a
                      href={unit.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1 text-sm text-[#00BCD4] hover:text-[#006064] font-medium transition-colors"
                    >
                      <span>Kunjungi</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm font-medium text-[#00BCD4] mb-1">{unit.subtitle}</p>
                    <h3 className="text-2xl font-bold text-gray-900">{unit.title}</h3>
                  </div>

                  <p className="text-gray-600 mb-6">{unit.description}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {unit.features.map((feature, idx) => (
                      <span
                        key={idx}
                        className={`px-3 py-1 rounded-full text-xs font-medium ${unit.bgColor} text-gray-700`}
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <Phone className="h-4 w-4" />
                      <span>{unit.contact}</span>
                    </div>
                    <a
                      href={unit.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full text-white bg-gradient-to-r ${unit.color} hover:shadow-lg transition-all duration-300 text-sm font-semibold`}
                    >
                      <span>Selengkapnya</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bidang Section */}
      <section className="relative overflow-hidden py-20 bg-gradient-to-br from-[#006064] to-[#00838F]">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -top-20 right-[-60px] w-[360px] h-[360px] rounded-full bg-[#00BCD4]/25 blur-3xl animate-mk-drift"></div>
          <div className="absolute bottom-[-90px] left-[-40px] w-[320px] h-[320px] rounded-full bg-[#C9A24B]/20 blur-3xl animate-mk-drift [animation-delay:-9s]"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto text-white">
            <div className="text-center">
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full mb-6">
                <Heart className="h-5 w-5" />
                <span className="text-sm font-medium">Struktur Kepengurusan 2027–2031</span>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">
                Bidang dan Unit Yayasan
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {bidangList.map((bidang, i) => (
                <ScrollReveal key={bidang.name} delayMs={i * 100}>
                <div className="h-full bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/15 hover:-translate-y-1 transition-all duration-300">
                  <div className={`w-12 h-12 rounded-xl ${bidang.color} flex items-center justify-center mb-4`}>
                    <bidang.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{bidang.name}</h3>
                  <ul className="space-y-1 text-[#B2EBF2] text-sm">
                    {bidang.units.map((unit) => (
                      <li key={unit}>• {unit}</li>
                    ))}
                  </ul>
                </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Perjalanan 2022-2026 */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center space-x-2 bg-[#FFB300]/10 text-[#FF8F00] px-4 py-2 rounded-full mb-6">
                <Award className="h-5 w-5" />
                <span className="text-sm font-medium">Perjalanan 2022–2026</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Lima Tahun Melayani Umat
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Ringkasan Laporan Pertanggungjawaban Pengurus periode 2022–2026. Angka bersumber dari laporan unit masing-masing.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
              {highlights.map((item, i) => (
                <ScrollReveal key={item.label} delayMs={i * 80}>
                <div className="h-full rounded-2xl bg-gray-50 border border-gray-100 p-6 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <p className="text-4xl font-bold bg-gradient-to-r from-[#006064] to-[#00BCD4] bg-clip-text text-transparent mb-2">
                    {item.value === '2022' ? item.value : <CountUp value={Number(item.value)} />}
                  </p>
                  <p className="text-sm text-gray-600 leading-snug">{item.label}</p>
                </div>
                </ScrollReveal>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {achievements.map((text, i) => (
                <ScrollReveal key={text} delayMs={(i % 2) * 90}>
                <div className="flex h-full items-start space-x-3 rounded-xl border border-gray-100 p-4 hover:border-[#00BCD4]/40 hover:bg-[#00BCD4]/5 transition-colors">
                  <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#00BCD4]"></span>
                  <span className="text-gray-700 text-sm leading-relaxed">{text}</span>
                </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#B2EBF2] via-[#80DEEA] to-[#B2EBF2]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-[#006064] mb-6">
              Mari Bersama Membangun Umat
            </h2>
            <p className="text-lg text-[#00838F] mb-8">
              Bergabunglah dengan kami dalam berbagai program dan kegiatan untuk kesejahteraan umat.
              Setiap kontribusi Anda sangat berarti.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleWhatsAppClick}
                className="flex items-center justify-center space-x-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Hubungi via WhatsApp</span>
              </button>
              <Link
                href="/dashboard"
                className="flex items-center justify-center space-x-2 bg-[#006064] hover:bg-[#004D40] text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <span>Portal Admin</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
