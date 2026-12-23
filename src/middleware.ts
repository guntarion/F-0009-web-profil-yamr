import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';
import { peranYangBoleh } from '@/lib/akses-data';

// Daftar subdomain yang valid dan path tujuannya
const SUBDOMAIN_ROUTES: Record<string, string> = {
  'usaha': '/units/usaha',
  'pool': '/units/pool',
  'masjid': '/units/masjid',
  'remas': '/units/remas',
  'kemuslimatan': '/units/kemuslimatan',
  'daycare': '/units/daycare',
  'kbtk': '/units/kbtk',
  'tpq': '/units/tpq',
  'lazmu': '/units/lazmu',
  'wafmu': '/units/wafmu',
  'ambulans': '/units/ambulans',
  'poliklinik': '/units/poliklinik',
  'keuangan': '/keuangan',
};

// Harus sama dengan cookies.sessionToken.name di api/auth/[...nextauth]/options.ts
const COOKIE_SESI =
  process.env.NODE_ENV === 'production'
    ? '__Secure-next-auth.session-token'
    : 'next-auth.session-token';

/**
 * Menolak permintaan ke data yang dilindungi bila belum login atau perannya tidak sesuai.
 * Mengembalikan null bila permintaan boleh dilanjutkan.
 */
async function tolakBilaTakBerhak(
  request: NextRequest,
  targetPath: string
): Promise<NextResponse | null> {
  const peran = peranYangBoleh(targetPath, request.method);
  if (!peran) return null;

  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
    cookieName: COOKIE_SESI,
  });
  if (token && peran.includes(String(token.role))) return null;

  if (targetPath.startsWith('/api/')) {
    return token
      ? NextResponse.json({ success: false, error: 'Tidak berhak' }, { status: 403 })
      : NextResponse.json({ success: false, error: 'Harus login' }, { status: 401 });
  }

  const tujuan = new URL(token ? '/auth/unauthorized' : '/auth/login', request.url);
  if (!token) tujuan.searchParams.set('callbackUrl', request.nextUrl.pathname);
  return NextResponse.redirect(tujuan);
}

export async function middleware(request: NextRequest) {
  const url = request.nextUrl;
  const hostname = request.headers.get('host') || '';
  const pathname = url.pathname;

  // Skip middleware for auth routes - these should work on any subdomain
  if (pathname.startsWith('/auth')) {
    return NextResponse.next();
  }

  // API: hanya periksa hak akses, jangan pernah di-rewrite ke path unit
  if (pathname.startsWith('/api/')) {
    return (await tolakBilaTakBerhak(request, pathname)) ?? NextResponse.next();
  }

  // Ekstrak subdomain dari hostname
  // Format: subdomain.muhajirinrewwin.or.id, subdomain.localhost:3000, atau subdomain.almuhajirin.local:3000
  const hostParts = hostname.split('.');

  // Jika di localhost atau almuhajirin.local, ambil bagian pertama sebelum domain
  // Jika di production, ambil bagian pertama sebelum .muhajirinrewwin
  let subdomain = '';

  if (hostname.includes('localhost') || hostname.includes('almuhajirin.local')) {
    // localhost:3000, subdomain.localhost:3000, almuhajirin.local:3000, atau subdomain.almuhajirin.local:3000
    if (hostParts.length >= 2 && hostParts[0] !== 'localhost' && hostParts[0] !== 'almuhajirin') {
      subdomain = hostParts[0];
    }
  } else {
    // muhajirinrewwin.or.id atau subdomain.muhajirinrewwin.or.id
    if (hostParts.length >= 4) {
      subdomain = hostParts[0];
    }
  }

  // Jika ada subdomain yang valid, rewrite ke path unit
  if (subdomain && SUBDOMAIN_ROUTES[subdomain]) {
    const targetPath = SUBDOMAIN_ROUTES[subdomain];

    const ditolak = await tolakBilaTakBerhak(request, `${targetPath}${pathname}`);
    if (ditolak) return ditolak;

    // Rewrite URL ke path unit sambil mempertahankan pathname dan query
    const newUrl = new URL(`${targetPath}${pathname}`, request.url);
    newUrl.search = url.search;

    return NextResponse.rewrite(newUrl);
  }

  // Jika bukan subdomain unit, lanjutkan normal (domain utama atau dashboard)
  return (await tolakBilaTakBerhak(request, pathname)) ?? NextResponse.next();
}

// Konfigurasi matcher - jalankan middleware untuk semua route kecuali static files
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * API dicocokkan terpisah di bawah, hanya untuk yang memuat data terlindungi.
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (images, etc)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\..*|public).*)',
    '/api/kbtk/:path*',
    '/api/daycare/:path*',
    '/api/jamaah/:path*',
    '/api/poliklinik/:path*',
    '/api/keuangan/:path*',
    '/api/email/:path*',
    '/api/spaces-digital-ocean/:path*',
    '/api/facebook/:path*',
    '/api/aiApi/:path*',
    '/api/run-madan/:path*',
    '/api/event-tenant/:path*',
  ],
};
