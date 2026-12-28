import { NextResponse } from 'next/server';

const categories = new Set([
  'gundem',
  'siyaset',
  'iqtisadiyyat',
  'dunya',
  'idman',
  'medeniyyet',
  'texnologiya',
  'cemiyyet',
  'yap',
]);

const staticPaths = new Set([
  '/',
  '/admin',
  '/admin/dashboard',
  '/admin/reset-password',
  '/elaqe',
  '/haqqimizda',
  '/xeberler',
  '/axtar',
  '/robots.txt',
  '/sitemap.xml',
  '/favicon.ico',
  '/icon.png',
  '/og-image.jpg',
  '/panorama-logo.png',
  '/panorama-mark.png',
]);

function notFoundResponse() {
  return new NextResponse(
    '<!doctype html><html lang="az"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>404 | PANORAMA</title></head><body style="margin:0;font-family:Arial,sans-serif;display:grid;place-items:center;min-height:100vh;background:#fafaf7;color:#10151c"><main style="text-align:center;padding:24px"><h1 style="font-size:48px;margin:0">404</h1><p>Səhifə tapılmadı.</p><a href="/" style="display:inline-block;margin-top:16px;padding:10px 18px;background:#172b4d;color:#fff;text-decoration:none">Əsas səhifə</a></main></body></html>',
    {
      status: 404,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
      },
    },
  );
}

export default async function proxy(request) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/api/') ||
    pathname.startsWith('/_not-found') ||
    pathname.startsWith('/.well-known/')
  ) {
    return NextResponse.next();
  }

  if (staticPaths.has(pathname) || categories.has(pathname.slice(1))) {
    return NextResponse.next();
  }

  if (pathname.startsWith('/article/')) {
    return NextResponse.next();
  }

  return notFoundResponse();
}

export const config = {
  matcher: ['/((?!.*\\.[^/]+$).*)'],
};
