// Gökhun Swimming — Next.js (sunucuda üretilen sayfalar, içerik /data'dan okunur)
import { fileURLToPath } from 'node:url';

const SURUM = Date.now().toString(36); // site.js / whatsapp.js önbellek kırıcı

const GUVENLIK = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

export default {
  turbopack: { root: fileURLToPath(new URL('.', import.meta.url)) },
  trailingSlash: true,
  output: 'standalone',
  poweredByHeader: false,
  compress: false, // sıkıştırmayı Caddy yapar; Node'un işlemcisi sayfaya kalsın
  reactStrictMode: true,
  env: { SURUM },
  serverExternalPackages: ['sharp'],
  images: { unoptimized: true }, // kullanılmayan /_next/image ucu kapalı (sunucuyu yorabiliyordu)
  async headers() {
    return [
      { source: '/:yol*', headers: GUVENLIK },
      { source: '/panel/:yol*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }, { key: 'Cache-Control', value: 'no-store' }] },
      { source: '/api/panel/:yol*', headers: [{ key: 'Cache-Control', value: 'no-store' }] },
      { source: '/(img|video|fonts)/:yol*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }] },
    ];
  },
};
