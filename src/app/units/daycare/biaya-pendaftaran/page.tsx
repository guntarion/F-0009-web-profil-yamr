// src/app/(WebsiteLayout)/biaya-pendaftaran/page.tsx
'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { 
  Calculator,
  FileText,
  Users,
  Clock,
  CheckCircle,
  ArrowRight,
  Phone,
  AlertCircle,
  Banknote,
  Smartphone,
  Building,
  Calendar,
  Baby,
  GraduationCap,
  Heart
} from 'lucide-react';
import { ScrollReveal } from '@/components/motion';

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
 * Biaya & Pendaftaran page for Daycare Al Muhajirin Rewwin
 * Comprehensive pricing information, cost calculator, and registration process
 */
export default function BiayaPendaftaranPage() {
  const [selectedAge, setSelectedAge] = useState('');
  const [selectedProgram, setSelectedProgram] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [numChildren, setNumChildren] = useState(1);
  const [period, setPeriod] = useState(1);
  const [calculatedCost, setCalculatedCost] = useState<{
    registrationFee: number;
    entryFee: number;
    activityFee: number;
    totalInitial: number;
    monthlyFee: number;
    totalPeriod: number;
    dailyFee: number;
    numChildren: number;
    period: number;
  } | null>(null);

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/6281314661918?text=Assalamualaikum,%20saya%20ingin%20bertanya%20tentang%20Biaya%20%26%20Pendaftaran%20Daycare%20Al%20Muhajirin%20Rewwin', '_blank');
  };

  const pricingFullday = [
    {
      ageGroup: "3 Bulan - 23 Bulan",
      icon: "👶",
      registrationFee: 150000,
      entryFee: 500000,
      activityFee: 250000,
      totalInitial: 900000,
      monthlyFee: 1500000,
      features: [
        "Pengasuhan fullday (07.00-17.00 WIB)",
        "Makan 2x + snack sore bergizi",
        "Program pembelajaran terstruktur",
        "Tidur siang dengan fasilitas lengkap",
        "Aktivitas kreatif dan motorik",
        "Pembiasaan ibadah dan akhlak",
        "Laporan perkembangan harian",
        "Konsultasi parenting gratis"
      ]
    },
    {
      ageGroup: "2 Tahun - 3 Tahun",
      icon: "🧒",
      registrationFee: 150000,
      entryFee: 500000,
      activityFee: 250000,
      totalInitial: 900000,
      monthlyFee: 1400000,
      features: [
        "Semua fasilitas paket 3-23 bulan",
        "Program pre-school preparation",
        "Toilet training intensif",
        "Pembelajaran akademik dasar",
        "Sosialisasi dengan teman sebaya"
      ]
    }
  ];

  const pricingAfterSchool = {
    internal: {
      registrationFee: 0,
      entryFee: 0,
      activityFee: 0,
      totalInitial: 0,
      monthlyFee: 900000
    },
    external: {
      registrationFee: 150000,
      entryFee: 500000,
      activityFee: 250000,
      totalInitial: 900000,
      monthlyFee: 900000
    },
    features: [
      "Pengasuhan setelah sekolah hingga 17.00 WIB",
      "Makan siang + snack sore",
      "Bimbingan PR dan aktivitas sekolah",
      "Program pengembangan bakat",
      "Kegiatan sosialisasi dan bermain",
      "Pembiasaan mengaji dan doa",
      "Rest time untuk pemulihan energi"
    ]
  };

  const pricingHarian = [
    {
      ageGroup: "2 Tahun - 6 Tahun (Internal)",
      registrationFee: 0,
      dailyFee: 80000,
      totalInitial: 0
    },
    {
      ageGroup: "2 Tahun - 6 Tahun (External)",
      registrationFee: 150000,
      dailyFee: 80000,
      totalInitial: 230000
    },
    {
      ageGroup: "3 Bulan - 23 Bulan",
      registrationFee: 150000,
      dailyFee: 90000,
      totalInitial: 240000
    }
  ];

  const promoPrograms = [
    {
      title: "Early Bird Discount",
      discount: "20%",
      description: "Diskon biaya pendaftaran untuk 10 pendaftar pertama setiap bulan",
      requirement: "Daftar 1 bulan sebelum mulai",
      icon: "🎉"
    },
    {
      title: "Family Package",
      discount: "15-25%",
      description: "Diskon SPP untuk anak kedua (15%) dan ketiga (25%)",
      requirement: "Saudara kandung yang bersamaan",
      icon: "👨‍👩‍👧‍👦"
    },
    {
      title: "Referral Bonus",
      discount: "Rp 200.000",
      description: "Cashback untuk yang mereferensikan, diskon untuk yang direferensikan",
      requirement: "Minimal 3 bulan program",
      icon: "🤝"
    }
  ];

  const paymentMethods = [
    {
      category: "Transfer Bank",
      methods: [
        { name: "BCA", account: "1234567890", holder: "Yayasan Al Muhajirin Rewwin" },
        { name: "Mandiri", account: "0987654321", holder: "Yayasan Al Muhajirin Rewwin" },
        { name: "BRI", account: "5678901234", holder: "Yayasan Al Muhajirin Rewwin" }
      ] as { name: string; account: string; holder: string }[],
      icon: <Building className="h-6 w-6 text-brand-mid" />
    },
    {
      category: "E-Wallet",
      methods: [
        { name: "GoPay", info: "Scan QR Code di tempat" },
        { name: "OVO", info: "Nomor terdaftar di administrasi" },
        { name: "DANA", info: "Link pembayaran via WhatsApp" }
      ] as { name: string; info: string }[],
      icon: <Smartphone className="h-6 w-6 text-brand-mid" />
    },
    {
      category: "Cash",
      methods: [
        { name: "Langsung", info: "Di kantor administrasi daycare" },
        { name: "Waktu", info: "Senin-Jumat 08.00-16.00 WIB" },
        { name: "Bukti", info: "Kwitansi pembayaran resmi" }
      ] as { name: string; info: string }[],
      icon: <Banknote className="h-6 w-6 text-brand-mid" />
    }
  ];

  const registrationSteps = [
    {
      step: 1,
      title: "Konsultasi Awal",
      description: "Hubungi WhatsApp untuk diskusi kebutuhan anak",
      icon: <Phone className="h-8 w-8" />,
      details: ["Konsultasi gratis", "Diskusi kebutuhan anak", "Jadwalkan kunjungan", "Pilih program yang sesuai"]
    },
    {
      step: 2,
      title: "Kunjungan & Assessment", 
      description: "Tour fasilitas dan kenalan dengan tim pengasuh",
      icon: <Users className="h-8 w-8" />,
      details: ["Tour fasilitas", "Meet the team", "Child assessment", "Program recommendation"]
    },
    {
      step: 3,
      title: "Administrasi",
      description: "Isi formulir dan siapkan dokumen yang diperlukan",
      icon: <FileText className="h-8 w-8" />,
      details: ["Isi formulir pendaftaran", "Siapkan dokumen", "Pembayaran biaya", "Foto anak untuk administrasi"]
    },
    {
      step: 4,
      title: "Orientasi",
      description: "Briefing orang tua dan adaptasi anak",
      icon: <GraduationCap className="h-8 w-8" />,
      details: ["Parent orientation", "Child orientation", "Setup komunikasi", "Trial period 1 minggu"]
    },
    {
      step: 5,
      title: "Mulai Program",
      description: "Hari pertama dengan pendampingan khusus",
      icon: <Baby className="h-8 w-8" />,
      details: ["First day special", "Daily report dimulai", "Regular check-in", "Full integration"]
    }
  ];

  const requiredDocuments = [
    {
      category: "Untuk Anak",
      documents: [
        "Fotocopy Akta Kelahiran (2 lembar)",
        "Fotocopy Kartu Keluarga (2 lembar)", 
        "Pas Foto Anak 3x4 (4 lembar)",
        "Kartu Vaksinasi/Imunisasi (fotocopy)",
        "Surat Keterangan Sehat dari dokter"
      ],
      icon: <Baby className="h-6 w-6 text-brand-mid" />
    },
    {
      category: "Untuk Orang Tua",
      documents: [
        "Fotocopy KTP Ayah (2 lembar)",
        "Fotocopy KTP Ibu (2 lembar)",
        "Nomor Kontak Darurat (min. 2 orang)",
        "Alamat Lengkap tempat tinggal dan kerja",
        "Form Persetujuan yang sudah ditandatangani"
      ],
      icon: <Users className="h-6 w-6 text-brand-mid" />
    },
    {
      category: "Informasi Kesehatan",
      documents: [
        "Riwayat Alergi (makanan, obat, dll)",
        "Kondisi Kesehatan Khusus (jika ada)",
        "Obat-obatan Rutin (jika ada)",
        "Kontak Dokter Anak (jika ada)",
        "Asuransi Kesehatan (jika ada)"
      ],
      icon: <Heart className="h-6 w-6 text-red-600" />
    }
  ];

  const faqs = [
    {
      question: "Apakah ada biaya tersembunyi?",
      answer: "Tidak ada sama sekali. Semua biaya sudah transparan dan tertera. Satu-satunya biaya tambahan hanya overtime jika jemput setelah jam 17.00."
    },
    {
      question: "Bisakah bayar SPP dengan cicilan?",
      answer: "SPP dibayar bulanan, tidak ada cicilan dalam 1 bulan. Namun ada opsi pembayaran di muka untuk 6-12 bulan dengan diskon."
    },
    {
      question: "Bagaimana jika anak sakit dan tidak masuk?",
      answer: "SPP tetap dibayar penuh karena slot tetap reserved. Namun ada kebijakan refund untuk sakit >2 minggu dengan surat dokter."
    },
    {
      question: "Apakah ada diskon untuk anak kedua?",
      answer: "Ya, ada family package dengan diskon 15% untuk anak kedua dan 25% untuk anak ketiga dalam keluarga yang sama."
    },
    {
      question: "Bagaimana dengan libur panjang?",
      answer: "Daycare tetap buka saat libur sekolah. Libur hanya mengikuti kalender nasional. SPP tetap dibayar penuh."
    },
    {
      question: "Bisakah upgrade dari harian ke bulanan?",
      answer: "Bisa kapan saja. Tinggal bayar selisih biaya pendaftaran dan mulai SPP bulan berikutnya."
    }
  ];

  const calculateCost = () => {
    if (!selectedAge || !selectedProgram || !selectedStatus) {
      alert('Mohon lengkapi semua pilihan untuk menghitung biaya');
      return;
    }

    let registrationFee = 0;
    let entryFee = 0;
    let activityFee = 0;
    let monthlyFee = 0;
    let dailyFee = 0;

    // Calculate based on program type
    if (selectedProgram === 'fullday') {
      if (selectedAge === '3-23months') {
        registrationFee = 150000;
        entryFee = 500000;
        activityFee = 250000;
        monthlyFee = 1500000;
      } else if (selectedAge === '2-3years') {
        registrationFee = 150000;
        entryFee = 500000;
        activityFee = 250000;
        monthlyFee = 1400000;
      }
    } else if (selectedProgram === 'afterschool') {
      if (selectedStatus === 'internal') {
        registrationFee = 0;
        entryFee = 0;
        activityFee = 0;
      } else {
        registrationFee = 150000;
        entryFee = 500000;
        activityFee = 250000;
      }
      monthlyFee = 900000;
    } else if (selectedProgram === 'harian') {
      if (selectedAge === '2-6years') {
        if (selectedStatus === 'internal') {
          registrationFee = 0;
        } else {
          registrationFee = 150000;
        }
        dailyFee = 80000;
      } else if (selectedAge === '3-23months') {
        registrationFee = 150000;
        dailyFee = 90000;
      }
    }

    // Apply family discount
    let discountedMonthlyFee = monthlyFee;
    if (numChildren > 1) {
      // First child full price, second child 15% discount, third+ 25% discount
      const secondChildDiscount = monthlyFee * 0.15;
      const thirdPlusDiscount = monthlyFee * 0.25;
      
      if (numChildren === 2) {
        discountedMonthlyFee = monthlyFee + (monthlyFee - secondChildDiscount);
      } else if (numChildren >= 3) {
        discountedMonthlyFee = monthlyFee + (monthlyFee - secondChildDiscount) + ((numChildren - 2) * (monthlyFee - thirdPlusDiscount));
      }
    } else {
      discountedMonthlyFee = monthlyFee * numChildren;
    }

    const totalInitial = (registrationFee + entryFee + activityFee) * numChildren;
    const totalMonthly = selectedProgram === 'harian' ? dailyFee * numChildren * 22 : discountedMonthlyFee; // Assume 22 working days for daily
    const totalPeriod = totalInitial + (totalMonthly * period);

    setCalculatedCost({
      registrationFee: registrationFee * numChildren,
      entryFee: entryFee * numChildren,
      activityFee: activityFee * numChildren,
      totalInitial,
      monthlyFee: totalMonthly,
      totalPeriod,
      dailyFee: dailyFee * numChildren,
      numChildren,
      period
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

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
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <ScrollReveal><div className="mx-auto mb-6 h-1 w-16 rounded-full bg-brand-gold" /></ScrollReveal>
            <Badge className="mb-6 bg-white/10 text-white border border-white/30 hover:bg-white/20 px-6 py-2">💰 Investasi Terbaik untuk Masa Depan</Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 leading-tight">
              Investasi Terbaik untuk{' '}
              <span className="text-[#F3D58A]">
                Masa Depan
              </span>{' '}
              Buah Hati dengan Harga Terjangkau
            </h1>
            <p className="text-lg md:text-xl text-[#B2EBF2] leading-relaxed">
              Kami berkomitmen memberikan layanan premium dengan harga yang fair dan transparan.
              Tidak ada biaya tersembunyi - semua sudah termasuk dalam paket yang Anda pilih.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 inset-x-0 text-white" aria-hidden><WaveDivider /></div>
      </section>

      {/* Cost Calculator */}
      <section className="relative overflow-hidden py-20 md:py-24 bg-white">
        <div className="absolute -top-24 -right-24 w-[360px] h-[360px] rounded-full blur-3xl bg-brand/10 pointer-events-none" aria-hidden />
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className={`text-3xl md:text-4xl font-bold pb-1 mb-4 ${GRADIENT_HEADING}`}>
                Kalkulator Biaya untuk Perencanaan yang Tepat
              </h2>
              <p className="text-lg md:text-xl text-gray-600">
                Hitung estimasi investasi untuk program yang sesuai kebutuhan keluarga Anda
              </p>
            </div>
          </ScrollReveal>

          <div className="max-w-4xl mx-auto">
            <Card className="border-0 shadow-2xl overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-brand-deep to-brand-mid text-white">
                <CardTitle className="text-2xl flex items-center space-x-2 text-white">
                  <Calculator className="h-6 w-6" />
                  <span>Simulasi Biaya Daycare Al Muhajirin</span>
                </CardTitle>
                <CardDescription className="text-[#B2EBF2]">
                  Masukkan detail untuk mendapatkan kalkulasi biaya yang akurat
                </CardDescription>
              </CardHeader>
              
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div>
                      <Label htmlFor="age" className="text-base font-semibold text-gray-900">Usia Anak</Label>
                      <Select value={selectedAge} onValueChange={setSelectedAge}>
                        <SelectTrigger className="mt-2">
                          <SelectValue placeholder="Pilih usia anak" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="3-23months">3-23 Bulan</SelectItem>
                          <SelectItem value="2-3years">2-3 Tahun</SelectItem>
                          <SelectItem value="2-6years">2-6 Tahun</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="program" className="text-base font-semibold text-gray-900">Program</Label>
                      <Select value={selectedProgram} onValueChange={setSelectedProgram}>
                        <SelectTrigger className="mt-2">
                          <SelectValue placeholder="Pilih program" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="fullday">Fullday</SelectItem>
                          <SelectItem value="afterschool">After School</SelectItem>
                          <SelectItem value="harian">Harian</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="status" className="text-base font-semibold text-gray-900">Status</Label>
                      <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                        <SelectTrigger className="mt-2">
                          <SelectValue placeholder="Pilih status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="internal">Siswa KB-TK Al Muhajirin</SelectItem>
                          <SelectItem value="external">Non-Siswa</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <Label htmlFor="children" className="text-base font-semibold text-gray-900">Jumlah Anak</Label>
                      <Input 
                        type="number" 
                        min="1" 
                        max="5" 
                        value={numChildren} 
                        onChange={(e) => setNumChildren(parseInt(e.target.value) || 1)}
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label htmlFor="period" className="text-base font-semibold text-gray-900">Periode (bulan)</Label>
                      <Select value={period.toString()} onValueChange={(value) => setPeriod(parseInt(value))}>
                        <SelectTrigger className="mt-2">
                          <SelectValue placeholder="Pilih periode" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1 Bulan</SelectItem>
                          <SelectItem value="6">6 Bulan</SelectItem>
                          <SelectItem value="12">12 Bulan</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Button 
                      onClick={calculateCost}
                      className="w-full bg-gradient-to-r from-brand-deep to-brand-mid hover:from-[#004D52] hover:to-brand-deep text-white py-3 text-lg shadow-md hover:shadow-xl transition-all duration-300"
                    >
                      <Calculator className="mr-2 h-5 w-5" />
                      Hitung Biaya
                    </Button>
                  </div>
                </div>

                {calculatedCost && (
                  <div className="mt-8 p-6 bg-gradient-to-br from-[#E0F7FA] to-[#F3FAFB] rounded-2xl border border-[#B2EBF2]">
                    <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Hasil Kalkulasi Biaya</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                          <span className="font-medium text-gray-700">Biaya Pendaftaran:</span>
                          <span className="font-bold text-brand-mid">{formatCurrency(calculatedCost.registrationFee)}</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                          <span className="font-medium text-gray-700">Uang Pangkal:</span>
                          <span className="font-bold text-brand-mid">{formatCurrency(calculatedCost.entryFee)}</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                          <span className="font-medium text-gray-700">Uang Kegiatan:</span>
                          <span className="font-bold text-brand-mid">{formatCurrency(calculatedCost.activityFee)}</span>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                          <span className="font-medium text-gray-700">Total Biaya Awal:</span>
                          <span className="font-bold text-[#8A6A1F]">{formatCurrency(calculatedCost.totalInitial)}</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-white rounded-lg">
                          <span className="font-medium text-gray-700">Biaya Bulanan:</span>
                          <span className="font-bold text-brand-deep">{formatCurrency(calculatedCost.monthlyFee)}</span>
                        </div>
                        <div className="flex justify-between items-center p-4 bg-gradient-to-r from-brand-deep to-brand-mid text-white rounded-lg">
                          <span className="font-bold text-lg">Total {calculatedCost.period} Bulan:</span>
                          <span className="font-bold text-2xl">{formatCurrency(calculatedCost.totalPeriod)}</span>
                        </div>
                      </div>
                    </div>
                    
                    {calculatedCost.numChildren > 1 && (
                      <div className="mt-4 p-4 bg-[#FFF6DD] border border-brand-gold/40 rounded-lg">
                        <p className="text-[#8A6A1F] font-medium">
                          💡 Family Package: Diskon sudah diterapkan untuk anak ke-2 dan seterusnya!
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Detailed Pricing Tables */}
      <section className="relative overflow-hidden py-20 md:py-24 bg-gradient-to-b from-[#F3FAFB] to-white">
        <div className="absolute top-20 -left-24 w-[340px] h-[340px] rounded-full blur-3xl bg-brand/10 pointer-events-none" aria-hidden />
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className={`text-3xl md:text-4xl font-bold pb-1 mb-4 ${GRADIENT_HEADING}`}>
                Rincian Lengkap Semua Paket Layanan
              </h2>
              <p className="text-lg md:text-xl text-gray-600">
                Transparansi penuh untuk setiap komponen biaya
              </p>
            </div>
          </ScrollReveal>

          <Tabs defaultValue="fullday" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-12 bg-[#E0F7FA] text-brand-deep">
              <TabsTrigger value="fullday" className="data-[state=active]:bg-white data-[state=active]:text-brand-deep data-[state=active]:shadow-md">Fullday Care</TabsTrigger>
              <TabsTrigger value="afterschool" className="data-[state=active]:bg-white data-[state=active]:text-brand-deep data-[state=active]:shadow-md">After School</TabsTrigger>
              <TabsTrigger value="harian" className="data-[state=active]:bg-white data-[state=active]:text-brand-deep data-[state=active]:shadow-md">Harian</TabsTrigger>
            </TabsList>

            <TabsContent value="fullday">
              <div className="grid md:grid-cols-2 gap-8">
                {pricingFullday.map((pkg, index) => (
                  <Card key={index} className="bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-0 shadow-lg">
                    <CardHeader className="text-center">
                      <div className="text-5xl mb-4">{pkg.icon}</div>
                      <CardTitle className="text-2xl text-gray-900">{pkg.ageGroup}</CardTitle>
                      <CardDescription className="text-lg font-semibold text-brand-mid">
                        Fullday Care Program
                      </CardDescription>
                    </CardHeader>
                    
                    <CardContent className="space-y-6">
                      <div className="bg-gray-50 rounded-lg p-4">
                        <h4 className="font-bold text-gray-900 mb-3">Biaya Sekali Bayar:</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span>Formulir Pendaftaran</span>
                            <span className="font-medium">{formatCurrency(pkg.registrationFee)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Uang Pangkal</span>
                            <span className="font-medium">{formatCurrency(pkg.entryFee)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Uang Kegiatan 1 Tahun</span>
                            <span className="font-medium">{formatCurrency(pkg.activityFee)}</span>
                          </div>
                          <div className="flex justify-between border-t pt-2">
                            <span className="font-bold">Total Biaya Awal</span>
                            <span className="font-bold text-brand-deep">{formatCurrency(pkg.totalInitial)}</span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-[#E0F7FA] rounded-lg p-4">
                        <h4 className="font-bold text-gray-900 mb-2">Biaya Bulanan:</h4>
                        <div className="text-3xl font-bold text-brand-deep text-center">
                          {formatCurrency(pkg.monthlyFee)}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-bold text-gray-900 mb-3">Yang Sudah Termasuk:</h4>
                        <div className="space-y-2">
                          {pkg.features.map((feature, idx) => (
                            <div key={idx} className="flex items-start space-x-2">
                              <CheckCircle className="h-4 w-4 text-brand-mid flex-shrink-0 mt-1" />
                              <span className="text-gray-700 text-sm">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <Button 
                        onClick={handleWhatsAppClick}
                        className="w-full bg-gradient-to-r from-brand-deep to-brand-mid hover:from-[#004D52] hover:to-brand-deep text-white"
                      >
                        Daftar Program Fullday
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="afterschool">
              <div className="max-w-4xl mx-auto">
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <Card className="bg-white border-0 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <CardHeader className="text-center">
                      <div className="text-5xl mb-4">🎒</div>
                      <CardTitle className="text-2xl text-gray-900">Siswa KB-TK Al Muhajirin</CardTitle>
                      <Badge className="bg-[#E0F7FA] text-brand-deep">PAKET HEMAT</Badge>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="bg-[#E0F7FA] rounded-lg p-4">
                        <div className="text-center">
                          <p className="text-brand-deep font-bold text-lg mb-2">GRATIS Biaya Pendaftaran!</p>
                          <div className="text-3xl font-bold text-brand-deep">
                            {formatCurrency(pricingAfterSchool.internal.monthlyFee)}/bulan
                          </div>
                        </div>
                      </div>
                      <Button 
                        onClick={handleWhatsAppClick}
                        className="w-full bg-brand-deep hover:bg-[#004D52] text-white"
                      >
                        Daftar Program Internal
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-0 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <CardHeader className="text-center">
                      <div className="text-5xl mb-4">🎒</div>
                      <CardTitle className="text-2xl text-gray-900">Non-Siswa KB-TK</CardTitle>
                      <CardDescription>Program After School Regular</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Total Biaya Awal</span>
                            <span className="font-medium">{formatCurrency(pricingAfterSchool.external.totalInitial)}</span>
                          </div>
                        </div>
                        <div className="text-center mt-3">
                          <div className="text-3xl font-bold text-brand-deep">
                            {formatCurrency(pricingAfterSchool.external.monthlyFee)}/bulan
                          </div>
                        </div>
                      </div>
                      <Button 
                        onClick={handleWhatsAppClick}
                        className="w-full bg-brand-mid hover:bg-brand-deep text-white"
                      >
                        Daftar Program External
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                <Card className="bg-white border-0 shadow-lg">
                  <CardContent className="p-6">
                    <h4 className="font-bold text-gray-900 mb-4 text-center">Fasilitas After School Program:</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      {pricingAfterSchool.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start space-x-2">
                          <CheckCircle className="h-4 w-4 text-brand-mid flex-shrink-0 mt-1" />
                          <span className="text-gray-700 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="harian">
              <div className="grid md:grid-cols-3 gap-8">
                {pricingHarian.map((pkg, index) => (
                  <Card key={index} className="bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-0 shadow-lg">
                    <CardHeader className="text-center">
                      <div className="text-4xl mb-2">☀️</div>
                      <CardTitle className="text-lg text-gray-900">{pkg.ageGroup}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {pkg.registrationFee > 0 && (
                        <div className="text-center text-sm text-gray-600">
                          Biaya Pendaftaran: {formatCurrency(pkg.registrationFee)}
                        </div>
                      )}
                      <div className="text-center">
                        <div className="text-3xl font-bold text-[#8A6A1F]">
                          {formatCurrency(pkg.dailyFee)}/hari
                        </div>
                      </div>
                      <Button 
                        onClick={handleWhatsAppClick}
                        className="w-full bg-[#8A6A1F] hover:bg-[#6F5518] text-white"
                      >
                        Daftar Program Harian
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              <div className="mt-12 max-w-2xl mx-auto">
                <Card className="bg-white border-0 shadow-lg">
                  <CardContent className="p-6">
                    <h4 className="font-bold text-gray-900 mb-4 text-center">Yang Termasuk dalam Paket Harian:</h4>
                    <div className="space-y-2">
                      {[
                        "Fasilitas sama dengan paket fullday",
                        "Makan dan snack sesuai durasi", 
                        "Semua program pembelajaran",
                        "Pengawasan dan keamanan penuh",
                        "Laporan aktivitas harian"
                      ].map((feature, idx) => (
                        <div key={idx} className="flex items-start space-x-2">
                          <CheckCircle className="h-4 w-4 text-brand-mid flex-shrink-0 mt-1" />
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Promo & Diskon */}
      <section className="py-20 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className={`text-3xl md:text-4xl font-bold pb-1 mb-4 ${GRADIENT_HEADING}`}>
              Promo Menarik untuk Keluarga Baru
              </h2>
              <p className="text-lg md:text-xl text-gray-600">
              Berbagai program diskon dan bonus untuk menghemat biaya pendaftaran
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {promoPrograms.map((promo, index) => (
              <Card key={index} className="bg-gradient-to-br from-[#FFF6DD] to-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-0 shadow-lg">
                <CardHeader className="text-center">
                  <div className="text-4xl mb-2">{promo.icon}</div>
                  <CardTitle className="text-xl text-gray-900">{promo.title}</CardTitle>
                  <Badge className="bg-[#FFF6DD] text-[#8A6A1F] border border-brand-gold/40 text-lg px-4 py-1">
                    {promo.discount}
                  </Badge>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <p className="text-gray-700">{promo.description}</p>
                  <div className="bg-white rounded-lg p-3">
                    <p className="text-sm text-gray-600">
                      <strong>Syarat:</strong> {promo.requirement}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="bg-gradient-to-r from-[#E0F7FA] to-[#FFF6DD] rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Program Loyalty</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg p-6">
                <h4 className="font-bold text-brand-deep mb-2">Long Term Commitment</h4>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Diskon 5% untuk pembayaran 6 bulan di muka</li>
                  <li>• Diskon 10% untuk pembayaran 12 bulan di muka</li>
                  <li>• Free 1 month untuk pembayaran 2 tahun di muka</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-6">
                <h4 className="font-bold text-[#8A6A1F] mb-2">Perfect Attendance</h4>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Bonus 1 hari gratis untuk kehadiran 100%</li>
                  <li>• Special gift untuk 3 bulan perfect attendance</li>
                  <li>• Certificate of appreciation</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Payment Methods */}
      <section className="py-20 md:py-24 bg-gradient-to-b from-[#F3FAFB] to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className={`text-3xl md:text-4xl font-bold pb-1 mb-4 ${GRADIENT_HEADING}`}>
              Kemudahan Pembayaran untuk Kenyamanan Anda
              </h2>
              <p className="text-lg md:text-xl text-gray-600">
              Berbagai pilihan metode pembayaran yang aman dan mudah
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {paymentMethods.map((method, index) => (
              <Card key={index} className="bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-0 shadow-lg">
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 w-16 h-16 bg-[#E0F7FA] rounded-full flex items-center justify-center">
                    {method.icon}
                  </div>
                  <CardTitle className="text-xl text-gray-900">{method.category}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {method.methods.map((item, idx) => (
                    <div key={idx} className="bg-gray-50 rounded-lg p-3">
                      <div className="font-medium text-gray-900">{item.name}</div>
                      <div className="text-sm text-gray-600">
                        {'account' in item ? `${item.account} a.n. ${item.holder}` : item.info}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="max-w-2xl mx-auto">
            <Card className="bg-white border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-center text-2xl text-gray-900">Jadwal Pembayaran</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start space-x-3 p-4 bg-[#E0F7FA] rounded-lg">
                  <Calendar className="h-5 w-5 text-brand-mid mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">SPP Bulanan</p>
                    <p className="text-sm text-gray-700">Jatuh tempo tanggal 1-10 setiap bulan</p>
                    <p className="text-sm text-red-700">Denda Rp 50.000 jika terlambat lebih dari 10 hari</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 p-4 bg-[#F3FAFB] rounded-lg">
                  <Clock className="h-5 w-5 text-brand-mid mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">Biaya Harian</p>
                    <p className="text-sm text-gray-700">Pembayaran di muka atau maksimal H+1</p>
                    <p className="text-sm text-gray-700">Booking minimal H-1 untuk kepastian slot</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Registration Process */}
      <section className="py-20 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className={`text-3xl md:text-4xl font-bold pb-1 mb-4 ${GRADIENT_HEADING}`}>
              Langkah Mudah Bergabung dengan Keluarga Al Muhajirin
              </h2>
              <p className="text-lg md:text-xl text-gray-600">
              Proses pendaftaran yang simple dan transparan
              </p>
            </div>
          </ScrollReveal>

          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-5 gap-8">
              {registrationSteps.map((step, index) => (
                <div key={index} className="text-center">
                  <div className="relative mb-6">
                    <div className="w-20 h-20 mx-auto bg-gradient-to-br from-brand to-brand-deep rounded-full flex items-center justify-center text-white shadow-lg">
                      {step.icon}
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-brand-gold rounded-full flex items-center justify-center text-sm font-bold text-gray-900">
                      {step.step}
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 mb-4">{step.description}</p>
                  <Card className="bg-[#F3FAFB] border-0">
                    <CardContent className="p-4">
                      <ul className="text-xs text-gray-600 space-y-1">
                        {step.details.map((detail, idx) => (
                          <li key={idx}>• {detail}</li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Required Documents */}
      <section className="py-20 md:py-24 bg-gradient-to-b from-[#F3FAFB] to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className={`text-3xl md:text-4xl font-bold pb-1 mb-4 ${GRADIENT_HEADING}`}>
              Persiapan Dokumen untuk Proses yang Lancar
              </h2>
              <p className="text-lg md:text-xl text-gray-600">
              Checklist lengkap dokumen yang perlu disiapkan
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {requiredDocuments.map((category, index) => (
              <Card key={index} className="bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-0 shadow-lg">
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 w-16 h-16 bg-[#E0F7FA] rounded-full flex items-center justify-center">
                    {category.icon}
                  </div>
                  <CardTitle className="text-xl text-gray-900">{category.category}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {category.documents.map((doc, idx) => (
                      <div key={idx} className="flex items-start space-x-2">
                        <CheckCircle className="h-4 w-4 text-brand-mid flex-shrink-0 mt-1" />
                        <span className="text-gray-700 text-sm">{doc}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className={`text-3xl md:text-4xl font-bold pb-1 mb-4 ${GRADIENT_HEADING}`}>
              Pertanyaan yang Sering Diajukan Tentang Biaya
              </h2>
              <p className="text-lg md:text-xl text-gray-600">
              Jawaban untuk pertanyaan umum seputar biaya dan pembayaran
              </p>
            </div>
          </ScrollReveal>

          <div className="max-w-4xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index} className="bg-white hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 border border-[#B2EBF2]">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-3">
                    <AlertCircle className="h-5 w-5 text-brand-mid mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">{faq.question}</h3>
                      <p className="text-gray-700">{faq.answer}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <div className="bg-white text-brand-deep" aria-hidden><WaveDivider /></div>
      <section className="relative overflow-hidden -mt-px py-20 md:py-24 bg-gradient-to-b from-brand-deep to-[#004D52]">
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '28px 28px' }} />
          <div className="absolute -top-20 -left-16 w-[320px] h-[320px] rounded-full blur-3xl bg-brand/25 animate-mk-drift" />
          <div className="absolute -bottom-24 -right-16 w-[320px] h-[320px] rounded-full blur-3xl bg-brand-gold/25 animate-mk-drift" style={{ animationDelay: '-8s' }} />
        </div>
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Investasi Terbaik Dimulai Hari Ini!
          </h2>
          <p className="text-lg md:text-xl text-[#B2EBF2] mb-8 max-w-3xl mx-auto">
            Jangan sia-siakan golden age anak Anda. Bergabunglah dengan keluarga Al Muhajirin 
            dan berikan yang terbaik untuk masa depan buah hati.
          </p>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">Limited Offer untuk 20 Pendaftar Pertama Bulan Ini:</h3>
            <div className="grid md:grid-cols-4 gap-4">
              {[
                { icon: "🎁", text: "Gratis biaya formulir pendaftaran (hemat Rp 150.000)" },
                { icon: "🎈", text: "Welcome package untuk anak baru" },
                { icon: "👥", text: "Priority scheduling untuk konsultasi" },
                { icon: "📚", text: "Free parenting workshop sesi pertama" }
              ].map((offer, index) => (
                <div key={index} className="bg-white/20 rounded-lg p-4">
                  <div className="text-2xl mb-2">{offer.icon}</div>
                  <p className="text-white text-sm">{offer.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button 
              onClick={handleWhatsAppClick}
              size="lg" 
              className="w-full sm:w-auto bg-white text-brand-deep hover:bg-[#E0F7FA] px-8 py-4 text-lg font-semibold"
            >
              DAFTAR KONSULTASI GRATIS
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              asChild
              variant="outline" 
              size="lg" 
              className="w-full sm:w-auto border-2 border-white text-white bg-transparent hover:bg-white hover:text-brand-deep px-8 py-4 text-lg font-semibold"
            >
              <Link href="/program-layanan">LIHAT SEMUA PROGRAM</Link>
            </Button>
          </div>

          <div className="p-6 bg-white/10 backdrop-blur-sm rounded-2xl max-w-2xl mx-auto">
            <p className="text-white font-medium mb-2">📱 Konsultasi & Informasi</p>
            <p className="text-[#B2EBF2]">WhatsApp: 0813-1466-191 (Ustadzah Iin)</p>
            <p className="text-[#B2EBF2]">Fast Response - Biasanya reply dalam 15 menit</p>
            <p className="text-[#B2EBF2]">Available: 08.00-20.00 WIB setiap hari</p>
          </div>
        </div>
      </section>
    </div>
  );
}