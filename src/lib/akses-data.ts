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

// Sama dengan allowedRoles di route ubah/hapus/ekspor pendaftar event.
const PANITIA_EVENT = ['admin', 'sekretariat', 'moderator'];
const ADMIN = ['admin'];

interface AturanAkses {
  awalan: string;
  /** null berarti terbuka untuk umum. */
  baca: string[] | null;
  tulis: string[] | null;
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

  // Layanan berbiaya atau berisiko disalahgunakan.
  satuPeran('/api/email', ADMIN),
  satuPeran('/api/spaces-digital-ocean', ADMIN),
  satuPeran('/api/facebook', ADMIN),
  satuPeran('/api/aiApi', PENGELOLA_UNIT),

  // Data pendaftar event. Aturan pertama yang cocok menang, jadi yang lebih khusus di atas.
  satuPeran('/units/masjid/event/registrasi-run-madan', PANITIA_EVENT),
  satuPeran('/api/run-madan/registrants', PANITIA_EVENT),
  satuPeran('/api/run-madan/senam/registrants', PANITIA_EVENT),
  satuPeran('/api/event-tenant/tenants', PANITIA_EVENT),
  // Formulir daftar (POST) untuk umum, tetapi membaca data pendaftaran hanya panitia.
  { awalan: '/api/run-madan/register', baca: PANITIA_EVENT, tulis: null },
  { awalan: '/api/run-madan/senam', baca: PANITIA_EVENT, tulis: null },
  { awalan: '/api/event-tenant/register', baca: PANITIA_EVENT, tulis: null },
];

/** Daftar peran yang boleh membuka path ini, atau null bila path terbuka untuk umum. */
export function peranYangBoleh(path: string, method: string): string[] | null {
  const aturan = ATURAN.find((a) => path === a.awalan || path.startsWith(`${a.awalan}/`));
  if (!aturan) return null;
  return method === 'GET' || method === 'HEAD' ? aturan.baca : aturan.tulis;
}
