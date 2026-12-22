// src/app/(WebsiteLayout)/program-layanan/page.tsx
'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Link from 'next/link';
import { ScrollReveal, SpotlightCard } from '@/components/motion';
import { Clock, Star, Users, Heart, BookOpen, CheckCircle, ArrowRight, Phone, Calendar, Target, Palette, Activity, Baby } from 'lucide-react';

/** Pembatas lengkung antar-section; warna mengikuti `text-*` dari induk. */
function WaveDivider({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className={`pointer-events-none block w-full h-10 md:h-16 ${className}`} aria-hidden>
      <path d="M0,44 C240,92 480,4 720,32 C960,60 1200,92 1440,40 L1440,80 L0,80 Z" fill="currentColor" />
    </svg>
  );
}

const GRADIENT_HEADING = 'bg-gradient-to-r from-brand-deep via-brand-mid to-brand bg-clip-text text-transparent';

/**
 * Program & Layanan page for Daycare Al Muhajirin Rewwin
 * Comprehensive information about all programs, services, and curriculum
 */
export default function ProgramLayananPage() {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/6281314661918?text=Assalamualaikum,%20saya%20ingin%20bertanya%20tentang%20Program%20%26%20Layanan%20Daycare%20Al%20Muhajirin%20Rewwin', '_blank');
  };

  const paketLayanan = [
    {
      title: "FULLDAY CARE",
      icon: "👶",
      ageRange: "Usia 3 Bulan - 3 Tahun",
      schedule: "07.00 - 17.00 WIB",
      features: [
        "Makan 2x + Snack sore (menu bergizi seimbang)",
        "Program pembelajaran terstruktur sesuai usia",
        "Tidur siang dengan tempat tidur individual",
        "Aktivitas fisik motorik dan kreativitas",
        "Pembiasaan ibadah dan akhlak Islami",
        "Toilet training untuk yang sudah siap",
        "Pengawasan kesehatan berkala"
      ],
      keunggulan: [
        "Stimulasi 6 aspek perkembangan secara optimal",
        "Rasio pengasuh 1:4 untuk perhatian maksimal",
        "Laporan harian perkembangan anak",
        "Konsultasi parenting gratis"
      ],
      price: "Mulai dari Rp 1.400.000/bulan",
      popular: true,
      color: "blue"
    },
    {
      title: "AFTER SCHOOL",
      icon: "🎒",
      ageRange: "Usia 2 - 6 Tahun",
      schedule: "Setelah sekolah - 17.00 WIB",
      features: [
        "Makan 1x + Snack sehat",
        "Bimbingan mengerjakan PR sekolah",
        "Program pengembangan bakat (seni, musik, olahraga)",
        "Kegiatan sosial dan bermain bersama",
        "Pembiasaan mengaji dan doa harian",
        "Rest time untuk pemulihan energi"
      ],
      keunggulan: [
        "Jembatan antara sekolah formal dan rumah",
        "Mengoptimalkan waktu sore dengan kegiatan positif",
        "Mengurangi screen time dengan aktivitas edukatif",
        "Pembentukan karakter Islami"
      ],
      price: "Mulai dari Rp 900.000/bulan",
      popular: false,
      color: "green"
    },
    {
      title: "HARIAN (FLEXIBLE)",
      icon: "☀️",
      ageRange: "Semua Usia",
      schedule: "Sesuai kebutuhan",
      features: [
        "Pembayaran per hari tanpa komitmen bulanan",
        "Fasilitas sama dengan fullday",
        "Fleksibilitas jadwal sesuai kebutuhan orang tua",
        "Cocok untuk jadwal kerja tidak tetap"
      ],
      keunggulan: [
        "Solusi darurat saat pengasuh rumah berhalangan",
        "Trial sebelum memutuskan paket bulanan",
        "Hemat untuk kebutuhan sesekali",
        "Tetap berkualitas tanpa mengurangi standar"
      ],
      price: "Mulai dari Rp 80.000/hari",
      popular: false,
      color: "purple"
    }
  ];

  const programPendidikan = [
    {
      title: "Program Kognitif",
      icon: <BookOpen className="h-8 w-8 text-brand-mid" />,
      description: "Pembelajaran dasar untuk mengembangkan kemampuan berpikir dan bernalar",
      pembelajaran: [
        "Mengenal Huruf: A-Z dengan metode fun learning",
        "Belajar Angka: 1-20 dengan permainan matematika sederhana",
        "Pengenalan Warna: Melalui seni dan kreativitas",
        "Bentuk Geometri: Lingkaran, persegi, segitiga",
        "Stimulasi Bahasa: Vocabulary building dan story telling"
      ],
      metode: [
        "Learning by Playing: Belajar sambil bermain",
        "Multi-sensory Approach: Melibatkan semua indera",
        "Individual Pace: Sesuai kecepatan masing-masing anak",
        "Positive Reinforcement: Sistem reward dan apresiasi"
      ]
    },
    {
      title: "Program Spiritual",
      icon: <Heart className="h-8 w-8 text-brand-mid" />,
      description: "Pembentukan karakter Islami melalui pembiasaan ibadah sejak dini",
      pembelajaran: [
        "Hafalan Surah Pendek: Al-Fatihah, Al-Ikhlas, An-Nas, Al-Falaq",
        "Doa Harian: Doa makan, tidur, masuk-keluar rumah",
        "Belajar Wudhu: Gerakan dan urutan sederhana",
        "Kisah Nabi: Teladan Rasulullah dan para Nabi",
        "Akhlak Terpuji: Berbagi, sabar, jujur, sopan santun"
      ],
      metode: [
        "Shalat Berjamaah: Ashar untuk yang sudah mampu",
        "Mengaji (TPQ): Pengenalan huruf hijaiyah",
        "Islamic Songs: Lagu-lagu Islami edukatif",
        "Doa Bersama: Memulai dan mengakhiri aktivitas"
      ]
    },
    {
      title: "Program Kreativitas",
      icon: <Palette className="h-8 w-8 text-brand-mid" />,
      description: "Mengembangkan imajinasi dan ekspresi diri melalui seni dan musik",
      pembelajaran: [
        "Menggambar Bebas: Ekspresikan imajinasi",
        "Mewarnai Terarah: Melatih fokus dan koordinasi",
        "Finger Painting: Sensory play yang menyenangkan",
        "Paper Craft: Kerajinan kertas sederhana",
        "Clay Modeling: Bermain dengan playdough"
      ],
      metode: [
        "Bernyanyi: Lagu anak-anak edukatif",
        "Bermain Alat Musik: Sederhana seperti tamborin, triangle",
        "Gerak dan Lagu: Koordinasi musik dan gerakan",
        "Drama Sederhana: Role play dan story telling"
      ]
    },
    {
      title: "Program Fisik Motorik",
      icon: <Activity className="h-8 w-8 text-brand-mid" />,
      description: "Pengembangan kemampuan fisik dan koordinasi motorik kasar dan halus",
      pembelajaran: [
        "Senam Pagi: Pemanasan dan olahraga ringan",
        "Bermain Bola: Melempar, menangkap, menendang",
        "Lari dan Melompat: Di area playground aman",
        "Panjat Tebing Mini: Melatih keberanian dan kekuatan",
        "Permainan Tradisional: Engklek, petak umpet"
      ],
      metode: [
        "Menyusun Balok: Koordinasi mata-tangan",
        "Menggunting: Dengan gunting aman anak",
        "Meronce: Melatih ketelitian",
        "Mewarnai dalam Garis: Kontrol gerakan tangan",
        "Bermain Puzzle: Problem solving sederhana"
      ]
    },
    {
      title: "Program Kemandirian",
      icon: <Target className="h-8 w-8 text-brand-mid" />,
      description: "Membentuk kemandirian dan life skills dasar untuk kehidupan sehari-hari",
      pembelajaran: [
        "Toilet Training: Bertahap sesuai kesiapan anak",
        "Makan Sendiri: Menggunakan sendok dan garpu",
        "Memakai Sepatu: Velcro dan tali sederhana",
        "Membereskan Mainan: Tanggung jawab personal",
        "Cuci Tangan: Kebersihan diri"
      ],
      metode: [
        "Antri dengan Sabar: Disiplin dan menghargai giliran",
        "Berbagi dengan Teman: Empati dan kepedulian",
        "Meminta Maaf: Mengakui kesalahan",
        "Mengucap Terima Kasih: Menghargai kebaikan",
        "Membantu Teman: Gotong royong"
      ]
    }
  ];

  const jadwalHarian = [
    { time: "07.00-07.30", activity: "Penyambutan anak", focus: "Social-emotional", icon: "👋" },
    { time: "07.30-08.00", activity: "Doa bersama & fisik motorik", focus: "Spiritual & physical", icon: "🤲" },
    { time: "08.00-08.30", activity: "Sarapan & toilet training", focus: "Life skills", icon: "🍽️" },
    { time: "08.30-09.00", activity: "Pembelajaran terprogram", focus: "Cognitive", icon: "📚" },
    { time: "09.00-09.30", activity: "Snack & free play", focus: "Nutrition & social", icon: "🍎" },
    { time: "09.30-10.30", activity: "Pembelajaran lanjutan", focus: "Cognitive", icon: "✏️" },
    { time: "10.30-11.00", activity: "Sosialisasi & bermain", focus: "Social-emotional", icon: "🎈" },
    { time: "11.00-11.30", activity: "Toilet training", focus: "Life skills", icon: "🚽" },
    { time: "11.30-12.00", activity: "Makan siang", focus: "Nutrition", icon: "🍛" },
    { time: "12.00-15.00", activity: "Tidur siang", focus: "Rest & recovery", icon: "😴" },
    { time: "15.00-16.00", activity: "Mandi sore & Shalat Ashar", focus: "Hygiene & spiritual", icon: "🛁" },
    { time: "16.00-16.15", activity: "Snack sore", focus: "Nutrition", icon: "🥪" },
    { time: "16.15-17.00", activity: "Mengaji & bermain bebas", focus: "Spiritual & social", icon: "📖" }
  ];

  const programUnggulan = [
    {
      title: "Klinik Tumbuh Kembang",
      description: "Program evaluasi dan monitoring perkembangan anak secara komprehensif",
      features: [
        "Assessment Berkala: Evaluasi perkembangan",
        "Konsultasi Psikolog: Jika diperlukan",
        "Early Intervention: Deteksi dini keterlambatan",
        "Laporan Komprehensif: Untuk orang tua"
      ],
      icon: "🏥"
    },
    {
      title: "Parenting Workshop",
      description: "Program edukasi dan konsultasi untuk orang tua dalam mengasuh anak",
      features: [
        "Workshop Bulanan: Topik parenting terkini",
        "Konsultasi Individual: Masalah spesifik anak",
        "Support Group: Komunitas orang tua",
        "Expert Session: Dengan ahli tamu"
      ],
      icon: "👨‍👩‍👧‍👦"
    }
  ];

  const programKhusus = [
    {
      title: "Untuk Siswa KB-TK Al Muhajirin",
      subtitle: "Paket Hemat untuk Keluarga Internal",
      features: [
        "Potongan biaya pendaftaran",
        "Integrated program sekolah-daycare",
        "Continuity pengasuhan dan pembelajaran"
      ],
      icon: "💝"
    },
    {
      title: "Trial Package",
      subtitle: "Coba Dulu, Puas Baru Lanjut",
      features: [
        "1 minggu trial dengan biaya khusus",
        "Full experience semua program",
        "Konsultasi lengkap dengan tim"
      ],
      icon: "🎯"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-deep to-[#004D52] pt-20 pb-28 md:pt-28 md:pb-36">
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '28px 28px' }} />
          <div className="absolute -top-20 -left-16 w-[320px] h-[320px] rounded-full blur-3xl bg-brand/25 animate-mk-drift" />
          <div className="absolute -bottom-24 -right-16 w-[320px] h-[320px] rounded-full blur-3xl bg-brand-gold/25 animate-mk-drift" style={{ animationDelay: '-8s' }} />
          <div className="absolute top-8 right-10 w-48 h-48 border border-white/15 rounded-full animate-mk-spin-slow hidden sm:block" />
        </div>
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
          <ScrollReveal>
            <div className="mx-auto mb-6 h-1 w-16 rounded-full bg-brand-gold" />
            <Badge className="mb-6 bg-white/10 text-white border border-white/30 hover:bg-white/20 px-6 py-2 whitespace-normal">📚 Program Komprehensif untuk Tumbuh Kembang Optimal</Badge>
          </ScrollReveal>
          <ScrollReveal delayMs={100}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-8">
              Program yang{' '}
              <span className="text-[#F3D58A]">
                Mengoptimalkan
              </span>{' '}
              Setiap Aspek Perkembangan Anak
            </h1>
          </ScrollReveal>
          <ScrollReveal delayMs={200}>
            <p className="text-lg md:text-xl text-[#B2EBF2] leading-relaxed">
              Setiap program dirancang khusus untuk mengoptimalkan perkembangan fisik, mental, spiritual, 
              dan sosial anak sesuai tahapan usianya.
            </p>
          </ScrollReveal>
        </div>
        <div className="absolute bottom-0 inset-x-0 text-white" aria-hidden><WaveDivider /></div>
      </section>

      {/* Paket Layanan Utama */}
      <section className="relative overflow-hidden py-20 md:py-24 bg-white">
        <div className="absolute -top-24 -right-24 w-[340px] h-[340px] rounded-full blur-3xl bg-brand/10 pointer-events-none" aria-hidden />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 pb-1 ${GRADIENT_HEADING}`}>
              Pilih Paket yang Sesuai Kebutuhan Keluarga Anda
            </h2>
            <p className="text-lg md:text-xl text-gray-600">
              Tiga paket layanan dengan standar kualitas terbaik
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {paketLayanan.map((paket, index) => (
              <ScrollReveal key={index} delayMs={index * 120} className="h-full">
                <SpotlightCard className={`group relative h-full overflow-visible bg-white border-0 shadow-md p-0 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${paket.popular ? 'ring-2 ring-brand-gold lg:scale-105' : ''}`}>
                  {paket.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
                      <Badge className="bg-brand-gold text-gray-900 px-4 py-1 hover:bg-brand-gold">TERPOPULER ⭐</Badge>
                    </div>
                  )}

                  <div className="text-center px-6 pt-8 pb-4">
                    <div className="text-5xl mb-4">{paket.icon}</div>
                    <h3 className="text-2xl font-bold text-gray-900">{paket.title}</h3>
                    <p className="text-gray-600 font-medium text-lg">{paket.ageRange}</p>
                    <div className="bg-[#E0F7FA] rounded-lg p-4 mt-4">
                      <Clock className="h-6 w-6 text-brand-mid mx-auto mb-2" />
                      <p className="text-brand-deep font-semibold">{paket.schedule}</p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 space-y-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Fasilitas Lengkap:</h4>
                      <div className="space-y-2">
                        {paket.features.map((feature, idx) => (
                          <div key={idx} className="flex items-start space-x-3">
                            <CheckCircle className="h-5 w-5 text-brand-mid flex-shrink-0 mt-0.5" />
                            <span className="text-gray-700 text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Keunggulan:</h4>
                      <div className="space-y-2">
                        {paket.keunggulan.map((keung, idx) => (
                          <div key={idx} className="flex items-start space-x-3">
                            <Star className="h-5 w-5 text-[#8A6A1F] flex-shrink-0 mt-0.5" />
                            <span className="text-gray-700 text-sm">{keung}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t">
                      <p className="text-2xl font-bold text-brand-deep text-center mb-4">{paket.price}</p>
                      <Button 
                        onClick={handleWhatsAppClick}
                        className="w-full bg-brand-deep hover:bg-brand-mid text-white transition-colors"
                      >
                        Konsultasi Program
                      </Button>
                    </div>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal className="text-center">
            <Button 
              onClick={handleWhatsAppClick}
              size="lg" 
              className="w-full sm:w-auto bg-brand-deep hover:bg-brand-mid text-white px-12 py-4 text-lg hover:-translate-y-0.5 transition-all duration-300"
            >
              KONSULTASI PROGRAM SEKARANG
            </Button>
          </ScrollReveal>
        </div>
      </section>

      <div className="text-[#F3FAFB]" aria-hidden><WaveDivider className="!h-8 md:!h-12" /></div>

      {/* Program Pendidikan */}
      <section className="relative overflow-hidden -mt-px py-20 md:py-24 bg-gradient-to-b from-[#F3FAFB] to-white">
        <div className="absolute -bottom-20 -left-24 w-[340px] h-[340px] rounded-full blur-3xl bg-brand-gold/10 pointer-events-none" aria-hidden />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 pb-1 ${GRADIENT_HEADING}`}>
              Kurikulum Terpadu untuk Pengembangan Holistik
            </h2>
            <p className="text-lg md:text-xl text-gray-600">
              Lima pilar program pendidikan yang mengembangkan seluruh aspek tumbuh kembang anak
            </p>
          </ScrollReveal>

          <Tabs defaultValue="kognitif" className="w-full">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5 mb-12 h-auto bg-[#E0F7FA] p-1.5 rounded-xl">
              <TabsTrigger value="kognitif" className="text-gray-700 data-[state=active]:bg-brand-deep data-[state=active]:text-white">🧠 Kognitif</TabsTrigger>
              <TabsTrigger value="spiritual" className="text-gray-700 data-[state=active]:bg-brand-deep data-[state=active]:text-white">🤲 Spiritual</TabsTrigger>
              <TabsTrigger value="kreativitas" className="text-gray-700 data-[state=active]:bg-brand-deep data-[state=active]:text-white">🎨 Kreativitas</TabsTrigger>
              <TabsTrigger value="motorik" className="text-gray-700 data-[state=active]:bg-brand-deep data-[state=active]:text-white">🏃‍♂️ Motorik</TabsTrigger>
              <TabsTrigger value="kemandirian" className="text-gray-700 data-[state=active]:bg-brand-deep data-[state=active]:text-white">🧸 Kemandirian</TabsTrigger>
            </TabsList>
            
            {programPendidikan.map((program, index) => (
              <TabsContent 
                key={index}
                value={index === 0 ? 'kognitif' : index === 1 ? 'spiritual' : index === 2 ? 'kreativitas' : index === 3 ? 'motorik' : 'kemandirian'}
                className="mt-8"
              >
                <Card className="border-0 shadow-lg rounded-2xl">
                  <CardHeader className="text-center pb-6">
                    <div className="mx-auto mb-4 w-16 h-16 bg-[#E0F7FA] rounded-full flex items-center justify-center">
                      {program.icon}
                    </div>
                    <CardTitle className="text-3xl font-bold text-gray-900">{program.title}</CardTitle>
                    <CardDescription className="text-lg text-gray-600 max-w-2xl mx-auto">
                      {program.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="grid lg:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-xl font-semibold text-gray-900 mb-6">Pembelajaran Dasar</h4>
                      <div className="space-y-4">
                        {program.pembelajaran.map((item, idx) => (
                          <div key={idx} className="flex items-start space-x-3">
                            <CheckCircle className="h-5 w-5 text-brand-mid flex-shrink-0 mt-1" />
                            <div>
                              <p className="text-gray-800 font-medium">{item.split(':')[0]}:</p>
                              <p className="text-gray-600">{item.split(':')[1]}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-xl font-semibold text-gray-900 mb-6">Metode & Kegiatan</h4>
                      <div className="space-y-4">
                        {program.metode.map((item, idx) => (
                          <div key={idx} className="flex items-start space-x-3">
                            <Star className="h-5 w-5 text-[#8A6A1F] flex-shrink-0 mt-1" />
                            <div>
                              <p className="text-gray-800 font-medium">{item.split(':')[0]}:</p>
                              <p className="text-gray-600">{item.split(':')[1]}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Jadwal Pembelajaran */}
      <section className="relative overflow-hidden py-20 md:py-24 bg-white">
        <div className="absolute top-10 -right-20 w-[300px] h-[300px] rounded-full blur-3xl bg-brand-gold/10 pointer-events-none" aria-hidden />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 pb-1 ${GRADIENT_HEADING}`}>
              Rutinitas Terstruktur untuk Hasil Optimal
            </h2>
            <p className="text-lg md:text-xl text-gray-600">
              Jadwal harian fullday yang seimbang antara pembelajaran, bermain, dan istirahat
            </p>
          </ScrollReveal>

          <ScrollReveal className="max-w-6xl mx-auto">
            <div className="bg-gradient-to-r from-brand-deep to-brand-mid rounded-t-2xl p-6">
              <h3 className="text-2xl font-bold text-white text-center">Jadwal Harian Fullday</h3>
            </div>
            
            <div className="bg-white rounded-b-2xl shadow-lg overflow-hidden border border-[#B2EBF2]/60">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0">
                {jadwalHarian.map((item, index) => (
                  <div key={index} className={`p-6 border-b border-r border-gray-200 hover:bg-[#F3FAFB] transition-colors ${
                    index % 3 === 2 ? 'lg:border-r-0' : ''
                  } ${index >= jadwalHarian.length - 3 ? 'border-b-0' : ''}`}>
                    <div className="flex items-center space-x-4">
                      <div className="text-3xl">{item.icon}</div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <Badge variant="outline" className="text-brand-deep border-brand-mid mb-2">
                            {item.time}
                          </Badge>
                        </div>
                        <h4 className="font-semibold text-gray-900 mb-1">{item.activity}</h4>
                        <p className="text-sm text-gray-600">{item.focus}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <div className="text-[#E0F7FA]" aria-hidden><WaveDivider className="!h-8 md:!h-12" /></div>

      {/* Program Unggulan */}
      <section className="relative overflow-hidden -mt-px py-20 md:py-24 bg-gradient-to-b from-[#E0F7FA] to-white">
        <div className="absolute -top-24 -left-24 w-[340px] h-[340px] rounded-full blur-3xl bg-brand/10 pointer-events-none" aria-hidden />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 pb-1 ${GRADIENT_HEADING}`}>
              Program Tambahan untuk Pengembangan Maksimal
            </h2>
            <p className="text-lg md:text-xl text-gray-600">
              Layanan khusus yang memberikan nilai tambah untuk tumbuh kembang anak
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {programUnggulan.map((program, index) => (
              <ScrollReveal key={index} delayMs={index * 100} className="h-full">
                <SpotlightCard className="group h-full bg-white border-0 shadow-md p-0 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="text-center px-6 pt-8 pb-6">
                    <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">{program.icon}</div>
                    <h3 className="text-2xl font-bold text-gray-900">{program.title}</h3>
                    <p className="text-gray-600 text-lg">
                      {program.description}
                    </p>
                  </div>
                  <div className="px-6 pb-6">
                    <div className="space-y-3">
                      {program.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start space-x-3">
                          <CheckCircle className="h-5 w-5 text-brand-mid flex-shrink-0 mt-0.5" />
                          <div>
                            <span className="font-medium text-gray-800">{feature.split(':')[0]}: </span>
                            <span className="text-gray-600">{feature.split(':')[1]}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal className="text-center mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Solusi Khusus untuk Kebutuhan Spesifik</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto text-left">
              {programKhusus.map((program, index) => (
                <SpotlightCard key={index} className="group h-full bg-white border-0 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="p-1 text-center">
                    <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{program.icon}</div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2">{program.title}</h4>
                    <p className="text-gray-600 mb-4 font-medium">{program.subtitle}</p>
                    <ul className="space-y-2">
                      {program.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center justify-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-brand-mid flex-shrink-0" />
                          <span className="text-gray-700 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Call to Action */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-deep to-[#004D52]">
        <div className="text-white" aria-hidden><WaveDivider className="rotate-180" /></div>
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '28px 28px' }} />
          <div className="absolute -top-20 -left-16 w-[320px] h-[320px] rounded-full blur-3xl bg-brand/25 animate-mk-drift" />
          <div className="absolute -bottom-24 -right-16 w-[320px] h-[320px] rounded-full blur-3xl bg-brand-gold/25 animate-mk-drift" style={{ animationDelay: '-8s' }} />
          <div className="absolute top-8 right-10 w-48 h-48 border border-white/15 rounded-full animate-mk-spin-slow hidden sm:block" />
        </div>
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center py-20 md:py-24">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Mulai Perjalanan Terbaik untuk Buah Hati Anda
            </h2>
            <p className="text-lg md:text-xl text-[#B2EBF2] mb-8 max-w-3xl mx-auto">
              Dengan program yang komprehensif dan tim yang berpengalaman, kami siap membantu mengoptimalkan 
              tumbuh kembang buah hati Anda.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {[
              { step: "1", icon: <Phone className="h-8 w-8" />, title: "Hubungi Kami", desc: "Konsultasi gratis via WhatsApp" },
              { step: "2", icon: <Users className="h-8 w-8" />, title: "Kunjungi Fasilitas", desc: "Lihat langsung lingkungan dan program" },
              { step: "3", icon: <Calendar className="h-8 w-8" />, title: "Isi Formulir", desc: "Pendaftaran mudah dan cepat" },
              { step: "4", icon: <Baby className="h-8 w-8" />, title: "Mulai Program", desc: "Anak siap memulai petualangan pembelajaran" }
            ].map((step, index) => (
              <ScrollReveal key={index} delayMs={index * 100} className="h-full">
                <div className="h-full bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl p-6 hover:bg-white/20 hover:-translate-y-1 transition-all duration-300">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                    {step.icon}
                  </div>
                  <div className="text-white font-bold text-lg mb-2">
                    {step.step}. {step.title}
                  </div>
                  <p className="text-[#B2EBF2] text-sm">{step.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={handleWhatsAppClick}
                size="lg" 
                className="w-full sm:w-auto bg-white text-brand-deep hover:bg-[#E0F7FA] px-8 py-4 text-lg font-semibold hover:-translate-y-0.5 transition-all duration-300"
              >
                KONSULTASI PROGRAM SEKARANG
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                asChild
                variant="outline" 
                size="lg" 
                className="w-full sm:w-auto border-2 border-white bg-transparent text-white hover:bg-white hover:text-brand-deep px-8 py-4 text-lg font-semibold hover:-translate-y-0.5 transition-all duration-300"
              >
                <Link href="/biaya-pendaftaran">DAFTAR TRIAL PACKAGE</Link>
              </Button>
            </div>

            <div className="mt-8 p-6 bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl max-w-2xl mx-auto">
              <p className="text-white font-medium mb-2">📱 Konsultasi & Informasi</p>
              <p className="text-[#B2EBF2]">WhatsApp: 0813-1466-191 (Ustadzah Iin)</p>
              <p className="text-[#B2EBF2]">Tersedia setiap saat untuk diskusi program anak</p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
