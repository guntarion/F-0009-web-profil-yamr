// src/lib/rate-limit.ts
// Pembatas jumlah permintaan per jendela waktu. Hitungan disimpan di tabel rate_limits supaya berlaku
// lintas instance serverless. Bila database gagal, hitungan jatuh ke memori instance ini saja.
import { createHash } from 'crypto';
import { NextResponse } from 'next/server';
import { prisma } from '@/utils/prisma';

const BATAS = {
  // [jumlah maksimal, lama jendela dalam detik]
  loginAkun: [10, 900], // per email + IP
  loginIp: [30, 900],
  loginEmail: [50, 3600], // tebakan dari banyak IP ke satu email
  daftarAkun: [5, 3600],
  lupaPasswordIp: [5, 3600],
  lupaPasswordEmail: [3, 3600],
  resetPassword: [10, 900],
  daftarEvent: [60, 600], // longgar: banyak warga berbagi IP (operator seluler, WiFi masjid)
  sertifikat: [30, 600],
  ai: [30, 60],
  email: [20, 600],
} as const;

export type NamaBatas = keyof typeof BATAS;

const memori = new Map<string, { count: number; resetAt: number }>();

function hitungDiMemori(kunci: string, detik: number) {
  const kini = Date.now();
  if (memori.size > 10_000) {
    memori.forEach((v, k) => v.resetAt <= kini && memori.delete(k));
  }
  let data = memori.get(kunci);
  if (!data || data.resetAt <= kini) {
    data = { count: 0, resetAt: kini + detik * 1000 };
    memori.set(kunci, data);
  }
  data.count += 1;
  return { count: data.count, sisa: Math.ceil((data.resetAt - kini) / 1000) };
}

async function hitung(kunci: string, detik: number) {
  try {
    // Satu pernyataan agar aman dari permintaan yang datang bersamaan.
    const [baris] = await prisma.$queryRaw<{ count: number; sisa: number }[]>`
      INSERT INTO rate_limits AS r (key, count, reset_at)
      VALUES (${kunci}, 1, now() + make_interval(secs => ${detik}))
      ON CONFLICT (key) DO UPDATE SET
        count = CASE WHEN r.reset_at <= now() THEN 1 ELSE r.count + 1 END,
        reset_at = CASE WHEN r.reset_at <= now() THEN excluded.reset_at ELSE r.reset_at END
      RETURNING count, CEIL(EXTRACT(EPOCH FROM (reset_at - now())))::int AS sisa`;
    if (Math.random() < 0.01) {
      await prisma.rateLimit.deleteMany({ where: { resetAt: { lt: new Date() } } });
    }
    return baris;
  } catch (error) {
    console.error('Rate limit memakai memori karena database gagal:', error);
    return hitungDiMemori(kunci, detik);
  }
}

/** IP pengirim. Di Vercel kedua header ini diisi platform, bukan oleh pengirim. */
export function ipPengirim(headers: Headers | Record<string, unknown> | undefined): string {
  const ambil = (nama: string) =>
    headers instanceof Headers ? headers.get(nama) : (headers?.[nama] as string | undefined);
  return ambil('x-real-ip') || ambil('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
}

/** Mencatat satu percobaan. Mengembalikan detik tunggu bila batas terlewati, null bila masih boleh. */
export async function lewatBatas(nama: NamaBatas, pengenal: string): Promise<number | null> {
  const [maks, detik] = BATAS[nama];
  // Di-hash supaya email dan IP tidak tersimpan apa adanya.
  const kunci = createHash('sha256').update(`${nama}:${pengenal.toLowerCase()}`).digest('hex');
  const { count, sisa } = await hitung(kunci, detik);
  return count > maks ? Math.max(sisa, 1) : null;
}

export const PESAN_TERLALU_SERING = 'Terlalu banyak percobaan. Silakan coba lagi beberapa saat.';

/** Untuk route handler: balasan 429 bila terlalu sering, null bila boleh lanjut. */
export async function batasiPermintaan(
  request: Request,
  nama: NamaBatas,
  pengenal: string = ipPengirim(request.headers)
): Promise<NextResponse | null> {
  const tunggu = await lewatBatas(nama, pengenal);
  if (tunggu === null) return null;
  return NextResponse.json(
    { success: false, error: PESAN_TERLALU_SERING, message: PESAN_TERLALU_SERING },
    { status: 429, headers: { 'Retry-After': String(tunggu) } }
  );
}
