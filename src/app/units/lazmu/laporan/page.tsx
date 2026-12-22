// src/app/units/lazmu/laporan/page.tsx
'use client';

import React from 'react';
import Link from 'next/link';
import {
  FileText,
  Shield,
  BarChart3,
  Calendar,
  CheckCircle2,
  Eye,
  Download,
  Heart,
  ArrowRight,
  MessageCircle,
  Clock,
  Users,
  FileCheck,
} from 'lucide-react';
import { ScrollReveal, SpotlightCard } from '@/components/motion';

export default function LaporanPage() {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/6281223343416?text=Assalamualaikum,%20saya%20ingin%20meminta%20laporan%20penggunaan%20donasi', '_blank');
  };

  const transparansi = [
    {
      icon: Calendar,
      title: 'Laporan Keuangan Bulanan',
      description: 'Laporan penerimaan dan penyaluran dana setiap bulan',
    },
    {
      icon: FileCheck,
      title: 'Dokumentasi Penyaluran',
      description: 'Foto dan dokumentasi setiap kegiatan penyaluran program',
    },
    {
      icon: Eye,
      title: 'Audit Internal Berkala',
      description: 'Pemeriksaan internal untuk memastikan pengelolaan yang baik',
    },
    {
      icon: FileText,
      title: 'Publikasi Laporan Tahunan',
      description: 'Laporan lengkap tahunan yang dapat diakses publik',
    },
  ];

  const laporanList = [
    {
      title: 'Laporan Penerimaan & Penyaluran',
      period: 'Bulanan',
      description: 'Laporan rinci penerimaan dan penyaluran dana ZISWAF',
      icon: BarChart3,
    },
    {
      title: 'Laporan Program Beasiswa',
      period: 'Per Semester',
      description: 'Perkembangan penerima beasiswa dan penggunaan dana',
      icon: Users,
    },
    {
      title: 'Laporan Layanan Ambulance',
      period: 'Bulanan',
      description: 'Statistik layanan ambulance gratis',
      icon: FileText,
    },
    {
      title: 'Laporan Poliklinik',
      period: 'Bulanan',
      description: 'Jumlah pasien dan layanan yang diberikan',
      icon: FileText,
    },
    {
      title: 'Laporan Program Sosial',
      period: 'Per Kegiatan',
      description: 'Dokumentasi setiap program sosial yang dilaksanakan',
      icon: FileCheck,
    },
    {
      title: 'Laporan Tahunan',
      period: 'Tahunan',
      description: 'Ringkasan lengkap kegiatan dan keuangan selama setahun',
      icon: Calendar,
    },
  ];

  const shine = (
    <span aria-hidden className="pointer-events-none absolute inset-y-0 w-14 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-mk-shine" />
  );

  const infoItems = [
    { icon: Clock, title: 'Waktu Respon', text: 'Permintaan laporan akan diproses dalam 1-3 hari kerja' },
    { icon: Shield, title: 'Kerahasiaan', text: 'Data donatur dijaga kerahasiaannya sesuai ketentuan' },
    { icon: CheckCircle2, title: 'Verifikasi', text: 'Donatur dapat melakukan verifikasi langsung ke lokasi' },
    { icon: Download, title: 'Format Laporan', text: 'Laporan tersedia dalam format PDF dan dapat dicetak' },
  ];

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
                <FileText className="h-5 w-5 text-[#FFB300]" />
                <span className="text-sm font-medium">Laporan & Akuntabilitas</span>
              </div>
            </ScrollReveal>
            <ScrollReveal delayMs={100}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight drop-shadow-lg">
                Transparansi Pengelolaan
              </h1>
            </ScrollReveal>
            <ScrollReveal delayMs={200}>
              <p className="text-lg md:text-xl text-[#B2EBF2] leading-relaxed">
                LAZ Muhajirin berkomitmen pada transparansi dalam pengelolaan dana ZISWAF.
                Setiap donasi Anda tercatat dan dilaporkan secara berkala.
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

      {/* Komitmen Transparansi */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-12 md:mb-14">
            <div className="inline-flex items-center space-x-2 bg-[#E0F7FA] text-[#00838F] px-4 py-2 rounded-full mb-6">
              <Shield className="h-5 w-5" />
              <span className="text-sm font-semibold">Komitmen Kami</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Amanah & <span className="text-[#00838F]">Transparan</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Kami berkomitmen untuk mengelola dana ZISWAF secara amanah, profesional,
              dan transparan kepada seluruh donatur dan masyarakat.
            </p>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {transparansi.map((item, index) => (
              <ScrollReveal key={index} delayMs={index * 100} className="h-full">
                <SpotlightCard className="h-full p-6 bg-[#E0F7FA] border-transparent text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#00BCD4] to-[#006064] rounded-xl flex items-center justify-center mx-auto mb-4 shadow-md group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Jenis Laporan */}
      <section className="relative overflow-hidden py-20 bg-[#E0F7FA]">
        <div className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-[#00BCD4]/20 blur-3xl animate-mk-drift" aria-hidden></div>
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-12 md:mb-14">
            <div className="inline-flex items-center space-x-2 bg-white text-[#00838F] px-4 py-2 rounded-full mb-6 shadow-sm">
              <BarChart3 className="h-5 w-5" />
              <span className="text-sm font-semibold">Jenis Laporan</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Laporan yang <span className="text-[#00838F]">Tersedia</span>
            </h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {laporanList.map((laporan, index) => (
              <ScrollReveal key={index} delayMs={(index % 3) * 100} className="h-full">
                <SpotlightCard className="h-full p-6 bg-white border-transparent shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#00BCD4] to-[#006064] rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
                      <laporan.icon className="h-6 w-6 text-white" />
                    </div>
                    <span className="bg-[#E0F7FA] text-[#00838F] text-xs font-semibold px-3 py-1 rounded-full">
                      {laporan.period}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{laporan.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{laporan.description}</p>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Request Report */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-4xl mx-auto">
            <div className="relative overflow-hidden bg-gradient-to-br from-[#004D40] via-[#006064] to-[#00838F] rounded-3xl p-8 md:p-12 text-white text-center shadow-xl">
              <div className="pointer-events-none absolute -left-12 -top-12 h-48 w-48 rounded-full bg-[#00BCD4]/30 blur-3xl animate-mk-drift" aria-hidden></div>
              <div className="pointer-events-none absolute -right-10 -bottom-10 h-48 w-48 rounded-full bg-[#FFB300]/20 blur-3xl animate-mk-drift" style={{ animationDelay: '-6s' }} aria-hidden></div>
              <div className="relative">
                <FileText className="h-16 w-16 mx-auto mb-6 text-[#FFB300] animate-mk-float" />
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Minta Laporan Penggunaan Donasi
                </h2>
                <p className="text-lg text-[#B2EBF2] mb-8 max-w-2xl mx-auto leading-relaxed">
                  Sebagai donatur, Anda berhak mengetahui bagaimana donasi Anda digunakan.
                  Hubungi kami untuk meminta laporan penggunaan dana.
                </p>
                <button
                  onClick={handleWhatsAppClick}
                  className="relative overflow-hidden inline-flex items-center space-x-2 bg-gradient-to-r from-[#FFB300] to-[#FFC107] hover:from-[#FFA000] hover:to-[#FFB300] text-gray-900 px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>Minta Laporan via WhatsApp</span>
                  {shine}
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Info Box */}
      <section className="py-20 bg-[#E0F7FA]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                Informasi Penting
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                {infoItems.map((item, index) => (
                  <div key={index} className="flex items-start space-x-4 group">
                    <div className="w-10 h-10 bg-[#E0F7FA] rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <item.icon className="h-5 w-5 text-[#00838F]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">{item.title}</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-24 bg-gradient-to-b from-white to-[#E0F7FA]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Yakin dengan <span className="text-[#00838F]">Amanah Kami?</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Salurkan zakat, infaq, sedekah, dan wakaf Anda melalui LAZ Muhajirin.
              Kami jamin pengelolaan yang amanah dan transparan.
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
