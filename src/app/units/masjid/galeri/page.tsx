// src/app/units/masjid/galeri/page.tsx
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ScrollReveal, SpotlightCard } from '@/components/motion';
import { X, Camera, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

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

export default function GaleriPage() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const galleryItems = [
    {
      src: '/images/masjid/tahsin.jpeg',
      alt: 'Kajian Tahsin',
      category: 'Kajian',
      description: 'Kajian Tahsin untuk memperbaiki bacaan Al-Qur\'an',
      date: '2024',
    },
    {
      src: '/images/masjid/lomba-adzan.jpg',
      alt: 'Lomba Adzan',
      category: 'Event',
      description: 'Lomba Adzan dalam rangka memperingati hari besar Islam',
      date: '2024',
    },
    {
      src: '/images/masjid/pelatihan-kaligrafi.jpeg',
      alt: 'Pelatihan Kaligrafi',
      category: 'Pelatihan',
      description: 'Pelatihan kaligrafi untuk jamaah dan anak-anak',
      date: '2024',
    },
    {
      src: '/images/masjid/almuhajirin-berkisah.jpg',
      alt: 'Al Muhajirin Berkisah',
      category: 'Kegiatan',
      description: 'Program Al Muhajirin Berkisah untuk anak-anak',
      date: '2024',
    },
    {
      src: '/images/masjid/tadarus-senin.jpeg',
      alt: 'Tadarus Senin',
      category: 'Kajian',
      description: 'Kegiatan tadarus rutin setiap hari Senin',
      date: '2024',
    },
    {
      src: '/images/masjid/sholat-malam-ramadhan.jpg',
      alt: 'Sholat Malam Ramadhan',
      category: 'Ibadah',
      description: 'Sholat tarawih dan qiyamul lail di bulan Ramadhan',
      date: '2024',
    },
    {
      src: '/images/masjid/sholat-ied-putri.jpg',
      alt: 'Sholat Ied Jamaah Putri',
      category: 'Ibadah',
      description: 'Pelaksanaan sholat Idul Fitri/Adha jamaah putri',
      date: '2024',
    },
    {
      src: '/images/masjid/sholat-ied-putra.jpg',
      alt: 'Sholat Ied Jamaah Putra',
      category: 'Ibadah',
      description: 'Pelaksanaan sholat Idul Fitri/Adha jamaah putra',
      date: '2024',
    },
    {
      src: '/images/masjid/pembelajaran-kaligrafi.jpeg',
      alt: 'Pembelajaran Kaligrafi',
      category: 'Pelatihan',
      description: 'Kelas pembelajaran seni kaligrafi Arab',
      date: '2024',
    },
    {
      src: '/images/masjid/pelatihan-perawatan-jenazah-muslimah.jpeg',
      alt: 'Pelatihan Perawatan Jenazah Muslimah',
      category: 'Pelatihan',
      description: 'Pelatihan tata cara perawatan jenazah untuk muslimah',
      date: '2024',
    },
    {
      src: '/images/masjid/lomba-kaligrafi-anak.jpg',
      alt: 'Lomba Kaligrafi Anak',
      category: 'Event',
      description: 'Lomba kaligrafi untuk anak-anak dalam rangka PHBI',
      date: '2024',
    },
    {
      src: '/images/masjid/aktivitas-tadarus-muhajirin-kids.jpeg',
      alt: 'Tadarus Muhajirin Kids',
      category: 'Kegiatan',
      description: 'Aktivitas tadarus Al-Qur\'an untuk anak-anak Muhajirin Kids',
      date: '2024',
    },
  ];

  const categories = ['Semua', 'Ibadah', 'Kajian', 'Pelatihan', 'Event', 'Kegiatan'];
  const [activeCategory, setActiveCategory] = useState('Semua');

  const filteredGallery = activeCategory === 'Semua'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  const handlePrevious = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? filteredGallery.length - 1 : selectedImage - 1);
    }
  };

  const handleNext = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === filteredGallery.length - 1 ? 0 : selectedImage + 1);
    }
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#004D52] via-[#006064] to-[#00838F] pt-24 pb-28 md:pt-28 md:pb-36">
        <DarkBackdrop />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <ScrollReveal>
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-4 py-2 rounded-full mb-6">
                <Camera className="h-5 w-5 text-[#E6C877]" />
                <span className="text-sm font-medium">Galeri</span>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={100}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Dokumentasi Kegiatan
              </h1>
            </ScrollReveal>

            <ScrollReveal delayMs={200}>
              <p className="text-lg md:text-xl text-white/90 leading-relaxed">
                Momen-momen berharga dari berbagai kegiatan di Masjid Al Muhajirin Rewwin
              </p>
            </ScrollReveal>
          </div>
        </div>

        <div className="absolute bottom-0 inset-x-0 text-white" aria-hidden>
          <WaveDivider />
        </div>
      </section>

      {/* Category Filter */}
      <section className="relative py-8 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-5 sm:px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeCategory === category
                      ? 'bg-gradient-to-r from-[#00838F] to-[#004D52] text-white shadow-lg scale-105'
                      : 'bg-gray-100 text-gray-700 hover:bg-[#E0F7FA] hover:text-[#006064]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="relative py-16 md:py-24 bg-gradient-to-b from-gray-50 to-[#E0F7FA]/50 overflow-hidden">
        <div className="absolute -top-20 -right-24 w-[360px] h-[360px] rounded-full blur-3xl bg-[#00BCD4]/10 pointer-events-none" aria-hidden />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {filteredGallery.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {filteredGallery.map((item, index) => (
                <ScrollReveal key={index} delayMs={(index % 3) * 100} className="h-full">
                  <SpotlightCard className="h-full p-0 group cursor-pointer bg-white shadow-lg border-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                    <div onClick={() => setSelectedImage(index)}>
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <Image
                          src={item.src}
                          alt={item.alt}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div className="absolute bottom-4 left-4 right-4 text-white transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                          <p className="font-semibold">{item.alt}</p>
                          <p className="text-sm text-white/80">{item.category}</p>
                        </div>
                      </div>
                      <div className="p-5">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-[#00838F]">{item.category}</span>
                          <span className="text-sm text-gray-500 flex items-center">
                            <Calendar className="h-3 w-3 mr-1" />
                            {item.date}
                          </span>
                        </div>
                        <h3 className="font-semibold text-gray-900">{item.alt}</h3>
                        <p className="text-sm text-gray-600 mt-1 leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  </SpotlightCard>
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Camera className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">Belum ada foto di kategori ini</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-50"
          >
            <X className="h-8 w-8" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handlePrevious();
            }}
            className="absolute left-4 text-white hover:text-gray-300 transition-colors z-50 bg-black/30 rounded-full p-2"
          >
            <ChevronLeft className="h-8 w-8" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            className="absolute right-4 text-white hover:text-gray-300 transition-colors z-50 bg-black/30 rounded-full p-2"
          >
            <ChevronRight className="h-8 w-8" />
          </button>

          <div
            className="relative max-w-5xl max-h-[80vh] w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] w-full">
              <Image
                src={filteredGallery[selectedImage].src}
                alt={filteredGallery[selectedImage].alt}
                fill
                className="object-contain"
              />
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
              <h3 className="text-xl font-semibold">{filteredGallery[selectedImage].alt}</h3>
              <p className="text-white/80">{filteredGallery[selectedImage].description}</p>
              <div className="flex items-center space-x-4 mt-2 text-sm text-white/60">
                <span>{filteredGallery[selectedImage].category}</span>
                <span>{filteredGallery[selectedImage].date}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="relative py-16 md:py-20 bg-gradient-to-r from-[#B2EBF2] via-[#80DEEA] to-[#B2EBF2] overflow-hidden">
        <div className="absolute -top-24 -left-16 w-72 h-72 rounded-full blur-3xl bg-white/40 pointer-events-none animate-mk-drift" aria-hidden />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <ScrollReveal>
              <h2 className="text-2xl md:text-4xl font-bold text-[#004D52] mb-4">
                Bagikan Momen Berharga Anda
              </h2>
              <p className="text-[#006064] mb-8 leading-relaxed">
                Punya foto kegiatan di Masjid Al Muhajirin? Kirimkan ke kami untuk ditampilkan di galeri.
              </p>
            </ScrollReveal>
            <ScrollReveal delayMs={150}>
              <a
                href="https://wa.me/6282126380665?text=Assalamualaikum,%20saya%20ingin%20mengirimkan%20foto%20kegiatan%20untuk%20galeri"
                target="_blank"
                rel="noopener noreferrer"
                className="relative overflow-hidden inline-flex items-center space-x-2 bg-gradient-to-r from-[#00838F] to-[#004D52] text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <Camera className="h-5 w-5" />
                <span>Kirim Foto</span>
                <span aria-hidden className="pointer-events-none absolute inset-y-0 w-14 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-mk-shine" />
              </a>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
