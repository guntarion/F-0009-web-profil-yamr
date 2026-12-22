// src/app/units/lazmu/program/page.tsx
'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Heart,
  GraduationCap,
  Stethoscope,
  Users,
  Ambulance,
  ArrowRight,
  MessageCircle,
  Phone,
  AlertTriangle,
  Scissors,
  Package,
  HeartHandshake,
  Siren,
} from 'lucide-react';
import { LucideIcon } from 'lucide-react';
import { ScrollReveal, SpotlightCard, CountUp } from '@/components/motion';

interface Program {
  title: string;
  kode: string;
  description: string;
  details?: { label: string; value: string }[];
  contohInfaq?: string;
  icon: LucideIcon;
  color: string;
  images?: string[];
}

export default function ProgramPage() {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/6281223343416?text=Assalamualaikum,%20saya%20ingin%20bertanya%20tentang%20program%20LAZ%20Muhajirin', '_blank');
  };

  const programPendidikan = [
    {
      title: 'Beasiswa Pendidikan',
      kode: '11',
      description: 'Memberikan beasiswa kepada siswa kurang mampu untuk melanjutkan pendidikan.',
      details: [
        { label: 'Target 2025', value: '40 siswa penerima beasiswa' },
        { label: 'SD & SMP', value: 'Rp600.000/semester' },
        { label: 'SMA & SMK', value: 'Rp750.000/semester' },
        { label: 'Total Kebutuhan', value: 'Rp50.700.000/tahun' },
      ],
      contohInfaq: 'Rp1.000.011',
      icon: GraduationCap,
      color: 'bg-blue-500',
      images: [
        '/images/laz/penerima-beasiswa-para-penerima.jpg',
        '/images/laz/penerima-beasiswa-acara-pembekalan.jpg',
      ],
    },
    {
      title: 'Beasiswa D1 Akademi Dakwah Indonesia',
      kode: '-',
      description: 'Beasiswa pendidikan dakwah untuk mencetak kader dai profesional di ADI Jawa Timur.',
      details: [
        { label: 'Program', value: 'Diploma 1 (D1)' },
        { label: 'Lokasi', value: 'ADI Jawa Timur' },
      ],
      icon: GraduationCap,
      color: 'bg-indigo-500',
    },
  ];

  const programKesehatan = [
    {
      title: 'Ambulance Gratis',
      kode: '21',
      description: 'Layanan ambulance gratis untuk masyarakat yang membutuhkan, tersedia 24 jam.',
      details: [
        { label: 'Kebutuhan Operasional', value: 'Rp22.220.000/tahun' },
        { label: 'Call Center', value: '081-55-4444-576 (24 Jam)' },
      ],
      contohInfaq: 'Rp500.021',
      icon: Ambulance,
      color: 'bg-red-500',
      images: ['/images/laz/ambulance-almuhajirin.png'],
    },
    {
      title: 'Poliklinik Gratis',
      kode: '22',
      description: 'Layanan kesehatan gratis meliputi pemeriksaan dan pengobatan dasar.',
      details: [
        { label: 'Jadwal Buka', value: 'Selasa & Jumat, 10.00 WIB' },
        { label: 'Kebutuhan Operasional', value: 'Rp60.000.000/tahun' },
      ],
      contohInfaq: 'Rp1.000.022',
      icon: Stethoscope,
      color: 'bg-green-500',
    },
    {
      title: 'Hijrah Hapus Tato dan Bekam',
      kode: '14',
      description: 'Program hapus tato gratis dan terapi bekam untuk membantu saudara yang ingin berhijrah.',
      details: [
        { label: 'Jadwal', value: 'Agustus/September (4x setahun)' },
        { label: 'Kebutuhan Dana', value: 'Rp3.000.000/tahun' },
      ],
      contohInfaq: 'Rp100.014',
      icon: HeartHandshake,
      color: 'bg-purple-500',
      images: ['/images/laz/program-hapus-tato.png'],
    },
  ];

  const programSosial = [
    {
      title: 'Khitan Ceria',
      kode: '12',
      description: 'Program khitan massal gratis untuk anak-anak kurang mampu.',
      details: [
        { label: 'Jadwal', value: 'Juni/Juli setiap tahun' },
        { label: 'Target 2025', value: '75 peserta' },
        { label: 'Paket Peserta', value: 'Uang saku, tas sekolah, sarung & peci' },
        { label: 'Kebutuhan Dana', value: 'Rp45.000.000' },
      ],
      contohInfaq: 'Rp1.000.012',
      icon: Scissors,
      color: 'bg-orange-500',
    },
    {
      title: 'Bakti Sosial / Sembako Murah',
      kode: '13',
      description: 'Pembagian sembako dengan harga murah pada bulan Ramadhan.',
      details: [
        { label: 'Jadwal', value: 'Setiap Ramadhan' },
        { label: 'Kebutuhan Dana', value: 'Rp8.000.000' },
      ],
      contohInfaq: 'Rp500.013',
      icon: Package,
      color: 'bg-amber-500',
      images: ['/images/laz/berbagi-paket-ramadhan.png'],
    },
    {
      title: 'Penyaluran Beras Zakat Fitrah',
      kode: '-',
      description: 'Penyaluran zakat fitrah dalam bentuk beras kepada mustahik yang berhak.',
      icon: Package,
      color: 'bg-lime-500',
    },
    {
      title: 'Penyaluran Fidyah',
      kode: '-',
      description: 'Penyaluran fidyah dalam bentuk makanan siap santap kepada yang berhak.',
      icon: Heart,
      color: 'bg-pink-500',
    },
  ];

  const programJenazah = [
    {
      title: 'Perawatan Jenazah dan Pelatihan',
      kode: '31',
      description: 'Layanan pemulasaraan jenazah dan pelatihan bagi masyarakat umum.',
      details: [
        { label: 'Kebutuhan Dana', value: 'Rp3.200.000/tahun' },
        { label: 'Call Center', value: '0813-3102-6307' },
      ],
      contohInfaq: 'Rp100.031',
      icon: Users,
      color: 'bg-gray-600',
      images: [
        '/images/laz/pelatihan-jenazah-pria.jpg',
        '/images/laz/pelatihan-jenazah-perempuan.jpg',
      ],
    },
  ];

  const programBencana = [
    {
      title: 'Tanggap Bencana dan Pelatihan',
      kode: '32',
      description: 'Siaga darurat untuk merespon bencana alam dan musibah.',
      details: [
        { label: 'Kebutuhan Dana Pelatihan', value: 'Rp1.000.000/tahun' },
        { label: 'Dana Khusus', value: 'Penggalangan khusus jika terjadi musibah' },
      ],
      contohInfaq: 'Rp100.032',
      icon: Siren,
      color: 'bg-red-600',
    },
  ];

  const shine = (
    <span aria-hidden className="pointer-events-none absolute inset-y-0 w-14 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-mk-shine" />
  );

  const ProgramCard = ({ program, showImages = true }: { program: Program, showImages?: boolean }) => (
    <ScrollReveal className="h-full">
      <SpotlightCard className="h-full p-0 bg-white border-transparent rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group">
      <div className={`h-2 ${program.color}`}></div>
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className={`w-14 h-14 ${program.color} rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300`}>
            <program.icon className="h-7 w-7 text-white" />
          </div>
          {program.kode !== '-' && (
            <span className="bg-[#E0F7FA] text-[#00838F] text-xs font-semibold px-3 py-1 rounded-full">
              Kode: {program.kode}
            </span>
          )}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{program.title}</h3>
        <p className="text-gray-600 mb-4 leading-relaxed">{program.description}</p>

        {program.details && (
          <div className="space-y-2 mb-4">
            {program.details.map((detail, idx) => (
              <div key={idx} className="flex justify-between gap-4 text-sm">
                <span className="text-gray-500">{detail.label}</span>
                <span className="font-semibold text-gray-900 text-right">{detail.value}</span>
              </div>
            ))}
          </div>
        )}

        {program.contohInfaq && (
          <div className="bg-[#FFF8E1] border border-[#FFE082] p-3 rounded-lg mb-4">
            <p className="text-sm text-amber-800">
              <span className="font-semibold">Contoh Infaq:</span> {program.contohInfaq}
            </p>
          </div>
        )}

        {showImages && program.images && program.images.length > 0 && (
          <div className={`grid ${program.images.length > 1 ? 'grid-cols-2' : 'grid-cols-1'} gap-2 mt-4`}>
            {program.images.map((img, idx) => (
              <div key={idx} className="relative h-32 rounded-lg overflow-hidden">
                <Image
                  src={img}
                  alt={program.title}
                  fill
                  className="object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        )}
      </div>
      </SpotlightCard>
    </ScrollReveal>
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
                <Heart className="h-5 w-5 text-[#FFB300]" />
                <span className="text-sm font-medium">Program Unggulan 2025</span>
              </div>
            </ScrollReveal>
            <ScrollReveal delayMs={100}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight drop-shadow-lg">
                Program Kami
              </h1>
            </ScrollReveal>
            <ScrollReveal delayMs={200}>
              <p className="text-lg md:text-xl text-[#B2EBF2] leading-relaxed">
                Berbagai program sosial dan kemanusiaan yang kami selenggarakan untuk membantu
                sesama dan meningkatkan kesejahteraan umat.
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

      {/* Quick Stats */}
      <section className="py-12 md:py-14 bg-white border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[
              { icon: GraduationCap, iconClass: 'text-blue-500', value: 2, label: 'Program Pendidikan' },
              { icon: Stethoscope, iconClass: 'text-green-500', value: 3, label: 'Program Kesehatan' },
              { icon: Users, iconClass: 'text-orange-500', value: 4, label: 'Program Sosial' },
              { icon: AlertTriangle, iconClass: 'text-red-500', value: 2, label: 'Layanan Darurat' },
            ].map((stat, index) => (
              <ScrollReveal key={index} delayMs={index * 100} className="h-full">
                <SpotlightCard className="h-full p-5 md:p-6 bg-white border-gray-100 text-center shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <stat.icon className={`h-8 w-8 ${stat.iconClass} mx-auto mb-2`} />
                  <p className="text-3xl font-bold text-gray-900">
                    <CountUp value={stat.value} />
                  </p>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pendidikan Section */}
      <section id="pendidikan" className="py-20 bg-[#E0F7FA]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex items-center space-x-3 mb-10">
            <div className="w-14 h-14 bg-blue-500 rounded-xl flex items-center justify-center">
              <GraduationCap className="h-7 w-7 text-white" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Pendidikan</h2>
              <p className="text-gray-600">Program beasiswa dan pendidikan</p>
            </div>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 gap-6">
            {programPendidikan.map((program, index) => (
              <ProgramCard key={index} program={program} />
            ))}
          </div>
        </div>
      </section>

      {/* Kesehatan Section */}
      <section id="kesehatan" className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex items-center space-x-3 mb-10">
            <div className="w-14 h-14 bg-green-500 rounded-xl flex items-center justify-center">
              <Stethoscope className="h-7 w-7 text-white" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Kesehatan</h2>
              <p className="text-gray-600">Layanan kesehatan untuk masyarakat</p>
            </div>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-6">
            {programKesehatan.map((program, index) => (
              <ProgramCard key={index} program={program} />
            ))}
          </div>
        </div>
      </section>

      {/* Sosial Section */}
      <section id="sosial" className="py-20 bg-[#E0F7FA]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex items-center space-x-3 mb-10">
            <div className="w-14 h-14 bg-orange-500 rounded-xl flex items-center justify-center">
              <Users className="h-7 w-7 text-white" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Sosial Kemanusiaan</h2>
              <p className="text-gray-600">Program bantuan sosial untuk masyarakat</p>
            </div>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {programSosial.map((program, index) => (
              <ProgramCard key={index} program={program} showImages={true} />
            ))}
          </div>
        </div>
      </section>

      {/* Jenazah Section */}
      <section id="jenazah" className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex items-center space-x-3 mb-10">
            <div className="w-14 h-14 bg-gray-600 rounded-xl flex items-center justify-center">
              <Users className="h-7 w-7 text-white" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Layanan Jenazah</h2>
              <p className="text-gray-600">Perawatan jenazah dan pelatihan</p>
            </div>
          </ScrollReveal>
          <div className="max-w-2xl">
            {programJenazah.map((program, index) => (
              <ProgramCard key={index} program={program} />
            ))}
          </div>
        </div>
      </section>

      {/* Bencana Section */}
      <section id="bencana" className="py-20 bg-[#E0F7FA]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex items-center space-x-3 mb-10">
            <div className="w-14 h-14 bg-red-600 rounded-xl flex items-center justify-center">
              <Siren className="h-7 w-7 text-white" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Tanggap Bencana</h2>
              <p className="text-gray-600">Siaga darurat dan penanganan bencana</p>
            </div>
          </ScrollReveal>
          <div className="max-w-2xl">
            {programBencana.map((program, index) => (
              <ProgramCard key={index} program={program} />
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="relative overflow-hidden py-14 bg-gradient-to-r from-red-500 to-red-600 text-white">
        <div className="pointer-events-none absolute -left-10 -top-10 h-44 w-44 rounded-full bg-white/10 blur-2xl animate-mk-drift" aria-hidden></div>
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
              <div className="flex flex-col md:flex-row items-center gap-4">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center animate-pulse">
                  <Ambulance className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Ambulance Gratis 24 Jam</h3>
                  <p className="text-white/90">Layanan darurat untuk masyarakat</p>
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

      {/* CTA Section */}
      <section className="py-20 md:py-24 bg-gradient-to-b from-white to-[#E0F7FA]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Dukung <span className="text-[#00838F]">Program Kami</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Setiap donasi Anda akan membantu keberlanjutan program-program sosial
              dan kemanusiaan untuk masyarakat yang membutuhkan.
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
