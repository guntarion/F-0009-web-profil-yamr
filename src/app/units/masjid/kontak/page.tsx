// src/app/units/masjid/kontak/page.tsx
'use client';

import React from 'react';
import Image from 'next/image';
import { ScrollReveal, SpotlightCard } from '@/components/motion';
import {
  MapPin,
  Phone,
  Clock,
  Mail,
  MessageCircle,
  Facebook,
  Instagram,
  Youtube,
  ExternalLink,
  Copy,
  Check,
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

export default function KontakPage() {
  const [copied, setCopied] = React.useState(false);

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/6282126380665?text=Assalamualaikum,%20saya%20ingin%20bertanya%20tentang%20Masjid%20Al%20Muhajirin%20Rewwin', '_blank');
  };

  const handleCopyRekening = () => {
    navigator.clipboard.writeText('7195656578');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Alamat',
      content: 'Jl. Rajawali No. 207, Rewwin, Waru, Sidoarjo, Jawa Timur 61256',
      action: {
        label: 'Lihat di Google Maps',
        href: 'https://maps.app.goo.gl/WBXFy8CczJ5o4us27',
        external: true,
      },
      color: 'from-[#FF9800] to-[#E65100]',
    },
    {
      icon: Phone,
      title: 'WhatsApp',
      content: '0821-2638-0665',
      action: {
        label: 'Chat via WhatsApp',
        onClick: handleWhatsAppClick,
      },
      color: 'from-[#25D366] to-[#128C7E]',
    },
    {
      icon: Clock,
      title: 'Jam Operasional',
      content: 'Masjid: 24 Jam\nSekretariat: Senin - Jumat, 08.00 - 17.00 WIB',
      color: 'from-[#00BCD4] to-[#006064]',
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'masjid@muhajirinrewwin.or.id',
      action: {
        label: 'Kirim Email',
        href: 'mailto:masjid@muhajirinrewwin.or.id',
      },
      color: 'from-[#4CAF50] to-[#2E7D32]',
    },
  ];

  const socialMedia = [
    {
      icon: Instagram,
      name: 'Instagram',
      handle: '@almuhajirinrewwin',
      href: 'https://instagram.com/almuhajirinrewwin',
      color: 'from-[#833AB4] via-[#FD1D1D] to-[#F77737]',
    },
    {
      icon: Facebook,
      name: 'Facebook',
      handle: 'Masjid Al Muhajirin',
      href: 'https://facebook.com/masjidalmuhajirin',
      color: 'from-[#1877F2] to-[#0D65D9]',
    },
    {
      icon: Youtube,
      name: 'YouTube',
      handle: 'Masjid Al Muhajirin',
      href: 'https://youtube.com/@masjidalmuhajirin',
      color: 'from-[#FF0000] to-[#CC0000]',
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
                <MapPin className="h-5 w-5 text-[#E6C877]" />
                <span className="text-sm font-medium">Kontak Kami</span>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={100}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Hubungi Kami
              </h1>
            </ScrollReveal>

            <ScrollReveal delayMs={200}>
              <p className="text-lg md:text-xl text-white/90 leading-relaxed">
                Kami siap melayani pertanyaan dan informasi seputar kegiatan Masjid Al Muhajirin
              </p>
            </ScrollReveal>
          </div>
        </div>

        <div className="absolute bottom-0 inset-x-0 text-white" aria-hidden>
          <WaveDivider />
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="relative py-16 md:py-20 bg-white overflow-hidden">
        <div className="absolute -top-20 -right-24 w-[360px] h-[360px] rounded-full blur-3xl bg-[#00BCD4]/10 pointer-events-none" aria-hidden />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
            {contactInfo.map((info, index) => (
              <ScrollReveal key={index} delayMs={(index % 2) * 100} className="h-full">
                <SpotlightCard className="h-full p-6 bg-white shadow-lg group border-gray-100 hover:border-[#00BCD4]/40 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="flex items-start space-x-4">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${info.color} flex items-center justify-center flex-shrink-0 group-hover:rotate-6 transition-transform duration-300`}>
                      <info.icon className="h-7 w-7 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-gray-900 mb-2">{info.title}</h3>
                      <p className="text-gray-600 whitespace-pre-line leading-relaxed break-words">{info.content}</p>
                      {info.action && (
                        <div className="mt-3">
                          {info.action.onClick ? (
                            <button
                              onClick={info.action.onClick}
                              className="inline-flex items-center text-sm font-medium text-[#00838F] hover:text-[#006064] transition-colors"
                            >
                              {info.action.label}
                              <ExternalLink className="h-4 w-4 ml-1" />
                            </button>
                          ) : (
                            <a
                              href={info.action.href}
                              target={info.action.external ? '_blank' : undefined}
                              rel={info.action.external ? 'noopener noreferrer' : undefined}
                              className="inline-flex items-center text-sm font-medium text-[#00838F] hover:text-[#006064] transition-colors"
                            >
                              {info.action.label}
                              <ExternalLink className="h-4 w-4 ml-1" />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="relative py-16 md:py-20 bg-gradient-to-b from-gray-50 to-[#E0F7FA]/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <ScrollReveal>
              <div className="text-center mb-8 md:mb-10">
                <h2 className={`text-2xl md:text-4xl font-bold mb-4 pb-1 ${GRADIENT_HEADING}`}>
                  Lokasi Masjid
                </h2>
                <p className="text-gray-600">
                  Masjid Al Muhajirin berlokasi di Perumahan Rewwin, Waru, Sidoarjo
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={100}>
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden border border-white">
                <div className="aspect-[16/9] relative">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3956.7089397394377!2d112.7383!3d-7.3548!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMjEnMTcuMyJTIDExMsKwNDQnMTguMCJF!5e0!3m2!1sen!2sid!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0, position: 'absolute', inset: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
                <div className="p-4 bg-gradient-to-r from-[#00BCD4]/10 to-[#006064]/10">
                  <a
                    href="https://maps.app.goo.gl/WBXFy8CczJ5o4us27"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-[#006064] font-medium hover:text-[#00838F] transition-colors"
                  >
                    <MapPin className="h-5 w-5 mr-2" />
                    Buka di Google Maps
                    <ExternalLink className="h-4 w-4 ml-1" />
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="relative py-16 md:py-20 bg-white overflow-hidden">
        <div className="absolute -bottom-24 -left-24 w-[340px] h-[340px] rounded-full blur-3xl bg-[#C9A24B]/10 pointer-events-none" aria-hidden />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto">
            <ScrollReveal>
              <div className="text-center mb-8 md:mb-10">
                <h2 className={`text-2xl md:text-4xl font-bold mb-4 pb-1 ${GRADIENT_HEADING}`}>
                  Ikuti Media Sosial Kami
                </h2>
                <p className="text-gray-600">
                  Dapatkan informasi terbaru seputar kegiatan masjid
                </p>
              </div>
            </ScrollReveal>

            <div className="grid sm:grid-cols-3 gap-6">
              {socialMedia.map((social, index) => (
                <ScrollReveal key={index} delayMs={index * 100} className="h-full">
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full group"
                  >
                    <SpotlightCard className="h-full p-6 bg-white shadow-lg border-gray-100 group-hover:border-[#00BCD4]/40 group-hover:shadow-xl group-hover:-translate-y-1 transition-all duration-300">
                      <div className="flex items-center space-x-4">
                        <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${social.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                          <social.icon className="h-7 w-7 text-white" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-bold text-gray-900">{social.name}</h3>
                          <p className="text-sm text-gray-600 break-words">{social.handle}</p>
                        </div>
                      </div>
                    </SpotlightCard>
                  </a>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Donation Info Section */}
      <section className="relative py-16 md:py-24 bg-gradient-to-br from-[#004D52] via-[#006064] to-[#00838F] overflow-hidden">
        <DarkBackdrop />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <ScrollReveal>
                <div className="text-white">
                  <h2 className="text-2xl md:text-4xl font-bold mb-4">
                    Infaq & Donasi
                  </h2>
                  <p className="text-[#B2EBF2] mb-6 leading-relaxed">
                    Dukung program-program masjid melalui infaq dan donasi Anda.
                    Setiap kontribusi akan digunakan untuk kemakmuran masjid.
                  </p>
                  <button
                    onClick={handleWhatsAppClick}
                    className="relative overflow-hidden inline-flex items-center space-x-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <MessageCircle className="h-5 w-5" />
                    <span>Konfirmasi Donasi</span>
                    <span aria-hidden className="pointer-events-none absolute inset-y-0 w-14 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-mk-shine" />
                  </button>
                </div>
              </ScrollReveal>

              <ScrollReveal delayMs={150}>
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-xl">
                  <p className="text-white/80 text-sm mb-2">Transfer ke:</p>
                  <div className="bg-white rounded-xl p-4 mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <Image
                        src="/images/Logo-Yayasan-AlMuhajirin.png"
                        alt="BSI"
                        width={60}
                        height={30}
                        className="object-contain"
                      />
                      <span className="text-sm text-gray-500">Bank BSI</span>
                    </div>
                    <p className="text-2xl font-bold text-[#006064]">719.5656.578</p>
                    <p className="text-sm text-gray-600">a/n. Infaq Masjid Al-Muhajirin Rewwin</p>
                  </div>
                  <button
                    onClick={handleCopyRekening}
                    className="w-full bg-white/10 hover:bg-white/20 border border-white/20 text-white py-3 rounded-xl font-medium transition-colors flex items-center justify-center space-x-2"
                  >
                    {copied ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
                    <span>{copied ? 'Tersalin!' : 'Salin No. Rekening'}</span>
                  </button>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 md:py-20 bg-gradient-to-r from-[#B2EBF2] via-[#80DEEA] to-[#B2EBF2] overflow-hidden">
        <div className="absolute -top-24 -left-16 w-72 h-72 rounded-full blur-3xl bg-white/40 pointer-events-none animate-mk-drift" aria-hidden />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <ScrollReveal>
              <h2 className="text-2xl md:text-4xl font-bold text-[#004D52] mb-4">
                Ada Pertanyaan?
              </h2>
              <p className="text-[#006064] mb-8 leading-relaxed">
                Jangan ragu untuk menghubungi kami. Tim kami siap membantu Anda.
              </p>
            </ScrollReveal>
            <ScrollReveal delayMs={150}>
              <button
                onClick={handleWhatsAppClick}
                className="relative overflow-hidden inline-flex items-center space-x-2 bg-gradient-to-r from-[#00838F] to-[#004D52] text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Chat via WhatsApp</span>
                <span aria-hidden className="pointer-events-none absolute inset-y-0 w-14 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-mk-shine" />
              </button>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
