// src/data/kenali-kami.ts
// Single source of truth for the "Kenali Kami" (Muha & Irin) branding channel:
// magazine editions, and the fixed metric keys tracked without login.
//
// To publish a new edition, add an entry here — the archive list, download
// route allowlist, and stats page all read from this file.

export interface MajalahEdisi {
  slug: string;
  nomorEdisi: string;
  judul: string;
  subjudul: string;
  periode: string;
  unitTerkait: { nama: string; href: string };
  file: string;
  cover: string;
  metricKey: string;
}

export const MAJALAH_EDISI: MajalahEdisi[] = [
  {
    slug: 'edisi-01',
    nomorEdisi: '01',
    judul: 'Meliput Keceriaan Qurban',
    subjudul: 'di Masjid Al Muhajirin Rewwin',
    periode: 'Edisi Idul Adha 1447 H — Juni 2026',
    unitTerkait: { nama: 'Ketakmiran Masjid', href: '/units/masjid' },
    file: '/majalah/edisi-01-qurban-masjid.pdf',
    cover: '/images/kenali-kami/cover-edisi-01.jpg',
    metricKey: 'download:edisi-01',
  },
  {
    slug: 'edisi-02',
    nomorEdisi: '02',
    judul: 'Anak-anak Al Muhajirin Hebat dan Pemberani',
    subjudul: 'Keseruan berkemah bersama PAUD - KB - TK Al Muhajirin',
    periode: 'Edisi Anak Pemberani — Juni 2026',
    unitTerkait: { nama: 'PAUD, KB & TK Al Muhajirin', href: '/units/kbtk' },
    file: '/majalah/edisi-02-anak-pemberani-kbtk.pdf',
    cover: '/images/kenali-kami/cover-edisi-02.jpg',
    metricKey: 'download:edisi-02',
  },
];

export function findEdisiBySlug(slug: string): MajalahEdisi | undefined {
  return MAJALAH_EDISI.find((edisi) => edisi.slug === slug);
}

export const PAGE_VIEW_METRIC_KEY = 'pageview:kenali-kami';
