// src/app/units/daycare/tentang-kami/page.tsx
'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Heart, Users, Home, Target, BookOpen, Award, CheckCircle, Calendar, ArrowRight, Phone } from 'lucide-react';
import { ScrollReveal, SpotlightCard, CountUp } from '@/components/motion';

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

const GRADIENT_HEADING = 'bg-gradient-to-r from-brand-deep via-brand-mid to-brand bg-clip-text text-transparent';

/** Memecah teks angka seperti "95%+" menjadi awalan, angka, akhiran agar bisa dihitung naik; tampilan akhir tetap sama. */
function renderStat(value: string) {
  const match = value.match(/^(\D*)(\d+)(\D*)$/);
  if (!match) return value;
  return <CountUp value={parseInt(match[2], 10)} prefix={match[1]} suffix={match[3]} />;
}

/**
 * Tentang Kami page for Daycare Al Muhajirin Rewwin
 * Comprehensive information about the daycare's history, vision, mission, and approach
 */
export default function TentangKamiPage() {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/6281314661918?text=Assalamualaikum,%20saya%20ingin%20bertanya%20tentang%20Daycare%20Al%20Muhajirin%20Rewwin', '_blank');
  };

  const visiMisi = [
    {
      icon: <Heart className="h-8 w-8 text-brand-mid" />,
      title: "Pengasuhan Penuh Cinta",
      description: "Memberikan pengasuhan yang penuh cinta dan perhatian untuk setiap anak"
    },
    {
      icon: <Target className="h-8 w-8 text-[#8A6A1F]" />,
      title: "Pengembangan Potensi",
      description: "Mengembangkan potensi anak melalui kegiatan belajar dan bermain yang menyenangkan"
    },
    {
      icon: <BookOpen className="h-8 w-8 text-brand-mid" />,
      title: "Nilai-Nilai Islami",
      description: "Membiasakan nilai-nilai Islami sejak usia dini melalui kegiatan sehari-hari"
    },
    {
      icon: <Home className="h-8 w-8 text-[#8A6A1F]" />,
      title: "Lingkungan Mendukung",
      description: "Menciptakan lingkungan yang sehat, nyaman dan mendukung tumbuh kembang anak"
    },
    {
      icon: <Users className="h-8 w-8 text-brand-mid" />,
      title: "Kemitraan Orang Tua",
      description: "Menjalin komunikasi yang baik dengan orang tua sebagai mitra dalam mendukung perkembangan anak"
    }
  ];

  const tujuanUtama = [
    {
      icon: "🛡️",
      title: "Keamanan & Kebahagiaan",
      description: "Anak merasa aman dan bahagia selama berada di Daycare Al Muhajirin Rewwin"
    },
    {
      icon: "👫",
      title: "Pembelajaran Sosial",
      description: "Anak belajar bersosialisasi dan berbagi dengan teman-teman sebayanya"
    },
    {
      icon: "🤲",
      title: "Nilai Keagamaan",
      description: "Anak mulai mengenal konsep ibadah dan nilai-nilai keagamaan secara sederhana"
    },
    {
      icon: "🌟",
      title: "Kebiasaan Baik",
      description: "Anak memiliki kebiasaan baik dalam kebersihan, sopan santun, dan kemandirian"
    },
    {
      icon: "💞",
      title: "Kepercayaan Orang Tua",
      description: "Orang tua merasa percaya dan nyaman menitipkan anak di Daycare Al Muhajirin Rewwin"
    }
  ];

  const pilarPembelajaran = [
    {
      icon: "🧠",
      title: "Pendidikan",
      features: [
        "Stimulasi 6 aspek perkembangan",
        "Pembelajaran yang menyenangkan",
        "Mengenal huruf, angka, dan warna",
        "Persiapan masuk jenjang pendidikan selanjutnya"
      ],
      color: "blue"
    },
    {
      icon: "🤲",
      title: "Spiritual",
      features: [
        "Hafalan surah-surah pendek",
        "Doa-doa harian",
        "Pembelajaran wudhu sederhana",
        "Kisah-kisah teladan Nabi"
      ],
      color: "green"
    },
    {
      icon: "🎨",
      title: "Kreativitas",
      features: [
        "Menggambar dan mewarnai",
        "Bermain musik dan bernyanyi",
        "Kerajinan tangan sederhana",
        "Eksplorasi seni dan imajinasi"
      ],
      color: "purple"
    },
    {
      icon: "🏃‍♂️",
      title: "Fisik Motorik",
      features: [
        "Bermain di luar ruangan",
        "Senam dan gerakan",
        "Permainan edukatif",
        "Pengembangan koordinasi tubuh"
      ],
      color: "orange"
    },
    {
      icon: "🧸",
      title: "Kemandirian",
      features: [
        "Toilet training",
        "Aktivitas harian mandiri",
        "Kebersihan diri",
        "Tanggung jawab sederhana"
      ],
      color: "pink"
    }
  ];

  const keunggulanKompetitif = [
    {
      title: "Pengalaman Terpercaya",
      description: "Didirikan 2022 dengan dukungan Yayasan Al Muhajirin Rewwin",
      details: [
        "Semakin dipercaya orang tua karena lingkungan aman dan pengasuh tulus",
        "Menjadi bagian penting dalam mendukung tumbuh kembang anak di masa emas"
      ]
    },
    {
      title: "Pendekatan Holistik",
      description: "Stimulasi 6 aspek perkembangan anak secara seimbang",
      details: [
        "Program pembelajaran yang menyenangkan dengan metode bermain",
        "Perpaduan pendidikan formal dan nilai-nilai spiritual"
      ]
    },
    {
      title: "Lokasi Strategis",
      description: "Terletak di komplek perumahan Rewwin yang aman dan nyaman",
      details: [
        "Mudah diakses oleh orang tua yang bekerja",
        "Lingkungan mendukung dengan fasilitas lengkap"
      ]
    },
    {
      title: "Kemitraan Keluarga",
      description: "Komunikasi terbuka dan berkelanjutan dengan orang tua",
      details: [
        "Laporan perkembangan anak secara berkala",
        "Konsultasi pengasuhan dan pendidikan"
      ]
    }
  ];

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-deep to-[#004D52] pt-20 pb-28 md:pt-28 md:pb-36">
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)',
              backgroundSize: '28px 28px',
            }}
          />
          <div className="absolute -top-20 -left-16 w-[320px] h-[320px] rounded-full blur-3xl bg-brand/25 animate-mk-drift" />
          <div className="absolute -bottom-24 -right-16 w-[320px] h-[320px] rounded-full blur-3xl bg-brand-gold/25 animate-mk-drift" style={{ animationDelay: '-8s' }} />
          <div className="absolute top-8 right-10 w-48 h-48 border border-white/15 rounded-full animate-mk-spin-slow hidden sm:block" />
        </div>
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <ScrollReveal>
              <div className="mx-auto mb-6 h-1 w-16 rounded-full bg-brand-gold" />
              <Badge className="mb-6 bg-white/10 text-white border border-white/30 hover:bg-white/20 px-6 py-2 whitespace-normal">Lebih dari Sekadar Tempat Penitipan Anak</Badge>
            </ScrollReveal>
            <ScrollReveal delayMs={100}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-8">
                Mitra Terpercaya dalam{' '}
                <span className="text-[#F3D58A]">
                  Mendidik & Mengasuh
                </span>{' '}
                Buah Hati Anda
              </h1>
            </ScrollReveal>
            <ScrollReveal delayMs={200}>
              <p className="text-lg md:text-xl text-[#B2EBF2] leading-relaxed">
                Kami adalah mitra terpercaya dalam mendidik dan mengasuh buah hati Anda dengan pendekatan Islami yang penuh kasih sayang.
              </p>
            </ScrollReveal>
          </div>
        </div>
        <div className="absolute bottom-0 inset-x-0 text-white" aria-hidden>
          <WaveDivider />
        </div>
      </section>

      {/* Sejarah & Visi Misi */}
      <section className="relative overflow-hidden py-20 md:py-24 bg-white">
        <div className="absolute -top-24 -right-24 w-[340px] h-[340px] rounded-full blur-3xl bg-brand/10 pointer-events-none" aria-hidden />
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className={`text-3xl md:text-4xl font-bold mb-4 pb-1 ${GRADIENT_HEADING}`}>
                Perjalanan Kami Mengabdi untuk Generasi Islami
              </h2>
              <div className="mx-auto h-1 w-16 rounded-full bg-brand-gold" />
            </div>
          </ScrollReveal>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <ScrollReveal>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Sejarah Singkat</h3>
              <div className="space-y-4 text-gray-600">
                <p className="leading-relaxed">
                  Daycare Al Muhajirin Rewwin didirikan pada tahun <strong className="text-brand-deep">2022</strong> atas prakarsa pengurus
                  Yayasan Al Muhajirin Rewwin sebagai bentuk kepedulian terhadap kebutuhan tempat pengasuhan anak yang aman,
                  nyaman, dan bernuansa Islami di lingkungan perumahan.
                </p>
                <p className="leading-relaxed">
                  Berlokasi strategis di komplek perumahan Rewwin, kami hadir untuk memberikan alternatif pengasuhan yang
                  mendidik bagi orang tua yang membutuhkan dukungan dalam merawat dan mengembangkan anak-anak usia dini.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delayMs={150}>
              <div className="relative overflow-hidden bg-gradient-to-br from-[#E0F7FA] to-[#FFF6DD] border border-[#B2EBF2] rounded-3xl p-8 shadow-lg">
                <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-brand/15 blur-2xl pointer-events-none" aria-hidden />
                <div className="relative text-center">
                  <Calendar className="h-16 w-16 text-brand-mid mx-auto mb-4" />
                  <h4 className="text-4xl font-bold text-brand-deep mb-2">2022</h4>
                  <p className="text-gray-700 font-medium">Tahun Pendirian</p>
                  <div className="mt-6 grid grid-cols-2 gap-4">
                    <div className="text-center rounded-xl bg-white/70 px-3 py-3">
                      <div className="text-2xl font-bold text-brand-mid"><CountUp value={100} suffix="+" /></div>
                      <div className="text-sm text-gray-600">Anak Dipercayakan</div>
                    </div>
                    <div className="text-center rounded-xl bg-white/70 px-3 py-3">
                      <div className="text-2xl font-bold text-[#8A6A1F]"><CountUp value={95} suffix="%" /></div>
                      <div className="text-sm text-gray-600">Tingkat Kepuasan</div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Visi */}
          <ScrollReveal>
            <div className="text-center mb-20">
              <div className="relative overflow-hidden bg-gradient-to-br from-[#E0F7FA] to-[#FFF6DD] border border-[#B2EBF2] rounded-3xl p-8 md:p-12 max-w-4xl mx-auto shadow-lg">
                <div className="absolute -bottom-12 -left-12 w-44 h-44 rounded-full bg-brand-gold/20 blur-2xl pointer-events-none" aria-hidden />
                <div className="relative">
                  <h3 className="text-3xl font-bold text-gray-900 mb-6">Visi Kami</h3>
                  <p className="text-xl md:text-2xl text-brand-deep font-medium leading-relaxed">
                    &ldquo;Menjadi tempat pengasuhan anak yang Islami, aman dan menyenangkan untuk membentuk anak yang cerdas,
                    berakhlak mulia, dan penuh kasih sayang.&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Misi */}
          <div>
            <ScrollReveal>
              <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">Misi Kami</h3>
            </ScrollReveal>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {visiMisi.map((item, index) => (
                <ScrollReveal key={index} delayMs={index * 100} className="h-full">
                  <SpotlightCard className="group h-full text-center border-0 bg-white p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div className="mx-auto mb-4 w-16 h-16 bg-[#E0F7FA] rounded-full flex items-center justify-center transition-all duration-300 group-hover:rotate-6 group-hover:bg-[#FFF6DD]">
                      {item.icon}
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">{item.title}</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                  </SpotlightCard>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tujuan Kami */}
      <section className="relative overflow-hidden py-20 md:py-24 bg-gradient-to-b from-[#F3FAFB] to-white">
        <div className="absolute -bottom-20 -left-24 w-[340px] h-[340px] rounded-full blur-3xl bg-brand-gold/10 pointer-events-none" aria-hidden />
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className={`text-3xl md:text-4xl font-bold mb-4 pb-1 ${GRADIENT_HEADING}`}>
                Komitmen Kami untuk Buah Hati Anda
              </h2>
              <p className="text-lg md:text-xl text-gray-600">
                Lima tujuan utama yang menjadi fokus dalam setiap program kami
              </p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {tujuanUtama.map((item, index) => (
              <ScrollReveal key={index} delayMs={index * 100} className="h-full">
                <SpotlightCard className="group h-full border-0 bg-white p-6 text-center shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Keunggulan Kompetitif */}
      <section className="relative overflow-hidden py-20 md:py-24 bg-white">
        <div className="absolute top-20 -right-24 w-[320px] h-[320px] rounded-full blur-3xl bg-brand/10 pointer-events-none" aria-hidden />
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className={`text-3xl md:text-4xl font-bold mb-4 pb-1 ${GRADIENT_HEADING}`}>
                Keunggulan yang Membuat Kami Berbeda
              </h2>
              <p className="text-lg md:text-xl text-gray-600">
                Empat pilar yang menjadikan kami pilihan terbaik untuk buah hati Anda
              </p>
            </div>
          </ScrollReveal>

          <div className="space-y-10 md:space-y-12">
            {keunggulanKompetitif.map((item, index) => (
              <div key={index} className={`grid lg:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                <ScrollReveal className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <SpotlightCard className="h-full border-0 bg-white p-6 md:p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-12 h-12 bg-[#E0F7FA] rounded-full flex items-center justify-center flex-shrink-0">
                        <Award className="h-6 w-6 text-brand-mid" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900">{item.title}</h3>
                    </div>
                    <p className="text-gray-600 text-lg mb-6">{item.description}</p>
                    <ul className="space-y-3">
                      {item.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start space-x-3">
                          <CheckCircle className="h-5 w-5 text-brand-mid flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </ScrollReveal>
                <ScrollReveal delayMs={150} className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                  <div className="relative overflow-hidden bg-gradient-to-br from-[#E0F7FA] to-[#FFF6DD] border border-[#B2EBF2] rounded-3xl p-8 text-center">
                    <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-brand-gold/20 blur-2xl pointer-events-none" aria-hidden />
                    <div className="relative">
                      <div className="text-6xl mb-4">
                        {index === 0 ? '🏆' : index === 1 ? '🎯' : index === 2 ? '🏠' : '🤝'}
                      </div>
                      <h4 className="text-2xl font-bold text-brand-deep mb-2">
                        {index === 0 ? 'Terpercaya' : index === 1 ? 'Holistik' : index === 2 ? 'Strategis' : 'Partnership'}
                      </h4>
                      <p className="text-gray-700">
                        {index === 0 ? 'Pengalaman dan dedikasi' :
                         index === 1 ? 'Pendekatan menyeluruh' :
                         index === 2 ? 'Lokasi dan akses mudah' :
                         'Komunikasi dan kerjasama'}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pendekatan Pembelajaran */}
      <section className="relative overflow-hidden py-20 md:py-24 bg-gradient-to-b from-[#E0F7FA]/70 to-white">
        <div className="absolute top-10 -right-20 w-[300px] h-[300px] rounded-full blur-3xl bg-brand-gold/15 animate-mk-drift pointer-events-none" aria-hidden />
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className={`text-3xl md:text-4xl font-bold mb-4 pb-1 ${GRADIENT_HEADING}`}>
                Metode Pembelajaran yang Terbukti Efektif
              </h2>
              <p className="text-lg md:text-xl text-gray-600">
                Lima pilar pembelajaran yang mengembangkan seluruh aspek tumbuh kembang anak
              </p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {pilarPembelajaran.map((pilar, index) => (
              <ScrollReveal key={index} delayMs={index * 100} className={`h-full ${index === 4 ? 'sm:col-span-2 lg:col-span-1 lg:col-start-2' : ''}`}>
                <SpotlightCard className="group h-full border-0 bg-white p-0 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className={`h-2 bg-gradient-to-r ${
                    pilar.color === 'blue' ? 'from-brand to-brand-mid' :
                    pilar.color === 'green' ? 'from-brand-mid to-brand-deep' :
                    pilar.color === 'purple' ? 'from-brand-gold to-[#8A6A1F]' :
                    pilar.color === 'orange' ? 'from-[#F3D58A] to-brand-gold' :
                    'from-brand-deep to-[#004D52]'
                  }`}></div>
                  <div className="p-6">
                    <div className="text-center pb-4">
                      <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                        {pilar.icon}
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900">{pilar.title}</h3>
                    </div>
                    <ul className="space-y-3">
                      {pilar.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start space-x-3">
                          <CheckCircle className={`h-4 w-4 flex-shrink-0 mt-0.5 ${
                            pilar.color === 'blue' ? 'text-brand-mid' :
                            pilar.color === 'green' ? 'text-brand-deep' :
                            pilar.color === 'purple' ? 'text-[#8A6A1F]' :
                            pilar.color === 'orange' ? 'text-[#8A6A1F]' :
                            'text-brand-mid'
                          }`} />
                          <span className="text-gray-700 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Komitmen Kualitas */}
      <section className="relative overflow-hidden py-20 md:py-24 bg-white">
        <div className="absolute -bottom-20 -left-24 w-[320px] h-[320px] rounded-full blur-3xl bg-brand/10 pointer-events-none" aria-hidden />
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className={`text-3xl md:text-4xl font-bold mb-4 pb-1 ${GRADIENT_HEADING}`}>
                Standar Kualitas yang Tidak Berkompromi
              </h2>
              <p className="text-lg md:text-xl text-gray-600">
                Jaminan kualitas terbaik dalam setiap aspek layanan kami
              </p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              { icon: "✅", title: "Standar Pengasuhan", desc: "SOP lengkap untuk semua aktivitas" },
              { icon: "🛡️", title: "Keamanan Maksimal", desc: "CCTV 24 jam di seluruh area" },
              { icon: "🏥", title: "Kesehatan Terjaga", desc: "Klinik kesehatan in-house" },
              { icon: "🏠", title: "Fasilitas Premium", desc: "Ruangan ber-AC untuk kenyamanan" }
            ].map((item, index) => (
              <ScrollReveal key={index} delayMs={index * 100} className="h-full">
                <SpotlightCard className="h-full text-center border-0 bg-[#F3FAFB] p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pencapaian */}
      <div className="bg-white text-brand-deep" aria-hidden>
        <WaveDivider />
      </div>
      <section className="relative overflow-hidden py-20 md:py-24 bg-gradient-to-b from-brand-deep to-[#004D52]">
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)',
              backgroundSize: '28px 28px',
            }}
          />
          <div className="absolute -top-20 -left-16 w-[320px] h-[320px] rounded-full blur-3xl bg-brand/25 animate-mk-drift" />
          <div className="absolute -bottom-24 -right-16 w-[320px] h-[320px] rounded-full blur-3xl bg-brand-gold/25 animate-mk-drift" style={{ animationDelay: '-8s' }} />
        </div>
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Kepercayaan yang Terus Bertumbuh
              </h2>
              <p className="text-lg md:text-xl text-[#B2EBF2]">
                Pencapaian yang membanggakan berkat kepercayaan keluarga-keluarga di Rewwin
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {[
              { number: "100+", label: "Keluarga Terdaftar", icon: "👨‍👩‍👧‍👦" },
              { number: "95%+", label: "Tingkat Kepuasan", icon: "⭐" },
              { number: "0", label: "Zero Incident Keamanan", icon: "🛡️" },
              { number: "#1", label: "Referensi Daycare Islami", icon: "🏆" }
            ].map((stat, index) => (
              <ScrollReveal key={index} delayMs={index * 100} className="h-full">
                <div className="h-full text-center rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-4 md:p-6 hover:bg-white/20 hover:-translate-y-1 transition-all duration-300">
                  <div className="text-4xl mb-4">{stat.icon}</div>
                  <div className="text-3xl md:text-4xl font-bold text-[#F3D58A] mb-2">{renderStat(stat.number)}</div>
                  <div className="text-[#B2EBF2]">{stat.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
        <div className="absolute bottom-0 inset-x-0 text-white" aria-hidden>
          <WaveDivider />
        </div>
      </section>

      {/* Call to Action */}
      <section className="relative overflow-hidden py-20 md:py-24 bg-white">
        <div className="absolute top-10 -left-24 w-[320px] h-[320px] rounded-full blur-3xl bg-brand-gold/10 pointer-events-none" aria-hidden />
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <ScrollReveal>
              <h2 className={`text-3xl md:text-4xl font-bold mb-4 pb-1 ${GRADIENT_HEADING}`}>
                Bergabunglah dengan Keluarga Besar Al Muhajirin
              </h2>
              <p className="text-lg md:text-xl text-gray-600 mb-10">
                Jadilah bagian dari komunitas orang tua yang mempercayakan pendidikan anak kepada kami.
                Hubungi kami hari ini untuk konsultasi gratis dan kunjungan fasilitas.
              </p>
            </ScrollReveal>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {[
                { icon: <Phone className="h-8 w-8" />, title: "Konsultasi Gratis", desc: "Diskusi kebutuhan anak" },
                { icon: <Home className="h-8 w-8" />, title: "Kunjungan Fasilitas", desc: "Tour lengkap dan gratis" },
                { icon: <Users className="h-8 w-8" />, title: "Trial Class", desc: "Mencoba program kami" },
                { icon: <BookOpen className="h-8 w-8" />, title: "Program Lengkap", desc: "Penjelasan detail program" }
              ].map((service, index) => (
                <ScrollReveal key={index} delayMs={index * 100} className="h-full">
                  <SpotlightCard className="group h-full text-center border-0 bg-[#F3FAFB] p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div className="w-16 h-16 bg-[#E0F7FA] group-hover:bg-gradient-to-br group-hover:from-brand group-hover:to-brand-deep group-hover:text-white rounded-full flex items-center justify-center mx-auto mb-4 text-brand-mid transition-all duration-300 group-hover:rotate-6">
                      {service.icon}
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">{service.title}</h3>
                    <p className="text-gray-600 text-sm">{service.desc}</p>
                  </SpotlightCard>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={handleWhatsAppClick}
                  size="lg"
                  className="w-full sm:w-auto bg-brand-deep hover:bg-brand-mid text-white px-8 py-4 text-lg hover:-translate-y-0.5 transition-all duration-300"
                >
                  WhatsApp Kami Sekarang
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto px-8 py-4 text-lg border-2 border-brand-deep text-brand-deep hover:bg-brand-deep hover:text-white hover:-translate-y-0.5 transition-all duration-300"
                >
                  <Link href="/fasilitas">Lihat Fasilitas Kami</Link>
                </Button>
              </div>

              <div className="mt-8 p-6 bg-gradient-to-br from-[#E0F7FA] to-[#F3FAFB] border border-[#B2EBF2] rounded-2xl shadow-sm">
                <p className="text-brand-deep font-semibold mb-2">Alamat Lengkap</p>
                <p className="text-gray-700">Jl. Rajawali No. 207 RT 11 RW 06, Rewwin, Waru, Sidoarjo</p>
                <p className="text-gray-700">0813-1466-191 (Ustadzah Iin)</p>
                <p className="text-gray-700">Senin - Jumat: 07:00 - 17:00 WIB</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
