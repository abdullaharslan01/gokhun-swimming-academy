import { icerik } from '@/lib/depo';
import { tamUrl } from '@/lib/seo';
import { yayindakiYazilar } from '@/components/bolumler';

export const dynamic = 'force-dynamic';

export function GET() {
  const v = icerik();
  const bugun = (v.guncelleme || new Date().toISOString()).slice(0, 10);
  const yollar = [
    ['/', bugun], ...v.hizmetler.map((h) => [`/${h.slug}/`, bugun]),
    ['/ogrenci-gelisimleri/', bugun], ['/galeri/', bugun], ['/yuzme-videolari/', bugun], ['/blog/', bugun],
    ...yayindakiYazilar().map((y) => [`/blog/${y.slug}/`, y.guncelleme?.slice(0, 10) || y.tarih]),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${yollar.map(([p, t]) => `  <url><loc>${tamUrl(p)}</loc><lastmod>${t}</lastmod></url>`).join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
