// src/app/units/kbtk/page.tsx
'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  GraduationCap,
  Heart,
  BookOpen,
  Users,
  Star,
  CheckCircle,
  ArrowRight,
  MessageCircle,
  Calendar,
  Award,
  Sparkles,
  Baby,
  School
} from 'lucide-react';
import { ScrollReveal, StaggerGroup, SpotlightCard, CountUp } from '@/components/motion';

export default function KBTKPage() {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/6281314661918?text=Assalamualaikum,%20saya%20ingin%20bertanya%20tentang%20KBTK%20Al%20Muhajirin%20Rewwin', '_blank');
  };

  const programs = [
    {
      icon: Baby,
      title: 'Day Care',
      age: '1-3 Tahun',
      description: 'Program penitipan anak dengan pengasuhan penuh kasih sayang dan stimulasi perkembangan optimal.',
      color: 'from-pink-500 to-rose-500',
      href: 'https://daycare.muhajirinrewwin.or.id',
      isExternal: true,
    },
    {
      icon: Sparkles,
      title: 'Kelompok Bermain',
      age: '3-4 Tahun',
      description: 'Belajar sambil bermain dengan metode BCCT untuk mengembangkan seluruh aspek perkembangan anak.',
      color: 'from-[#00BCD4] to-[#006064]',
      href: '/program-kurikulum',
      isExternal: false,
    },
    {
      icon: School,
      title: 'TK A & TK B',
      age: '4-6 Tahun',
      description: 'Persiapan menuju jenjang pendidikan selanjutnya dengan kurikulum yang terintegrasi nilai-nilai Islami.',
      color: 'from-[#4CAF50] to-[#2E7D32]',
      href: '/program-kurikulum',
      isExternal: false,
    },
  ];

  const features = [
    {
      icon: Heart,
      title: 'Pendekatan Islami',
      description: 'Menanamkan nilai-nilai Islam dan akhlak mulia sejak dini melalui pembiasaan sehari-hari.',
    },
    {
      icon: BookOpen,
      title: 'Metode BCCT & Montessori',
      description: 'Pembelajaran berbasis sentra dengan pendekatan yang child-centered dan menyenangkan.',
    },
    {
      icon: Users,
      title: 'Guru Berkualitas',
      description: 'Tenaga pendidik berpengalaman dan berdedikasi dengan latar belakang pendidikan yang baik.',
    },
    {
      icon: Award,
      title: 'Fasilitas Lengkap',
      description: 'Ruang kelas ber-AC, kolam renang, masjid, playground, dan fasilitas pendukung lainnya.',
    },
    {
      icon: Calendar,
      title: 'Program Unggulan',
      description: 'Hafalan Juz 30, tari tradisional, musik, renang, cooking class, dan kegiatan menarik lainnya.',
    },
    {
      icon: Star,
      title: 'Kemitraan Orang Tua',
      description: 'Komunikasi terbuka dan program home visit untuk keselarasan pendidikan di sekolah dan rumah.',
    },
  ];

  const stats = [
    { value: 15, suffix: '+', label: 'Tahun Pengalaman' },
    { value: 9, suffix: '', label: 'Guru Berdedikasi' },
    { value: 7, suffix: '', label: 'Sentra Pembelajaran' },
    { value: 100, suffix: '%', label: 'Komitmen Islami' },
  ];

  const galleryImages = [
    { src: '/images/kbtk/kegiatan/kbtk-front-01.jpg', alt: 'KBTK Front' },
    { src: '/images/kbtk/kegiatan/al-muhajirin-anaksholih.jpg', alt: 'Anak Sholih' },
    { src: '/images/kbtk/kegiatan/toddler-gym.jpg', alt: 'Toddler Gym' },
    { src: '/images/kbtk/kegiatan/almuhajirin-using-laptop.jpg', alt: 'Belajar dengan Laptop' },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[92vh] flex items-center pb-24 pt-12">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/kbtk/kegiatan/al-muhajirin-hero-welcome2.png"
            alt="KBTK Al Muhajirin Hero"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#006064]/95 via-[#006064]/75 to-[#006064]/20"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#004D40]/50 via-transparent to-transparent"></div>
        </div>

        {/* Dekorasi melayang */}
        <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden" aria-hidden>
          <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-[#00BCD4]/30 blur-3xl animate-mk-drift"></div>
          <div className="absolute right-[8%] top-[18%] h-72 w-72 rounded-full bg-[#FFB300]/20 blur-3xl animate-mk-drift" style={{ animationDelay: '-8s' }}></div>
          <div className="absolute left-[46%] bottom-24 h-64 w-64 rounded-full bg-[#80DEEA]/20 blur-3xl animate-mk-drift" style={{ animationDelay: '-4s' }}></div>
          <Star className="absolute right-[12%] top-[16%] hidden h-10 w-10 text-[#FFD54F]/80 md:block animate-mk-float" />
          <Sparkles className="absolute right-[26%] bottom-[26%] hidden h-8 w-8 text-white/60 md:block animate-mk-float" style={{ animationDelay: '-2s' }} />
          <Heart className="absolute right-[6%] bottom-[32%] hidden h-9 w-9 text-pink-300/70 md:block animate-mk-float" style={{ animationDelay: '-4s' }} />
          <Baby className="absolute left-[52%] top-[12%] hidden h-8 w-8 text-[#80DEEA]/70 lg:block animate-mk-float" style={{ animationDelay: '-3s' }} />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl">
            <ScrollReveal>
              <div className="inline-flex items-center space-x-2 bg-white/15 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-full mb-6">
                <GraduationCap className="h-5 w-5" />
                <span className="text-sm font-medium">Kelompok Bermain & Taman Kanak-Kanak</span>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={100}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight drop-shadow-lg">
                Membimbing Generasi
                <span className="block bg-gradient-to-r from-[#80DEEA] via-[#B2EBF2] to-[#FFE082] bg-clip-text text-transparent">Berakhlak & Berprestasi</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delayMs={200}>
              <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
                KBTK Al Muhajirin Rewwin - Lembaga pendidikan anak usia dini dengan metode
                <strong> Beyond Centra and Circle Time (BCCT)</strong> dan pendekatan
                <strong> Islami Montessori</strong>.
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
                  href="/pendaftaran"
                  className="flex items-center justify-center space-x-2 bg-white hover:bg-gray-100 text-[#006064] px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
                >
                  <span>Info Pendaftaran</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
            </ScrollReveal>

            {/* Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-12">
              {stats.map((stat, index) => (
                <div key={index} className="text-center rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 px-2 py-4">
                  <div className="text-3xl md:text-4xl font-bold text-[#B2EBF2]">
                    <CountUp value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-sm text-white/90">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Lengkung pembatas */}
        <div className="absolute bottom-0 left-0 right-0 z-[2] leading-[0]" aria-hidden>
          <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="block h-12 w-full md:h-20" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="kbtk-hero-wave" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#B2EBF2" />
                <stop offset="0.5" stopColor="#80DEEA" />
                <stop offset="1" stopColor="#B2EBF2" />
              </linearGradient>
            </defs>
            <path d="M0 90V50C180 10 360 0 540 20C720 40 900 80 1080 70C1260 60 1350 40 1440 20V90H0Z" fill="url(#kbtk-hero-wave)" />
          </svg>
        </div>
      </section>

      {/* Motto & Vision Section */}
      <section className="relative overflow-hidden pt-8 pb-20 bg-gradient-to-r from-[#B2EBF2] via-[#80DEEA] to-[#B2EBF2]">
        <div className="pointer-events-none absolute -top-10 left-[10%] h-40 w-40 rounded-full bg-white/40 blur-2xl animate-mk-drift" aria-hidden></div>
        <div className="pointer-events-none absolute bottom-0 right-[8%] h-48 w-48 rounded-full bg-[#FFE082]/40 blur-3xl animate-mk-drift" style={{ animationDelay: '-6s' }} aria-hidden></div>
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal className="max-w-3xl mx-auto">
            <p className="text-sm font-semibold text-[#006064] mb-2 uppercase tracking-wider">Motto Kami</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#006064] mb-4">
              &quot;Berakhlak, Berilmu, dan Kreatif&quot;
            </h2>
            <p className="text-lg text-[#00838F]">
              Membimbing anak beraqidah mantap, berakhlak karimah, dan berprestasi optimal
            </p>
          </ScrollReveal>
        </div>
        <div className="absolute bottom-0 left-0 right-0 leading-[0]" aria-hidden>
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="block h-8 w-full md:h-12" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60V30C240 0 480 0 720 25C960 50 1200 55 1440 20V60H0Z" fill="#ffffff" />
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div className="inline-flex items-center space-x-2 bg-[#00BCD4]/10 text-[#006064] px-4 py-2 rounded-full mb-6">
                <Heart className="h-5 w-5" />
                <span className="text-sm font-medium">Tentang Kami</span>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Lingkungan Aman & Penuh Kasih Sayang untuk Buah Hati Anda
              </h2>

              <p className="text-gray-600 mb-6 leading-relaxed">
                Di KBTK Al Muhajirin, kami memahami betapa pentingnya menciptakan lingkungan yang
                aman dan penuh kasih sayang bagi anak-anak Anda. Mengedepankan prinsip-prinsip Islami,
                sekolah kami menawarkan suasana yang hangat, mendukung, dan inklusif.
              </p>

              <p className="text-gray-600 mb-8 leading-relaxed">
                Dengan tim profesional yang berdedikasi dan fasilitas yang memadai, kami berkomitmen
                untuk melindungi kebahagiaan serta kesejahteraan anak-anak, sambil mengembangkan
                potensi mereka dalam aspek akademik, sosial, dan emosional.
              </p>

              <StaggerGroup className="space-y-4" staggerMs={90}>
                {['Kurikulum Nasional + Kurikulum Islami', 'Metode BCCT dengan 7 Sentra Pembelajaran', 'Hafalan Juz 30 & Pendidikan Akhlak', 'Fasilitas Lengkap & Lingkungan Aman'].map((item, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-[#4CAF50]" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </StaggerGroup>

              <Link
                href="/tentang-kami"
                className="inline-flex items-center space-x-2 mt-8 text-[#00BCD4] hover:text-[#006064] font-semibold transition-colors"
              >
                <span>Pelajari Lebih Lanjut</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </ScrollReveal>

            <ScrollReveal delayMs={150} className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="relative h-48 rounded-2xl overflow-hidden shadow-lg ring-4 ring-white transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl">
                    <Image
                      src="/images/kbtk/kegiatan/kbtk-front-02.jpg"
                      alt="KBTK Building"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg ring-4 ring-white transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl">
                    <Image
                      src="/images/kbtk/kegiatan/alzaitun-al-muhajirin-01.jpg"
                      alt="Kegiatan Siswa"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="relative h-64 rounded-2xl overflow-hidden shadow-lg ring-4 ring-white transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl">
                    <Image
                      src="/images/kbtk/kegiatan/two-kids-al-muhajirin.jpg"
                      alt="Siswa KBTK"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="relative h-48 rounded-2xl overflow-hidden shadow-lg ring-4 ring-white transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl">
                    <Image
                      src="/images/kbtk/kegiatan/almuhajirin-siswi-perkenalkan-kbtk.jpg"
                      alt="Siswi KBTK"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Decorative Element */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-[#00BCD4] to-[#006064] rounded-2xl -z-10 animate-mk-float"></div>
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-[#FFB300]/30 rounded-full -z-10 blur-xl animate-mk-drift"></div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="relative py-20 bg-gradient-to-b from-[#E0F7FA] to-white overflow-hidden">
        <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-[#00BCD4]/15 blur-3xl animate-mk-drift" aria-hidden></div>
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-[#00BCD4]/10 text-[#006064] px-4 py-2 rounded-full mb-6">
              <GraduationCap className="h-5 w-5" />
              <span className="text-sm font-medium">Program Kami</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Jenjang Pendidikan
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Kami menyediakan program pendidikan untuk berbagai usia, disesuaikan dengan
              tahap perkembangan anak
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <ScrollReveal key={index} delayMs={index * 120} className="h-full">
              <SpotlightCard
                className="h-full p-0 bg-white rounded-2xl shadow-lg group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className={`h-2 bg-gradient-to-r ${program.color}`}></div>
                <div className="p-8">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${program.color} flex items-center justify-center mb-6 shadow-lg transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110`}>
                    <program.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-sm font-semibold text-[#00BCD4] mb-2">{program.age}</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{program.title}</h3>
                  <p className="text-gray-600 mb-6">{program.description}</p>
                  {program.isExternal ? (
                    <a
                      href={program.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-[#00BCD4] hover:text-[#006064] font-semibold transition-colors"
                    >
                      <span>Kunjungi Website</span>
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  ) : (
                    <Link
                      href={program.href}
                      className="inline-flex items-center text-[#00BCD4] hover:text-[#006064] font-semibold transition-colors"
                    >
                      <span>Selengkapnya</span>
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  )}
                </div>
              </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-[#4CAF50]/10 text-[#2E7D32] px-4 py-2 rounded-full mb-6">
              <Star className="h-5 w-5" />
              <span className="text-sm font-medium">Keunggulan</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Mengapa Memilih KBTK Al Muhajirin?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Kami menawarkan pendidikan berkualitas dengan fondasi nilai-nilai Islami yang kuat
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <ScrollReveal key={index} delayMs={(index % 3) * 90} className="h-full">
              <SpotlightCard
                className="h-full p-6 bg-white border-gray-100 hover:border-[#00BCD4]/40 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-[#00BCD4]/10 to-[#006064]/10 flex items-center justify-center mb-4 group-hover:from-[#00BCD4] group-hover:to-[#006064] transition-all duration-300">
                  <feature.icon className="h-6 w-6 text-[#00BCD4] group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Teachers Preview Section */}
      <section className="relative overflow-hidden py-20 bg-gradient-to-br from-[#006064] to-[#00838F]">
        <div className="pointer-events-none absolute -left-20 -top-20 h-80 w-80 rounded-full bg-[#00BCD4]/25 blur-3xl animate-mk-drift" aria-hidden></div>
        <div className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-[#FFB300]/15 blur-3xl animate-mk-drift" style={{ animationDelay: '-7s' }} aria-hidden></div>
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-white/10 text-white px-4 py-2 rounded-full mb-6">
              <Users className="h-5 w-5" />
              <span className="text-sm font-medium">Tim Kami</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Guru Berkualitas & Berdedikasi
            </h2>
            <p className="text-[#B2EBF2] max-w-2xl mx-auto">
              Di tangan para asatidzah yang berdedikasi, masa depan generasi penerus bangsa insyaAllah terbentuk
            </p>
          </ScrollReveal>

          <StaggerGroup className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6" staggerMs={90}>
            {[
              { name: 'Ustadzah Indar', role: 'Kepala Sekolah', image: 'Septina Indarlin.jpg' },
              { name: 'Ustadzah Azmil', role: 'Guru', image: 'Azmil Adibah.jpg' },
              { name: 'Ustadzah Ria', role: 'Guru', image: 'Siti Ruqoiyah.jpg' },
              { name: 'Ustadzah Lilik', role: 'Guru', image: 'Lilik Abidah.jpg' },
              { name: 'Ustadzah Ruroh', role: 'Guru', image: 'Masruroh.jpg' },
            ].map((teacher, index) => (
              <div key={index} className="text-center group transition-transform duration-300 hover:-translate-y-1">
                <div className="relative w-24 h-24 md:w-32 md:h-32 mx-auto rounded-full overflow-hidden border-4 border-white/30 group-hover:border-[#FFE082] group-hover:shadow-[0_0_28px_rgba(128,222,234,0.5)] transition-all duration-300 shadow-lg">
                  <Image
                    src={`/images/kbtk/foto-pengajar/${teacher.image}`}
                    alt={teacher.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="mt-4 font-semibold text-white">{teacher.name}</h3>
                <p className="text-sm text-[#80DEEA]">{teacher.role}</p>
              </div>
            ))}
          </StaggerGroup>

          <div className="text-center mt-10">
            <Link
              href="/tim-pengajar"
              className="inline-flex items-center space-x-2 bg-white hover:bg-gray-100 text-[#006064] px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <span>Lihat Semua Pengajar</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery Preview Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-[#FFB300]/10 text-[#FF8F00] px-4 py-2 rounded-full mb-6">
              <Sparkles className="h-5 w-5" />
              <span className="text-sm font-medium">Galeri</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Momen Berharga di KBTK Al Muhajirin
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Lihat berbagai kegiatan dan aktivitas menyenangkan yang dilakukan siswa-siswi kami
            </p>
          </ScrollReveal>

          <StaggerGroup className="grid grid-cols-2 md:grid-cols-4 gap-4" staggerMs={100}>
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="relative aspect-square rounded-2xl overflow-hidden group cursor-pointer shadow-md ring-4 ring-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:-rotate-1"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </StaggerGroup>

          <div className="text-center mt-10">
            <Link
              href="/galeri"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#00BCD4] to-[#006064] hover:from-[#006064] hover:to-[#00BCD4] text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <span>Lihat Semua Galeri</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden py-24 bg-gradient-to-r from-[#B2EBF2] via-[#80DEEA] to-[#B2EBF2]">
        <div className="pointer-events-none absolute -left-10 top-6 h-56 w-56 rounded-full bg-white/50 blur-3xl animate-mk-drift" aria-hidden></div>
        <div className="pointer-events-none absolute right-0 bottom-0 h-64 w-64 rounded-full bg-[#FFE082]/50 blur-3xl animate-mk-drift" style={{ animationDelay: '-5s' }} aria-hidden></div>
        <Sparkles className="pointer-events-none absolute right-[10%] top-[18%] hidden h-9 w-9 text-[#006064]/40 md:block animate-mk-float" aria-hidden />
        <Star className="pointer-events-none absolute left-[9%] bottom-[22%] hidden h-8 w-8 text-[#FFB300]/70 md:block animate-mk-float" style={{ animationDelay: '-3s' }} aria-hidden />
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-[#006064] mb-6">
              Siap Memberikan Pendidikan Terbaik untuk Putra-Putri Anda?
            </h2>
            <p className="text-lg text-[#00838F] mb-8">
              Jangan lewatkan kesempatan untuk memberikan anak Anda awal yang terbaik dalam
              perjalanan pendidikan mereka. Dapatkan asesmen perkembangan anak GRATIS!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleWhatsAppClick}
                className="relative overflow-hidden flex items-center justify-center space-x-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Daftar via WhatsApp</span>
                <span aria-hidden className="pointer-events-none absolute inset-y-0 w-14 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-mk-shine" />
              </button>
              <Link
                href="/pendaftaran"
                className="flex items-center justify-center space-x-2 bg-[#006064] hover:bg-[#004D40] text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <span>Lihat Info Pendaftaran</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
