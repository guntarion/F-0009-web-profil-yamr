// src/app/units/kbtk/tentang-kami/page.tsx
'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Heart,
  Target,
  Eye,
  CheckCircle,
  Award,
  Building2,
  Users,
  BookOpen,
  Shield,
  Sparkles,
  ArrowRight,
  MessageCircle
} from 'lucide-react';
import { ScrollReveal, SpotlightCard } from '@/components/motion';

export default function TentangKamiPage() {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/6281314661918?text=Assalamualaikum,%20saya%20ingin%20bertanya%20tentang%20KBTK%20Al%20Muhajirin%20Rewwin', '_blank');
  };

  const misi = [
    'Menjadikan sekolah berkualitas',
    'Berdakwah melalui dunia pendidikan',
    'Menjadikan lembaga yang bermanfaat untuk lingkungan sekitar',
    'Menumbuhkan fitrah anak agar cinta kepada Allah SWT dan Rasul-Nya melalui aktivitas yang menyenangkan',
    'Membangun dan membiasakan perilaku yang mencerminkan akhlak karimah',
    'Menyelenggarakan pendidikan dan pengajaran untuk mengembangkan seluruh aspek perkembangan anak secara optimal',
    'Menciptakan dan menyiapkan lingkungan sebagai sumber belajar yang menarik, aman, nyaman, dan ramah anak',
    'Menjalin kemitraan dengan orang tua untuk pengasuhan bersama agar pendidikan di sekolah dan di rumah selaras',
  ];

  const tujuan = [
    { icon: Heart, text: 'Cinta kepada Allah SWT dan Rasul-Nya' },
    { icon: BookOpen, text: 'Terbiasa membaca dan mencintai Al-Qur\'an' },
    { icon: Award, text: 'Memiliki perilaku dan akhlak yang Islami' },
    { icon: Users, text: 'Tertanam dasar-dasar kepemimpinan (leadership) sejak usia dini' },
    { icon: Sparkles, text: 'Senang belajar dan bermain sehingga tumbuh kembang optimal' },
    { icon: Shield, text: 'Menjadi anak yang percaya diri dan mandiri' },
    { icon: Target, text: 'Siap melanjutkan pendidikan ke jenjang selanjutnya' },
  ];

  const fasilitas = [
    { name: 'Ruang Kelas ber-AC', description: 'Ruang belajar nyaman dan kondusif' },
    { name: 'Lapangan Olahraga', description: 'Area luas untuk aktivitas fisik' },
    { name: 'Masjid', description: 'Fasilitas ibadah untuk sholat berjamaah' },
    { name: 'Kolam Renang', description: 'Untuk program renang dan aktivitas air' },
    { name: 'CCTV', description: 'Sistem keamanan untuk memantau kegiatan' },
    { name: 'Poliklinik', description: 'Layanan kesehatan untuk siswa' },
    { name: 'Area Parkir Luas', description: 'Tempat parkir yang aman' },
    { name: 'Ruangan Serba Guna', description: 'Untuk berbagai kegiatan dan acara' },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#004D40] via-[#006064] to-[#00838F] pt-20 pb-28 md:pt-24 md:pb-32">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'url("/images/kbtk/kegiatan/kbtk-front-01.jpg")', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
        </div>
        <div className="pointer-events-none absolute inset-0 opacity-[0.12]" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '24px 24px' }} aria-hidden></div>
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
          <div className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#00BCD4]/30 blur-3xl animate-mk-drift"></div>
          <div className="absolute right-[6%] top-[20%] h-72 w-72 rounded-full bg-[#FFB300]/15 blur-3xl animate-mk-drift" style={{ animationDelay: '-8s' }}></div>
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <ScrollReveal>
              <div className="inline-flex items-center space-x-2 bg-white/15 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-full mb-6">
                <Building2 className="h-5 w-5" />
                <span className="text-sm font-medium">Tentang Kami</span>
              </div>
            </ScrollReveal>
            <ScrollReveal delayMs={100}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight drop-shadow-lg">
                KBTK Al Muhajirin Rewwin
              </h1>
            </ScrollReveal>
            <ScrollReveal delayMs={200}>
              <p className="text-lg md:text-xl text-white leading-relaxed">
                Lembaga pendidikan anak usia dini dengan metode BCCT dan pendekatan Islami Montessori
              </p>
            </ScrollReveal>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 z-[2] leading-[0]" aria-hidden>
          <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="block h-12 w-full md:h-20" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,45 C240,95 480,0 720,40 C960,80 1200,5 1440,45 L1440,90 L0,90 Z" fill="#ffffff" />
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <ScrollReveal>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Tentang KBTK Al Muhajirin
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Day Care, Kelompok Bermain, dan Taman Kanak-Kanak (KBTK) Al Muhajirin Rewwin adalah
                lembaga pendidikan anak usia dini yang berdedikasi untuk membimbing generasi masa
                depan yang berakidah mantap, berakhlak karimah, dan mampu mengembangkan potensinya
                secara optimal.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Dengan komitmen untuk menjadi sekolah berkualitas dan bermanfaat bagi lingkungan
                sekitar, kami menerapkan metode pembelajaran inovatif <strong>Beyond Centra and Circle
                Time (BCCT)</strong> dengan pendekatan <strong>Islami Montessori</strong>.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Pendekatan ini dirancang untuk menstimulasi seluruh aspek perkembangan anak—mulai
                dari sensorimotor, kognitif, bahasa, hingga sosial-emosional—dalam lingkungan yang
                nyaman, aman, dan menyenangkan.
              </p>
            </ScrollReveal>
            <ScrollReveal delayMs={150} className="relative">
              <div className="relative z-10 h-80 sm:h-96 rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/kbtk/kegiatan/kbtk-front-02.jpg"
                  alt="KBTK Al Muhajirin"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 z-0 w-32 h-32 bg-gradient-to-br from-[#00BCD4] to-[#006064] rounded-2xl"></div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section id="visi-misi" className="py-20 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Vision */}
          <ScrollReveal className="max-w-4xl mx-auto mb-16 md:mb-20">
            <div className="text-center mb-8">
              <div className="inline-flex items-center space-x-2 bg-[#00BCD4]/10 text-[#006064] px-4 py-2 rounded-full mb-4">
                <Eye className="h-5 w-5" />
                <span className="text-sm font-medium">Visi</span>
              </div>
            </div>
            <div className="relative overflow-hidden bg-gradient-to-r from-[#00838F] to-[#004D40] rounded-3xl p-8 md:p-12 text-center shadow-xl">
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" aria-hidden></div>
              <div className="pointer-events-none absolute -bottom-12 -left-8 h-44 w-44 rounded-full bg-[#FFB300]/15 blur-3xl" aria-hidden></div>
              <p className="relative text-2xl md:text-3xl font-bold text-white leading-snug">
                &quot;Membimbing anak beraqidah mantap, berakhlak karimah, dan berprestasi optimal&quot;
              </p>
            </div>
          </ScrollReveal>

          {/* Mission */}
          <div className="max-w-4xl mx-auto mb-16 md:mb-20">
            <ScrollReveal className="text-center mb-8">
              <div className="inline-flex items-center space-x-2 bg-[#4CAF50]/10 text-[#2E7D32] px-4 py-2 rounded-full mb-4">
                <Target className="h-5 w-5" />
                <span className="text-sm font-medium">Misi</span>
              </div>
            </ScrollReveal>
            <div className="grid md:grid-cols-2 gap-4">
              {misi.map((item, index) => (
                <ScrollReveal key={index} delayMs={(index % 2) * 80} className="h-full">
                  <SpotlightCard className="h-full bg-white border-gray-100 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-9 h-9 bg-[#4CAF50]/10 rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold text-[#2E7D32]">{index + 1}</span>
                      </div>
                      <p className="text-gray-700 leading-relaxed">{item}</p>
                    </div>
                  </SpotlightCard>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Motto */}
          <ScrollReveal className="max-w-2xl mx-auto">
            <div className="relative overflow-hidden bg-gradient-to-r from-[#E65100] to-[#BF360C] rounded-3xl p-8 md:p-10 text-center shadow-xl">
              <div className="pointer-events-none absolute -left-8 -top-8 h-36 w-36 rounded-full bg-white/10 blur-2xl" aria-hidden></div>
              <p className="relative text-sm font-semibold text-white mb-2 uppercase tracking-wider">Motto</p>
              <p className="relative text-3xl md:text-4xl font-bold text-white leading-tight">
                &quot;Berakhlak, Berilmu, dan Kreatif&quot;
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Goals Section */}
      <section className="py-20 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-[#00BCD4]/10 text-[#006064] px-4 py-2 rounded-full mb-4">
              <Target className="h-5 w-5" />
              <span className="text-sm font-medium">Tujuan Pendidikan</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Membimbing Siswa-Siswi Kami
            </h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {tujuan.map((item, index) => (
              <ScrollReveal key={index} delayMs={(index % 3) * 80} className="h-full">
                <SpotlightCard className="group h-full bg-white border-gray-100 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="w-12 h-12 bg-gradient-to-r from-[#00BCD4] to-[#006064] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <item.icon className="h-6 w-6 text-white" />
                  </div>
                  <p className="text-gray-700 font-medium leading-relaxed">{item.text}</p>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section id="fasilitas" className="relative overflow-hidden py-20 md:py-24 bg-gradient-to-br from-[#004D40] to-[#006064]">
        <div className="pointer-events-none absolute inset-0 opacity-[0.1]" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '24px 24px' }} aria-hidden></div>
        <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-[#00BCD4]/25 blur-3xl animate-mk-drift" aria-hidden></div>
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-white/10 text-white px-4 py-2 rounded-full mb-4">
              <Building2 className="h-5 w-5" />
              <span className="text-sm font-medium">Fasilitas</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Fasilitas Sekolah
            </h2>
            <p className="text-[#B2EBF2] max-w-2xl mx-auto">
              Fasilitas lengkap untuk mendukung proses belajar mengajar yang kondusif dan menyenangkan
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {fasilitas.map((item, index) => (
              <ScrollReveal key={index} delayMs={(index % 4) * 80} className="h-full">
                <SpotlightCard className="h-full bg-white/10 backdrop-blur-sm border-white/20 p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white/15">
                  <CheckCircle className="h-8 w-8 text-[#80DEEA] mb-4" />
                  <h3 className="text-lg font-bold text-white mb-2">{item.name}</h3>
                  <p className="text-[#B2EBF2] text-sm leading-relaxed">{item.description}</p>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden py-20 md:py-24 bg-gradient-to-r from-[#B2EBF2] via-[#80DEEA] to-[#B2EBF2]">
        <div className="pointer-events-none absolute -top-10 left-[10%] h-40 w-40 rounded-full bg-white/40 blur-2xl animate-mk-drift" aria-hidden></div>
        <div className="pointer-events-none absolute bottom-0 right-[8%] h-48 w-48 rounded-full bg-[#FFE082]/40 blur-3xl animate-mk-drift" style={{ animationDelay: '-6s' }} aria-hidden></div>
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-[#006064] mb-6">
              Ingin Mengetahui Lebih Lanjut?
            </h2>
            <p className="text-lg text-[#00838F] mb-8">
              Hubungi kami untuk informasi lebih lanjut atau jadwalkan kunjungan ke sekolah kami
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
                href="/kontak"
                className="flex items-center justify-center space-x-2 bg-[#006064] hover:bg-[#004D40] text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <span>Lihat Kontak & Lokasi</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
