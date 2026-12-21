// src/app/units/daycare/page.tsx
'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Phone, MapPin, Clock, Star, Users, Shield, Heart, BookOpen, CheckCircle, ArrowRight, Quote } from 'lucide-react';
import { AuroraBackground, ScrollReveal, SpotlightCard, CountUp, GradientButton } from '@/components/motion';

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

/**
 * Homepage for Daycare Al Muhajirin Rewwin
 * Indonesian interface with Islamic values and comprehensive daycare information
 */
export default function DaycareHomePage() {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/6281314661918?text=Assalamualaikum,%20saya%20ingin%20bertanya%20tentang%20Daycare%20Al%20Muhajirin%20Rewwin', '_blank');
  };

  const keunggulanUtama = [
    {
      icon: <Heart className="h-8 w-8 text-[#00838F] group-hover:text-white transition-colors" />,
      title: "Pendidikan Karakter Islami",
      description: "Pembiasaan ibadah sejak dini, hafalan surah pendek & doa harian, kisah-kisah teladan Nabi, pembelajaran akhlakul karimah"
    },
    {
      icon: <Users className="h-8 w-8 text-[#00838F] group-hover:text-white transition-colors" />,
      title: "Tim Pengasuh Berpengalaman",
      description: "Kepala daycare S.Pd dengan 20+ tahun pengalaman, tim pengasuh bersertifikat PAUD, rasio pengasuh dan anak yang ideal"
    },
    {
      icon: <Shield className="h-8 w-8 text-[#00838F] group-hover:text-white transition-colors" />,
      title: "Fasilitas Lengkap & Aman",
      description: "Ruangan ber-AC untuk kenyamanan, CCTV 24 jam untuk keamanan, klinik kesehatan in-house, playground yang aman dan edukatif"
    },
    {
      icon: <BookOpen className="h-8 w-8 text-[#00838F] group-hover:text-white transition-colors" />,
      title: "Program Holistik",
      description: "Stimulasi 6 aspek perkembangan, makan bergizi & snack sehat, kegiatan motorik & kreativitas, toilet training & kemandirian"
    }
  ];

  const paketLayanan = [
    {
      title: "FULLDAY",
      icon: "🌅",
      subtitle: "Untuk anak usia 3 bulan - 3 tahun",
      schedule: "07.00 - 17.00 WIB",
      features: [
        "Makan 2x + Snack sore",
        "Program pembelajaran lengkap",
        "Tidur siang teratur",
        "Stimulasi 6 aspek perkembangan"
      ],
      price: "Mulai dari Rp 1.400.000/bulan",
      popular: true
    },
    {
      title: "AFTER SCHOOL",
      icon: "🎒",
      subtitle: "Untuk anak usia 2 - 6 tahun",
      schedule: "setelah sekolah - 17.00 WIB",
      features: [
        "Makan 1x + Snack sore",
        "Bimbingan PR & aktivitas",
        "Program pengembangan bakat",
        "Pembentukan karakter Islami"
      ],
      price: "Mulai dari Rp 900.000/bulan",
      popular: false
    },
    {
      title: "HARIAN",
      icon: "☀️",
      subtitle: "Untuk kebutuhan fleksibel",
      schedule: "Sesuai kebutuhan",
      features: [
        "Pembayaran per hari",
        "Fasilitas sama dengan fullday",
        "Cocok untuk jadwal tidak tetap",
        "Tetap berkualitas"
      ],
      price: "Mulai dari Rp 80.000/hari",
      popular: false
    }
  ];

  const jadwalKegiatan = [
    { time: "07.00-07.30", activity: "Penyambutan & morning check", icon: "👋" },
    { time: "07.30-08.00", activity: "Doa bersama & fisik motorik", icon: "🤲" },
    { time: "08.00-08.30", activity: "Sarapan & toilet training", icon: "🍽️" },
    { time: "08.30-10.00", activity: "Pembelajaran terprogram", icon: "📚" },
    { time: "10.30-11.00", activity: "Sosialisasi & bermain", icon: "🎈" },
    { time: "11.30-12.00", activity: "Makan siang", icon: "🍛" },
    { time: "12.00-15.00", activity: "Tidur siang", icon: "😴" },
    { time: "15.00-16.00", activity: "Mandi sore & Shalat Ashar", icon: "🛁" },
    { time: "16.00-17.00", activity: "Snack & mengaji (TPQ)", icon: "📖" },
  ];

  const testimoni = [
    {
      name: "Bunda Sari",
      child: "Aisha (3 tahun)",
      text: "Alhamdulillah, sejak di Daycare Al Muhajirin, anak saya jadi lebih mandiri dan hafal banyak doa. Pengasuhnya sabar dan profesional.",
      rating: 5,
    },
    {
      name: "Bunda Maya",
      child: "Kenji (2 tahun)",
      text: "Tim pengasuhnya kompak dan komunikatif. Setiap hari saya dapat laporan detail tentang aktivitas anak. Sangat membantu kami memahami perkembangan anak.",
      rating: 5,
    },
    {
      name: "Bunda Fitri",
      child: "Zahra (18 bulan)",
      text: "Yang saya suka, pengasuhnya benar-benar menerapkan nilai-nilai Islam dalam keseharian. Anak saya jadi rajin berdoa dan suka bercerita tentang kisah Nabi.",
      rating: 5,
    }
  ];

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#E0F7FA] via-white to-[#FFF6DD] py-20 md:py-32 overflow-hidden">
        <AuroraBackground tone="mixed" />
        {/* Dekorasi: pola titik, lingkaran berputar, blob merah muda */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(0,131,143,0.18) 1px, transparent 0)',
              backgroundSize: '26px 26px',
            }}
          />
          <div className="absolute bottom-10 left-1/4 w-[260px] h-[260px] rounded-full blur-3xl bg-pink-300/25 animate-mk-drift" style={{ animationDelay: '-5s' }} />
          <div className="absolute top-16 -left-20 w-72 h-72 border-2 border-dashed border-[#00BCD4]/30 rounded-full animate-mk-spin-slow hidden sm:block" />
          <div className="absolute -bottom-24 right-0 w-96 h-96 border border-[#C9A24B]/30 rounded-full animate-mk-spin-slow hidden md:block" />
        </div>
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <ScrollReveal>
                <Badge className="mb-4 bg-[#C9A24B]/20 text-[#6B4F0E] border border-[#C9A24B]/40 hover:bg-[#C9A24B]/30">Daycare Terpercaya Sejak 2022</Badge>
              </ScrollReveal>
              <ScrollReveal delayMs={100}>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                  Tempat Terbaik untuk{' '}
                  <span className="bg-gradient-to-r from-[#006064] via-[#00838F] to-[#C9A24B] bg-clip-text text-transparent">
                    Tumbuh Kembang
                  </span>{' '}
                  Si Kecil
                </h1>
              </ScrollReveal>
              <ScrollReveal delayMs={200}>
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  Daycare Al Muhajirin Rewwin - Solusi terpercaya bagi Ayah Bunda yang bekerja. Kami memberikan pengasuhan penuh kasih sayang, pembelajaran yang menyenangkan, dan lingkungan Islami yang aman untuk buah hati Anda.
                </p>
              </ScrollReveal>
              <ScrollReveal delayMs={300}>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Button
                    onClick={handleWhatsAppClick}
                    size="lg"
                    className="relative overflow-hidden bg-[#006064] hover:bg-[#00838F] text-white px-8 py-4 text-lg shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
                  >
                    DAFTAR SEKARANG
                    <span aria-hidden className="pointer-events-none absolute inset-y-0 w-14 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-mk-shine" />
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="px-8 py-4 text-lg border-2 border-[#006064] text-[#006064] bg-white/70 hover:bg-[#006064] hover:text-white hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <Link href="/fasilitas">LIHAT FASILITAS</Link>
                  </Button>
                </div>
              </ScrollReveal>
            </div>
            <ScrollReveal delayMs={250} y={30}>
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                <div className="bg-gradient-to-br from-[#00BCD4] via-[#00838F] to-[#006064] rounded-3xl p-8 shadow-2xl">
                  <div className="bg-white rounded-2xl p-6 text-center">
                    <div className="text-6xl mb-4 inline-block animate-mk-float">🏠</div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">Lingkungan Aman & Nyaman</h3>
                    <p className="text-gray-600">Fasilitas premium dengan pengasuhan penuh kasih sayang</p>
                    <div className="mt-6 flex justify-center space-x-2 sm:space-x-4">
                      <div className="text-center rounded-xl bg-[#E0F7FA] px-3 py-2">
                        <div className="text-2xl font-bold text-[#006064]"><CountUp value={20} suffix="+" /></div>
                        <div className="text-sm text-gray-600">Tahun Pengalaman</div>
                      </div>
                      <div className="text-center rounded-xl bg-[#E0F7FA] px-3 py-2">
                        <div className="text-2xl font-bold text-[#00838F]"><CountUp value={100} suffix="+" /></div>
                        <div className="text-sm text-gray-600">Anak Terdaftar</div>
                      </div>
                      <div className="text-center rounded-xl bg-[#FFF6DD] px-3 py-2">
                        <div className="text-2xl font-bold text-[#8A6A1F]"><CountUp value={95} suffix="%" /></div>
                        <div className="text-sm text-gray-600">Kepuasan Ortu</div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Floating elements */}
                <div className="absolute -top-4 -left-4 w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center text-2xl shadow-lg animate-mk-float">
                  🌟
                </div>
                <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-pink-400 rounded-full flex items-center justify-center text-xl shadow-lg animate-mk-float" style={{ animationDelay: '-3s' }}>
                  ❤️
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Mengapa Memilih Daycare Al Muhajirin */}
      <section className="relative py-20 bg-white overflow-hidden">
        <div className="absolute -top-24 -right-24 w-[340px] h-[340px] rounded-full blur-3xl bg-[#00BCD4]/10 pointer-events-none" aria-hidden />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className={`text-3xl md:text-4xl font-bold mb-4 pb-1 ${GRADIENT_HEADING}`}>
                Mengapa Ribuan Orang Tua Mempercayakan Buah Hati Mereka Kepada Kami?
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Kami berkomitmen memberikan yang terbaik dengan standar internasional dan nilai-nilai Islami
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {keunggulanUtama.map((item, index) => (
              <ScrollReveal key={index} delayMs={index * 100} className="h-full">
                <SpotlightCard className="h-full group text-center p-6 border-0 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="mx-auto mb-4 w-16 h-16 bg-[#E0F7FA] group-hover:bg-gradient-to-br group-hover:from-[#00BCD4] group-hover:to-[#006064] rounded-full flex items-center justify-center transition-all duration-300 group-hover:rotate-6">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-semibold leading-none tracking-tight text-gray-900 mb-4">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Paket Layanan */}
      <section className="relative bg-white">
        <div className="text-[#F3FAFB]" aria-hidden>
          <WaveDivider className="!h-8 md:!h-12" />
        </div>
        <div className="bg-gradient-to-b from-[#F3FAFB] to-white -mt-px py-20 relative overflow-hidden">
          <div className="absolute -bottom-20 -left-24 w-[340px] h-[340px] rounded-full blur-3xl bg-[#C9A24B]/10 pointer-events-none" aria-hidden />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <ScrollReveal>
              <div className="text-center mb-16">
                <h2 className={`text-3xl md:text-4xl font-bold mb-4 pb-1 ${GRADIENT_HEADING}`}>
                  Pilihan Layanan Sesuai Kebutuhan Keluarga Anda
                </h2>
                <p className="text-xl text-gray-600">
                  Tiga paket fleksibel dengan kualitas terjamin
                </p>
              </div>
            </ScrollReveal>

            <div className="grid md:grid-cols-3 gap-8">
              {paketLayanan.map((paket, index) => (
                <ScrollReveal key={index} delayMs={index * 120} className="h-full">
                  <Card className={`relative h-full hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 ${paket.popular ? 'ring-2 ring-[#C9A24B] md:scale-105 shadow-xl' : ''}`}>
                    {paket.popular && (
                      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                        <Badge className="bg-[#006064] text-white px-4 py-1 shadow-md">TERPOPULER</Badge>
                      </div>
                    )}
                    <CardHeader className="text-center pb-4">
                      <div className="text-4xl mb-2">{paket.icon}</div>
                      <CardTitle className="text-2xl font-bold text-gray-900">{paket.title}</CardTitle>
                      <CardDescription className="text-gray-600 font-medium">{paket.subtitle}</CardDescription>
                      <div className="bg-[#E0F7FA] rounded-lg p-3 mt-4">
                        <Clock className="h-5 w-5 text-[#00838F] mx-auto mb-2" />
                        <p className="text-[#006064] font-medium">{paket.schedule}</p>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        {paket.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center space-x-3">
                            <CheckCircle className="h-5 w-5 text-[#00838F] flex-shrink-0" />
                            <span className="text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                      <div className="pt-4 border-t">
                        <p className="text-2xl font-bold text-[#006064] text-center">{paket.price}</p>
                      </div>
                      <Button
                        onClick={handleWhatsAppClick}
                        className="w-full bg-[#006064] hover:bg-[#00838F] text-white transition-colors"
                      >
                        Konsultasi Program
                      </Button>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal>
              <div className="text-center mt-12">
                <GradientButton
                  onClick={handleWhatsAppClick}
                  className="h-14 px-12 text-base rounded-full shadow-lg"
                >
                  KONSULTASI GRATIS SEKARANG
                </GradientButton>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Jadwal Kegiatan Harian */}
      <section className="relative py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className={`text-3xl md:text-4xl font-bold mb-4 pb-1 ${GRADIENT_HEADING}`}>
                Setiap Momen Adalah Pembelajaran Berharga
              </h2>
              <p className="text-xl text-gray-600">
                Rutinitas harian yang terstruktur namun menyenangkan
              </p>
            </div>
          </ScrollReveal>

          <div className="max-w-4xl mx-auto">
            <div className="relative space-y-5">
              {/* Garis waktu vertikal */}
              <div className="absolute left-7 sm:left-8 -translate-x-1/2 top-8 bottom-8 w-0.5 bg-gradient-to-b from-[#00BCD4] via-[#C9A24B] to-[#006064] opacity-60" aria-hidden />
              {jadwalKegiatan.map((item, index) => (
                <ScrollReveal key={index} delayMs={(index % 3) * 80} y={14}>
                  <div className="relative flex items-center gap-4 sm:gap-6">
                    <div className="relative z-10 flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-full bg-white text-2xl sm:text-3xl shadow-md ring-2 ring-[#00BCD4]/40">
                      {item.icon}
                    </div>
                    <div className="flex-1 p-4 sm:p-6 bg-[#F3FAFB] rounded-xl border border-transparent hover:border-[#00BCD4]/30 hover:bg-white hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="text-lg font-semibold text-gray-900">{item.activity}</p>
                        </div>
                        <div>
                          <Badge variant="outline" className="text-[#006064] border-[#006064] bg-white">{item.time}</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimoni */}
      <section className="relative py-20 bg-gradient-to-b from-[#E0F7FA]/70 to-white overflow-hidden">
        <div className="absolute top-10 -right-20 w-[300px] h-[300px] rounded-full blur-3xl bg-[#C9A24B]/15 animate-mk-drift pointer-events-none" aria-hidden />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className={`text-3xl md:text-4xl font-bold mb-4 pb-1 ${GRADIENT_HEADING}`}>
                Apa Kata Orang Tua Tentang Kami?
              </h2>
              <p className="text-xl text-gray-600">
                Kepuasan dan kepercayaan orang tua adalah prioritas utama kami
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {testimoni.map((item, index) => (
              <ScrollReveal key={index} delayMs={index * 120} className="h-full">
                <SpotlightCard className="h-full bg-white p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <Quote className="absolute -top-1 right-0 h-12 w-12 text-[#00BCD4]/15" aria-hidden />
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 italic">&ldquo;{item.text}&rdquo;</p>
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00BCD4] to-[#006064] flex items-center justify-center text-white font-bold">
                      {item.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{item.name}</p>
                      <p className="text-gray-600 text-sm">Ibu dari {item.child}</p>
                    </div>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lokasi & Kontak */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className={`text-3xl md:text-4xl font-bold mb-4 pb-1 ${GRADIENT_HEADING}`}>
                Kunjungi Kami Hari Ini!
              </h2>
              <p className="text-xl text-gray-600">
                Lokasi strategis di jantung perumahan Rewwin
              </p>
            </div>
          </ScrollReveal>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <ScrollReveal>
                <div className="flex items-start space-x-4 rounded-2xl p-3 -m-3 hover:bg-[#F3FAFB] transition-colors">
                  <div className="w-12 h-12 bg-[#00BCD4]/15 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-[#00838F]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Alamat Lengkap</h3>
                    <p className="text-gray-600">Jl. Rajawali No. 207 RT 11 RW 06<br />Rewwin, Waru, Sidoarjo<br />Jawa Timur 61256</p>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delayMs={100}>
                <div className="flex items-start space-x-4 rounded-2xl p-3 -m-3 hover:bg-[#F3FAFB] transition-colors">
                  <div className="w-12 h-12 bg-[#00BCD4]/15 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-[#00838F]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">WhatsApp</h3>
                    <p className="text-gray-600">0813-1466-191 (Ustadzah Iin)</p>
                    <Button
                      onClick={handleWhatsAppClick}
                      className="mt-2 bg-green-500 hover:bg-green-600 text-white shadow-md hover:shadow-lg transition-all"
                    >
                      Chat Sekarang
                    </Button>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delayMs={200}>
                <div className="flex items-start space-x-4 rounded-2xl p-3 -m-3 hover:bg-[#F3FAFB] transition-colors">
                  <div className="w-12 h-12 bg-[#C9A24B]/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="h-6 w-6 text-[#8A6A1F]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Jam Operasional</h3>
                    <p className="text-gray-600">Senin - Jumat: 07:00 - 17:00 WIB<br />Weekend: Tutup (Emergency Contact Tersedia)</p>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            <ScrollReveal delayMs={150} y={28}>
              <div className="relative overflow-hidden bg-gradient-to-br from-[#E0F7FA] to-[#F3FAFB] border border-[#B2EBF2] rounded-2xl p-8 text-center shadow-lg">
                <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-[#00BCD4]/15 blur-2xl pointer-events-none" aria-hidden />
                <div className="relative">
                  <div className="text-6xl mb-4 inline-block animate-mk-float">🗺️</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Peta Lokasi</h3>
                  <p className="text-gray-600 mb-6">
                    Lokasi strategis, mudah dijangkau dari berbagai daerah di Sidoarjo dan Surabaya
                  </p>
                  <Button
                    asChild
                    className="w-full bg-[#006064] hover:bg-[#00838F] transition-colors"
                  >
                    <Link href="/kontak">Lihat Peta Detail</Link>
                  </Button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="relative bg-white">
        <div className="text-[#006064]" aria-hidden>
          <WaveDivider />
        </div>
        <div className="relative overflow-hidden bg-gradient-to-b from-[#006064] to-[#004D52] -mt-px py-20">
          <div className="absolute inset-0 pointer-events-none" aria-hidden>
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)',
                backgroundSize: '28px 28px',
              }}
            />
            <div className="absolute -top-20 -left-16 w-[320px] h-[320px] rounded-full blur-3xl bg-[#00BCD4]/25 animate-mk-drift" />
            <div className="absolute -bottom-24 -right-16 w-[320px] h-[320px] rounded-full blur-3xl bg-[#C9A24B]/25 animate-mk-drift" style={{ animationDelay: '-8s' }} />
            <div className="absolute top-8 right-10 w-48 h-48 border border-white/15 rounded-full animate-mk-spin-slow hidden sm:block" />
          </div>
          <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <ScrollReveal>
              <div className="mx-auto mb-6 h-1 w-16 rounded-full bg-[#C9A24B]"></div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Hubungi Kami Sekarang untuk Jadwalkan Kunjungan
              </h2>
              <p className="text-xl text-[#B2EBF2] mb-8 max-w-3xl mx-auto">
                Berikan yang terbaik untuk buah hati Anda. Tim kami siap membantu Anda menemukan program yang tepat.
              </p>
            </ScrollReveal>
            <ScrollReveal delayMs={150}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={handleWhatsAppClick}
                  size="lg"
                  className="relative overflow-hidden bg-white text-[#006064] hover:bg-gray-100 px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
                >
                  WhatsApp Kami Sekarang
                  <ArrowRight className="ml-2 h-5 w-5" />
                  <span aria-hidden className="pointer-events-none absolute inset-y-0 w-14 bg-gradient-to-r from-transparent via-[#00BCD4]/30 to-transparent animate-mk-shine" />
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-[#006064] px-8 py-4 text-lg font-semibold hover:-translate-y-0.5 transition-all duration-300"
                >
                  <Link href="/biaya-pendaftaran">Lihat Biaya & Pendaftaran</Link>
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
