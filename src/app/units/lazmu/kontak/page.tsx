// src/app/units/lazmu/kontak/page.tsx
'use client';

import React from 'react';
import Link from 'next/link';
import {
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  Instagram,
  ExternalLink,
  Heart,
  ArrowRight,
  Ambulance,
  Users,
  Building2,
} from 'lucide-react';
import { ScrollReveal, SpotlightCard } from '@/components/motion';

export default function KontakPage() {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/6281223343416?text=Assalamualaikum,%20saya%20ingin%20bertanya%20tentang%20LAZ%20Muhajirin', '_blank');
  };

  const contacts = [
    {
      icon: Phone,
      title: 'Careline',
      value: '031-8674030',
      link: 'tel:0318674030',
      color: 'bg-blue-500',
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp Info/Donasi',
      value: '0812-2334-3416',
      link: 'https://wa.me/6281223343416',
      color: 'bg-green-500',
    },
    {
      icon: Ambulance,
      title: 'Ambulance Gratis',
      value: '081-55-4444-576',
      link: 'tel:081554444576',
      subtitle: '24 Jam',
      color: 'bg-red-500',
    },
    {
      icon: Users,
      title: 'Perawatan Jenazah',
      value: '0813-3102-6307',
      link: 'tel:081331026307',
      color: 'bg-gray-600',
    },
  ];

  const socialMedia = [
    {
      icon: Instagram,
      title: 'LAZ Muhajirin',
      handle: '@lazmuhajirinrewwin',
      link: 'https://instagram.com/lazmuhajirinrewwin',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Instagram,
      title: 'Yayasan Al Muhajirin',
      handle: '@almuhajirinrewwin',
      link: 'https://instagram.com/almuhajirinrewwin',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: ExternalLink,
      title: 'Linktree',
      handle: 'lazmuhajirinrewwin',
      link: 'https://linktr.ee/lazmuhajirinrewwin',
      color: 'from-[#00BCD4] to-[#006064]',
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
                <Phone className="h-5 w-5 text-[#FFB300]" />
                <span className="text-sm font-medium">Kontak Kami</span>
              </div>
            </ScrollReveal>
            <ScrollReveal delayMs={100}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight drop-shadow-lg">
                Hubungi Kami
              </h1>
            </ScrollReveal>
            <ScrollReveal delayMs={200}>
              <p className="text-lg md:text-xl text-[#B2EBF2] leading-relaxed">
                Kami siap melayani pertanyaan, konsultasi zakat, dan informasi program
                LAZ Muhajirin.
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

      {/* Contact Cards */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {contacts.map((contact, index) => (
              <ScrollReveal key={index} delayMs={index * 100} className="h-full">
                <a
                  href={contact.link}
                  target={contact.link.startsWith('http') ? '_blank' : undefined}
                  rel={contact.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="block h-full"
                >
                  <SpotlightCard className="h-full p-6 bg-white border-gray-100 text-center shadow-md hover:shadow-xl hover:border-[#00BCD4] hover:-translate-y-1 transition-all duration-300 group">
                    <div className={`w-16 h-16 ${contact.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                      <contact.icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{contact.title}</h3>
                    {contact.subtitle && (
                      <p className="text-sm text-gray-500 mb-1">{contact.subtitle}</p>
                    )}
                    <p className="text-xl font-semibold text-[#00838F]">{contact.value}</p>
                  </SpotlightCard>
                </a>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Address & Map */}
      <section className="relative overflow-hidden py-20 bg-[#E0F7FA]">
        <div className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-[#00BCD4]/20 blur-3xl animate-mk-drift" aria-hidden></div>
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Address Info */}
              <ScrollReveal>
                <div className="inline-flex items-center space-x-2 bg-white text-[#00838F] px-4 py-2 rounded-full mb-6 shadow-sm">
                  <MapPin className="h-5 w-5" />
                  <span className="text-sm font-semibold">Sekretariat</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
                  LAZ Muhajirin <span className="text-[#00838F]">Rewwin</span>
                </h2>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4 group">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-110 transition-transform duration-300">
                      <MapPin className="h-6 w-6 text-[#00838F]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Alamat</h4>
                      <p className="text-gray-600 leading-relaxed">
                        Jl. Rajawali No. 207, Rewwin<br />
                        Kecamatan Waru, Sidoarjo<br />
                        Jawa Timur, Indonesia 61256
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4 group">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-110 transition-transform duration-300">
                      <Clock className="h-6 w-6 text-[#00838F]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Jam Operasional</h4>
                      <p className="text-gray-600 leading-relaxed">
                        Senin - Jumat: 08.00 - 16.00 WIB<br />
                        Sabtu: 08.00 - 12.00 WIB<br />
                        <span className="text-red-600 font-semibold">Ambulance: 24 Jam</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4 group">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-110 transition-transform duration-300">
                      <Building2 className="h-6 w-6 text-[#00838F]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Lokasi</h4>
                      <p className="text-gray-600 leading-relaxed">
                        Berada di kompleks Masjid Al Muhajirin Rewwin
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* Map Placeholder */}
              <ScrollReveal delayMs={150}>
                <div className="bg-white p-4 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="bg-gray-200 rounded-xl h-72 md:h-80 flex items-center justify-center">
                    <div className="text-center text-gray-600">
                      <MapPin className="h-12 w-12 mx-auto mb-2" />
                      <p className="font-medium">Google Maps</p>
                      <p className="text-sm">Masjid Al Muhajirin Rewwin</p>
                      <a
                        href="https://maps.google.com/?q=Masjid+Al+Muhajirin+Rewwin+Sidoarjo"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1 text-[#00838F] font-semibold mt-2 hover:text-[#006064] hover:underline transition-colors"
                      >
                        <span>Buka di Google Maps</span>
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-12 md:mb-14">
            <div className="inline-flex items-center space-x-2 bg-[#E0F7FA] text-[#00838F] px-4 py-2 rounded-full mb-6">
              <Instagram className="h-5 w-5" />
              <span className="text-sm font-semibold">Media Sosial</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ikuti Kami di <span className="text-[#00838F]">Sosial Media</span>
            </h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {socialMedia.map((social, index) => (
              <ScrollReveal key={index} delayMs={index * 100} className="h-full">
                <a
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full"
                >
                  <SpotlightCard className="h-full p-6 bg-white border-gray-100 text-center shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                    <div className={`w-14 h-14 bg-gradient-to-r ${social.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <social.icon className="h-7 w-7 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{social.title}</h3>
                    <p className="text-[#00838F] font-medium break-words">{social.handle}</p>
                  </SpotlightCard>
                </a>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Contact CTA */}
      <section className="relative overflow-hidden py-20 md:py-24 bg-gradient-to-br from-[#004D40] via-[#006064] to-[#00838F]">
        <div className="pointer-events-none absolute -left-16 top-0 h-72 w-72 rounded-full bg-[#00BCD4]/25 blur-3xl animate-mk-drift" aria-hidden></div>
        <div className="pointer-events-none absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-[#FFB300]/20 blur-3xl animate-mk-drift" style={{ animationDelay: '-6s' }} aria-hidden></div>
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-4xl mx-auto text-center">
            <MessageCircle className="h-16 w-16 text-[#FFB300] mx-auto mb-6 animate-mk-float" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ada Pertanyaan?
            </h2>
            <p className="text-lg text-[#B2EBF2] mb-8 max-w-2xl mx-auto leading-relaxed">
              Jangan ragu untuk menghubungi kami. Tim kami siap membantu menjawab
              pertanyaan seputar zakat, infaq, sedekah, wakaf, dan program kami.
            </p>
            <button
              onClick={handleWhatsAppClick}
              className="relative overflow-hidden inline-flex items-center space-x-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Chat via WhatsApp</span>
              {shine}
            </button>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-24 bg-gradient-to-b from-white to-[#E0F7FA]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Siap Menyalurkan <span className="text-[#00838F]">ZISWAF?</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Tunaikan zakat, infaq, sedekah, dan wakaf Anda melalui LAZ Muhajirin.
            </p>
            <Link
              href="/donasi"
              className="relative overflow-hidden inline-flex items-center space-x-2 bg-gradient-to-r from-[#FFB300] to-[#FFC107] hover:from-[#FFA000] hover:to-[#FFB300] text-gray-900 px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <Heart className="h-5 w-5" />
              <span>Donasi Sekarang</span>
              <ArrowRight className="h-5 w-5" />
              {shine}
            </Link>
          </ScrollReveal>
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
    </div>
  );
}
