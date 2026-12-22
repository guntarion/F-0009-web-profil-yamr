// src/app/units/masjid/kajian/page.tsx
'use client';

import React from 'react';
import Image from 'next/image';
import { ScrollReveal, SpotlightCard } from '@/components/motion';
import {
  BookOpen,
  Clock,
  Users,
  MapPin,
  Calendar,
  MessageCircle,
  GraduationCap,
  ArrowRight,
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

export default function KajianPage() {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/6282126380665?text=Assalamualaikum,%20saya%20ingin%20bertanya%20tentang%20jadwal%20kajian%20Masjid%20Al%20Muhajirin%20Rewwin', '_blank');
  };

  const kajianSchedule = [
    {
      id: 'sabtu',
      day: 'Sabtu',
      time: "Ba'da Subuh",
      title: 'Kitab Riyadhus Shalihin',
      ustadz: 'Ust. H. Ma\'ruf Nur Salam, LC.',
      description: 'Pembahasan kitab Riyadhus Shalihin karya Imam An-Nawawi yang berisi hadits-hadits pilihan tentang akhlak dan adab.',
      color: 'from-[#00BCD4] to-[#006064]',
      bgColor: 'bg-[#00BCD4]/10',
    },
    {
      id: 'ahad-subuh',
      day: 'Ahad',
      time: "Ba'da Subuh",
      title: 'Aqidah',
      ustadz: 'Ust. H. M. Nur Yasin Zain, LC.',
      description: 'Kajian tentang dasar-dasar aqidah Islam yang shahih berdasarkan Al-Qur\'an dan Sunnah.',
      color: 'from-[#4CAF50] to-[#2E7D32]',
      bgColor: 'bg-[#4CAF50]/10',
    },
    {
      id: 'ahad-maghrib',
      day: 'Ahad',
      time: "Ba'da Maghrib",
      title: 'TARJIM (Belajar Menterjemahkan Al-Qur\'an)',
      ustadz: 'Ust. H. M. Sya\'roni, M.Pd.I.',
      description: 'Program belajar menterjemahkan Al-Qur\'an secara langsung untuk memahami makna ayat-ayat suci.',
      color: 'from-[#9C27B0] to-[#6A1B9A]',
      bgColor: 'bg-[#9C27B0]/10',
    },
    {
      id: 'selasa',
      day: 'Selasa',
      time: "Ba'da Maghrib",
      title: 'TAHSIN (Belajar Memperbaiki Bacaan Al-Qur\'an)',
      ustadz: 'Ust. M. Ramdhani, SP. MM.',
      description: 'Program perbaikan bacaan Al-Qur\'an dengan metode yang sistematis dan mudah dipahami.',
      color: 'from-[#FF9800] to-[#E65100]',
      bgColor: 'bg-[#FF9800]/10',
    },
    {
      id: 'rabu',
      day: 'Rabu',
      time: "Ba'da Maghrib",
      title: 'Tadabbur Al-Qur\'an',
      ustadz: 'Ust. H. Nur Halim, M.Pd.',
      description: 'Kajian mendalam tentang makna dan hikmah dari ayat-ayat Al-Qur\'an untuk diamalkan dalam kehidupan sehari-hari.',
      color: 'from-[#00BCD4] to-[#006064]',
      bgColor: 'bg-[#00BCD4]/10',
    },
    {
      id: 'kamis',
      day: 'Kamis',
      time: "Ba'da Subuh",
      title: 'Kajian Tematik',
      ustadz: 'Ust. H. Asmara Tambunan',
      description: 'Kajian dengan tema yang bervariasi sesuai kebutuhan jamaah dan isu-isu kontemporer.',
      color: 'from-[#4CAF50] to-[#2E7D32]',
      bgColor: 'bg-[#4CAF50]/10',
    },
  ];

  const ustadzList = [
    {
      name: 'Ust. H. Ma\'ruf Nur Salam, LC.',
      specialty: 'Hadits & Fiqih',
      kajian: 'Kitab Riyadhus Shalihin',
    },
    {
      name: 'Ust. H. M. Nur Yasin Zain, LC.',
      specialty: 'Aqidah',
      kajian: 'Kajian Aqidah',
    },
    {
      name: 'Ust. H. M. Sya\'roni, M.Pd.I.',
      specialty: 'Bahasa Arab & Terjemah',
      kajian: 'TARJIM',
    },
    {
      name: 'Ust. M. Ramdhani, SP. MM.',
      specialty: 'Tahsin & Tajwid',
      kajian: 'TAHSIN',
    },
    {
      name: 'Ust. H. Nur Halim, M.Pd.',
      specialty: 'Tafsir',
      kajian: 'Tadabbur Al-Qur\'an',
    },
    {
      name: 'Ust. H. Asmara Tambunan',
      specialty: 'Tematik',
      kajian: 'Kajian Tematik',
    },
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
                <BookOpen className="h-5 w-5 text-[#E6C877]" />
                <span className="text-sm font-medium">Jadwal Kajian</span>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={100}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Kajian Rutin Mingguan
              </h1>
            </ScrollReveal>

            <ScrollReveal delayMs={200}>
              <p className="text-lg md:text-xl text-white/90 leading-relaxed mb-8">
                Hadirilah kajian rutin untuk menambah ilmu dan mendekatkan diri kepada Allah SWT.
                Setiap langkah ke masjid adalah pahala.
              </p>
            </ScrollReveal>

            <ScrollReveal delayMs={300}>
              <div className="flex flex-wrap justify-center gap-3 text-white text-sm">
                <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2">
                  <MapPin className="h-4 w-4 text-[#E6C877]" />
                  <span>Masjid Al Muhajirin Rewwin</span>
                </div>
                <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2">
                  <Calendar className="h-4 w-4 text-[#E6C877]" />
                  <span>6+ Kajian per Minggu</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        <div className="absolute bottom-0 inset-x-0 text-white" aria-hidden>
          <WaveDivider />
        </div>
      </section>

      {/* Schedule Section */}
      <section className="relative py-20 md:py-24 bg-white overflow-hidden">
        <div className="absolute -top-20 -right-24 w-[360px] h-[360px] rounded-full blur-3xl bg-[#00BCD4]/10 pointer-events-none" aria-hidden />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className={`text-3xl md:text-4xl font-bold mb-4 pb-1 ${GRADIENT_HEADING}`}>
                Jadwal Kajian
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Pilih kajian sesuai minat dan kebutuhan Anda
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {kajianSchedule.map((kajian, index) => (
              <ScrollReveal key={kajian.id} delayMs={(index % 3) * 100} className="h-full">
              <div id={kajian.id} className="h-full scroll-mt-24">
              <SpotlightCard
                className="h-full p-0 bg-white shadow-lg group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-gray-100"
              >
                <div className={`h-2 bg-gradient-to-r ${kajian.color}`}></div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold text-white bg-gradient-to-r ${kajian.color}`}>
                      {kajian.day}
                    </span>
                    <span className="text-sm text-gray-500 flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {kajian.time}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3">{kajian.title}</h3>

                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">{kajian.description}</p>

                  <div className={`${kajian.bgColor} rounded-xl p-4`}>
                    <p className="text-sm font-medium text-gray-700 flex items-center">
                      <Users className="h-4 w-4 mr-2 text-[#006064]" />
                      {kajian.ustadz}
                    </p>
                  </div>
                </div>
              </SpotlightCard>
              </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Ustadz Section */}
      <section id="ustadz" className="relative py-20 md:py-24 bg-gradient-to-b from-gray-50 to-[#E0F7FA]/50 overflow-hidden scroll-mt-16">
        <div className="absolute -bottom-24 -left-24 w-[340px] h-[340px] rounded-full blur-3xl bg-[#C9A24B]/10 pointer-events-none" aria-hidden />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal>
            <div className="text-center mb-12">
              <div className="inline-flex items-center space-x-2 bg-[#4CAF50]/10 text-[#2E7D32] px-4 py-2 rounded-full mb-6">
                <GraduationCap className="h-5 w-5" />
                <span className="text-sm font-medium">Asatidz</span>
              </div>
              <h2 className={`text-3xl md:text-4xl font-bold mb-4 pb-1 ${GRADIENT_HEADING}`}>
                Para Ustadz Pengajar
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Belajar langsung dari para ustadz yang kompeten dan berpengalaman
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {ustadzList.map((ustadz, index) => (
              <ScrollReveal key={index} delayMs={(index % 3) * 100} className="h-full">
                <SpotlightCard className="h-full p-6 bg-white shadow-lg group border-white hover:border-[#00BCD4]/40 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="flex items-start space-x-4">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#00BCD4] to-[#006064] flex items-center justify-center flex-shrink-0 group-hover:rotate-6 transition-transform duration-300">
                      <GraduationCap className="h-7 w-7 text-white" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-gray-900 mb-1">{ustadz.name}</h3>
                      <p className="text-sm text-[#00838F] font-medium mb-2">{ustadz.specialty}</p>
                      <p className="text-sm text-gray-600">{ustadz.kajian}</p>
                    </div>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Materi Section */}
      <section id="materi" className="relative py-20 md:py-24 bg-white overflow-hidden scroll-mt-16">
        <div className="absolute -top-20 -right-24 w-[360px] h-[360px] rounded-full blur-3xl bg-[#00BCD4]/10 pointer-events-none" aria-hidden />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <ScrollReveal>
                <div className="inline-flex items-center space-x-2 bg-[#00BCD4]/10 text-[#006064] px-4 py-2 rounded-full mb-6">
                  <BookOpen className="h-5 w-5" />
                  <span className="text-sm font-medium">Materi Kajian</span>
                </div>
                <h2 className={`text-3xl md:text-4xl font-bold mb-6 pb-1 ${GRADIENT_HEADING}`}>
                  Berbagai Tema Kajian
                </h2>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Kajian di Masjid Al Muhajirin mencakup berbagai tema penting dalam Islam,
                  mulai dari aqidah, fiqih, akhlak, hingga tafsir Al-Qur&apos;an.
                </p>
              </ScrollReveal>

              <div className="space-y-2">
                {[
                  { title: 'Aqidah', desc: 'Dasar-dasar keimanan yang shahih' },
                  { title: 'Hadits', desc: 'Kitab Riyadhus Shalihin dan hadits pilihan' },
                  { title: 'Tahsin', desc: 'Perbaikan bacaan Al-Qur\'an' },
                  { title: 'Tarjim', desc: 'Belajar menterjemahkan Al-Qur\'an' },
                  { title: 'Tadabbur', desc: 'Memahami makna dan hikmah Al-Qur\'an' },
                  { title: 'Tematik', desc: 'Isu-isu kontemporer dalam Islam' },
                ].map((item, index) => (
                  <ScrollReveal key={index} delayMs={index * 70} y={12}>
                    <div className="flex items-start space-x-3 rounded-xl px-3 py-2 hover:bg-[#E0F7FA]/60 transition-colors">
                      <div className="w-2 h-2 bg-[#00BCD4] rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <span className="font-semibold text-gray-900">{item.title}</span>
                        <span className="text-gray-600"> - {item.desc}</span>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>

            <ScrollReveal delayMs={150} y={30}>
            <div className="relative">
              <div className="relative h-[320px] md:h-[400px] rounded-2xl overflow-hidden shadow-lg group">
                <Image
                  src="/images/masjid/tahsin.jpeg"
                  alt="Kajian di Masjid"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#006064]/60 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <p className="text-lg font-semibold">Kajian Rutin</p>
                  <p className="text-sm text-white/80">Belajar bersama untuk meningkatkan iman dan ilmu</p>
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
                Hadirilah Kajian Rutin
              </h2>
              <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
                Tidak ada syarat khusus untuk mengikuti kajian. Semua jamaah dipersilakan hadir.
                Mari bersama menuntut ilmu untuk bekal akhirat.
              </p>
            </ScrollReveal>
            <ScrollReveal delayMs={150}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={handleWhatsAppClick}
                  className="relative overflow-hidden flex items-center justify-center space-x-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>Tanya via WhatsApp</span>
                  <span aria-hidden className="pointer-events-none absolute inset-y-0 w-14 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-mk-shine" />
                </button>
                <a
                  href="https://maps.app.goo.gl/WBXFy8CczJ5o4us27"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-center space-x-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <MapPin className="h-5 w-5" />
                  <span>Lihat Lokasi</span>
                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
