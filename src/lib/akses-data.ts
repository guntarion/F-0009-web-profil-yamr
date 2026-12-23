// src/lib/akses-data.ts
// Aturan akses halaman dan API yang memuat data pribadi atau keuangan.
// Dipakai oleh src/middleware.ts, sehingga berkas ini harus bebas dari Prisma dan modul Node.

const PENGELOLA_UNIT = [
  'admin',
  'sekretariat',
  'pengurus',
  'kepalabidang',
  'kepalaunit',
  'operatorunit',
];

// Rekam medis: tanpa pengurus dan kepala bidang.
const PENGELOLA_KLINIK = ['admin', 'sekretariat', 'kepalaunit', 'operatorunit'];

// Sama dengan src/app/keuangan/layout.tsx dan src/hooks/useKeuanganPermissions.ts.
const PEMBACA_KEUANGAN = [
  'admin',
  'sekretariat',
  'pembina',
  'pengawas',
  'pengurus',
  'kepalabidang',
  'kepalaunit',
];
const PENULIS_KEUANGAN = ['admin', 'sekretariat'];

interface AturanAkses {
  awalan: string;
  baca: string[];
  tulis: string[];
}

const satuPeran = (awalan: string, peran: string[]): AturanAkses => ({
  awalan,
  baca: peran,
  tulis: peran,
});

const ATURAN: AturanAkses[] = [
  satuPeran('/api/kbtk', PENGELOLA_UNIT),
  satuPeran('/units/kbtk/kelola', PENGELOLA_UNIT),
  satuPeran('/api/daycare', PENGELOLA_UNIT),
  satuPeran('/units/daycare/kelola', PENGELOLA_UNIT),
  satuPeran('/api/jamaah', PENGELOLA_UNIT),
  satuPeran('/units/masjid/jamaah', PENGELOLA_UNIT),
  satuPeran('/units/lazmu/donatur', PENGELOLA_UNIT),
  satuPeran('/api/poliklinik', PENGELOLA_KLINIK),
  satuPeran('/units/poliklinik/kunjungan', PENGELOLA_KLINIK),
  satuPeran('/units/poliklinik/obat', PENGELOLA_KLINIK),
  satuPeran('/units/poliklinik/pasien', PENGELOLA_KLINIK),
  satuPeran('/units/poliklinik/pasien-klinik', PENGELOLA_KLINIK),
  { awalan: '/api/keuangan', baca: PEMBACA_KEUANGAN, tulis: PENULIS_KEUANGAN },
];

/** Daftar peran yang boleh membuka path ini, atau null bila path terbuka untuk umum. */
export function peranYangBoleh(path: string, method: string): string[] | null {
  const aturan = ATURAN.find((a) => path === a.awalan || path.startsWith(`${a.awalan}/`));
  if (!aturan) return null;
  return method === 'GET' || method === 'HEAD' ? aturan.baca : aturan.tulis;
}
