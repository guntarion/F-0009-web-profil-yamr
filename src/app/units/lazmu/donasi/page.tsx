// src/app/units/lazmu/donasi/page.tsx
'use client';

import React from 'react';
import {
  Heart,
  CreditCard,
  QrCode,
  Truck,
  Phone,
  Copy,
  Check,
  ArrowRight,
  MessageCircle,
  Wallet,
  Gift,
  Calculator,
} from 'lucide-react';
import { ScrollReveal, SpotlightCard } from '@/components/motion';

export default function DonasiPage() {
  const [copied, setCopied] = React.useState<string | null>(null);

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/6281223343416?text=Assalamualaikum,%20saya%20ingin%20menjadwalkan%20jemput%20zakat', '_blank');
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const bankAccounts = [
    {
      id: 'zis',
      type: 'Zakat, Infaq, Sedekah',
      bank: 'Bank Muamalat',
      accountNumber: '707.000.7500',
      accountName: 'LAZ Muhajirin Rewwin',
      icon: Heart,
      color: 'from-[#00BCD4] to-[#00838F]',
    },
    {
      id: 'wakaf',
      type: 'Wakaf',
      bank: 'Bank Muamalat',
      accountNumber: '707.000.7498',
      accountName: 'LAZ Muhajirin Rewwin',
      icon: Gift,
      color: 'from-[#00838F] to-[#006064]',
    },
    {
      id: 'zakatmaal',
      type: 'Zakat Maal',
      bank: 'Bank Muamalat',
      accountNumber: '707.000.7499',
      accountName: 'LAZ Muhajirin Rewwin',
      icon: Wallet,
      color: 'from-[#006064] to-[#004D40]',
    },
  ];

  const donationSteps = [
    {
      step: 1,
      title: 'Pilih Jenis Donasi',
      description: 'Tentukan jenis donasi: Zakat, Infaq, Sedekah, Wakaf, atau program spesifik',
    },
    {
      step: 2,
      title: 'Pilih Metode Pembayaran',
      description: 'Transfer bank, QRIS, atau gunakan layanan jemput zakat',
    },
    {
      step: 3,
      title: 'Konfirmasi Donasi',
      description: 'Kirim bukti transfer via WhatsApp untuk konfirmasi penerimaan',
    },
    {
      step: 4,
      title: 'Terima Laporan',
      description: 'Dapatkan laporan penggunaan donasi secara berkala',
    },
  ];

  const shine = (
    <span aria-hidden className="pointer-events-none absolute inset-y-0 w-14 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-mk-shine" />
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
                <span className="text-sm font-medium">Cara Berdonasi</span>
              </div>
            </ScrollReveal>
            <ScrollReveal delayMs={100}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight drop-shadow-lg">
                Salurkan Donasi Anda
              </h1>
            </ScrollReveal>
            <ScrollReveal delayMs={200}>
              <p className="text-lg md:text-xl text-[#B2EBF2] leading-relaxed">
                Berbagai kemudahan untuk menyalurkan zakat, infaq, sedekah, dan wakaf Anda
                melalui LAZ Muhajirin.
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

      {/* Donation Methods Overview */}
      <section className="py-14 bg-white border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { icon: CreditCard, title: 'Transfer Bank', note: 'Bank Muamalat' },
              { icon: QrCode, title: 'QRIS', note: 'Semua E-Wallet' },
              { icon: Truck, title: 'Jemput Zakat', note: 'Layanan Antar Jemput' },
            ].map((method, index) => (
              <ScrollReveal key={index} delayMs={index * 100} className="h-full">
                <SpotlightCard className="h-full p-6 bg-gradient-to-br from-[#E0F7FA] to-[#B2EBF2] border-transparent text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                    <method.icon className="h-8 w-8 text-[#00838F]" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{method.title}</h3>
                  <p className="text-gray-600 text-sm">{method.note}</p>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bank Transfer Section */}
      <section id="bank" className="py-20 bg-[#E0F7FA]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-12 md:mb-14">
            <div className="inline-flex items-center space-x-2 bg-white text-[#00838F] px-4 py-2 rounded-full mb-6 shadow-sm">
              <CreditCard className="h-5 w-5" />
              <span className="text-sm font-semibold">Transfer Bank</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Rekening <span className="text-[#00838F]">Donasi</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Transfer donasi Anda ke rekening Bank Muamalat berikut sesuai jenis donasi
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {bankAccounts.map((account, accIndex) => (
              <ScrollReveal key={account.id} delayMs={accIndex * 100} className="h-full">
              <SpotlightCard
                className="h-full p-0 bg-white border-transparent rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className={`h-2 bg-gradient-to-r ${account.color}`}></div>
                <div className="p-6">
                  <div className={`w-14 h-14 bg-gradient-to-r ${account.color} rounded-xl flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                    <account.icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{account.type}</h3>
                  <p className="text-gray-600 mb-4">{account.bank}</p>

                  <div className="bg-gray-50 p-4 rounded-xl mb-4">
                    <p className="text-sm text-gray-500 mb-1">No. Rekening</p>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xl sm:text-2xl font-mono font-bold text-gray-900">
                        {account.accountNumber}
                      </span>
                      <button
                        onClick={() => copyToClipboard(account.accountNumber.replace(/\./g, ''), account.id)}
                        className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                      >
                        {copied === account.id ? (
                          <Check className="h-5 w-5 text-green-500" />
                        ) : (
                          <Copy className="h-5 w-5 text-gray-400" />
                        )}
                      </button>
                    </div>
                  </div>

                  <p className="text-sm text-gray-600">
                    <span className="font-semibold">a.n.</span> {account.accountName}
                  </p>
                </div>
              </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* QRIS Section */}
      <section id="qris" className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <ScrollReveal>
                <div className="inline-flex items-center space-x-2 bg-[#E0F7FA] text-[#00838F] px-4 py-2 rounded-full mb-6">
                  <QrCode className="h-5 w-5" />
                  <span className="text-sm font-semibold">QRIS</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  Scan & <span className="text-[#00838F]">Pay</span>
                </h2>
                <p className="text-gray-600 mb-6">
                  Scan kode QRIS kami untuk kemudahan pembayaran dari berbagai e-wallet
                  dan mobile banking.
                </p>
                <div className="space-y-3">
                  <p className="flex items-center space-x-2 text-gray-700">
                    <Check className="h-5 w-5 text-[#00838F]" />
                    <span>Semua E-Wallet (GoPay, OVO, DANA, dll)</span>
                  </p>
                  <p className="flex items-center space-x-2 text-gray-700">
                    <Check className="h-5 w-5 text-[#00838F]" />
                    <span>Mobile Banking</span>
                  </p>
                  <p className="flex items-center space-x-2 text-gray-700">
                    <Check className="h-5 w-5 text-[#00838F]" />
                    <span>Cepat & Mudah</span>
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal delayMs={150}>
                <div className="bg-[#E0F7FA] p-8 rounded-2xl text-center shadow-sm">
                  <div className="bg-white p-6 rounded-xl shadow-lg inline-block mb-4 hover:shadow-xl transition-shadow duration-300">
                    <QrCode className="h-40 w-40 sm:h-48 sm:w-48 text-gray-300" />
                  </div>
                  <p className="text-gray-600 text-sm">
                    Scan kode QR di atas atau hubungi kami untuk mendapatkan kode QRIS
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Jemput Zakat Section */}
      <section id="jemput" className="py-20 bg-[#E0F7FA]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <ScrollReveal className="order-2 md:order-1">
                <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="w-20 h-20 bg-gradient-to-br from-[#00BCD4] to-[#006064] rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Truck className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-center text-gray-900 mb-4">
                    Jadwalkan Jemput Zakat
                  </h3>
                  <p className="text-gray-600 text-center mb-6">
                    Hubungi kami untuk menjadwalkan jemput zakat, infaq, dan sedekah
                    langsung ke rumah atau kantor Anda.
                  </p>
                  <button
                    onClick={handleWhatsAppClick}
                    className="relative overflow-hidden w-full flex items-center justify-center space-x-2 bg-[#25D366] hover:bg-[#128C7E] text-white py-4 rounded-xl font-semibold transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <MessageCircle className="h-5 w-5" />
                    <span>Hubungi via WhatsApp</span>
                    {shine}
                  </button>
                  <div className="mt-4 text-center">
                    <a href="tel:081223343416" className="flex items-center justify-center space-x-2 text-[#00838F] font-semibold">
                      <Phone className="h-5 w-5" />
                      <span>0812-2334-3416</span>
                    </a>
                  </div>
                </div>
              </ScrollReveal>
              <ScrollReveal delayMs={150} className="order-1 md:order-2">
                <div className="inline-flex items-center space-x-2 bg-white text-[#00838F] px-4 py-2 rounded-full mb-6 shadow-sm">
                  <Truck className="h-5 w-5" />
                  <span className="text-sm font-semibold">Layanan Jemput</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  Jemput <span className="text-[#00838F]">Zakat</span>
                </h2>
                <p className="text-gray-600 mb-6">
                  Kami menyediakan layanan jemput zakat, infaq, dan sedekah ke rumah
                  atau kantor Anda di wilayah Sidoarjo dan sekitarnya.
                </p>
                <div className="space-y-3">
                  <p className="flex items-center space-x-2 text-gray-700">
                    <Check className="h-5 w-5 text-[#00838F]" />
                    <span>Gratis, tanpa biaya tambahan</span>
                  </p>
                  <p className="flex items-center space-x-2 text-gray-700">
                    <Check className="h-5 w-5 text-[#00838F]" />
                    <span>Wilayah Sidoarjo dan sekitarnya</span>
                  </p>
                  <p className="flex items-center space-x-2 text-gray-700">
                    <Check className="h-5 w-5 text-[#00838F]" />
                    <span>Penjadwalan fleksibel</span>
                  </p>
                  <p className="flex items-center space-x-2 text-gray-700">
                    <Check className="h-5 w-5 text-[#00838F]" />
                    <span>Bukti penerimaan resmi</span>
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Donation Steps */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-12 md:mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Langkah <span className="text-[#00838F]">Berdonasi</span>
            </h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {donationSteps.map((item, index) => (
              <ScrollReveal key={index} delayMs={index * 100} className="h-full">
                <SpotlightCard className="h-full p-6 bg-white border-gray-100 text-center shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#00BCD4] to-[#006064] rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold shadow-lg group-hover:scale-110 transition-transform duration-300">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                  {index < donationSteps.length - 1 && (
                    <ArrowRight className="h-6 w-6 text-gray-300 mx-auto mt-4 hidden md:block rotate-0 md:rotate-0" />
                  )}
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Zakat Calculator CTA */}
      <section className="relative overflow-hidden py-20 md:py-24 bg-gradient-to-br from-[#004D40] via-[#006064] to-[#00838F]">
        <div className="pointer-events-none absolute -left-16 top-0 h-72 w-72 rounded-full bg-[#00BCD4]/25 blur-3xl animate-mk-drift" aria-hidden></div>
        <div className="pointer-events-none absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-[#FFB300]/20 blur-3xl animate-mk-drift" style={{ animationDelay: '-6s' }} aria-hidden></div>
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-4xl mx-auto text-center">
            <Calculator className="h-16 w-16 text-[#FFB300] mx-auto mb-6 animate-mk-float" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Hitung Zakat Anda
            </h2>
            <p className="text-lg text-[#B2EBF2] mb-8 leading-relaxed">
              Belum tahu berapa zakat yang harus Anda keluarkan? Hubungi kami untuk
              konsultasi perhitungan zakat Anda.
            </p>
            <button
              onClick={handleWhatsAppClick}
              className="relative overflow-hidden inline-flex items-center space-x-2 bg-gradient-to-r from-[#FFB300] to-[#FFC107] hover:from-[#FFA000] hover:to-[#FFB300] text-gray-900 px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Konsultasi Zakat</span>
              {shine}
            </button>
          </ScrollReveal>
        </div>
      </section>

      {/* Confirmation CTA */}
      <section className="py-20 md:py-24 bg-gradient-to-b from-white to-[#E0F7FA]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Sudah Transfer? <span className="text-[#00838F]">Konfirmasi Donasi</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Kirimkan bukti transfer Anda via WhatsApp untuk konfirmasi penerimaan
              dan mendapatkan laporan penggunaan donasi.
            </p>
            <button
              onClick={handleWhatsAppClick}
              className="relative overflow-hidden flex items-center justify-center space-x-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 mx-auto"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Konfirmasi via WhatsApp</span>
              {shine}
            </button>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
