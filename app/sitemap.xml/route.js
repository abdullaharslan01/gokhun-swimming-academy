import { icerik } from '@/lib/depo';
import { tamUrl } from '@/lib/seo';
import { yayindakiYazilar } from '@/components/bolumler';
import { gercekGelisim } from '@/lib/yardimci';

export const dynamic = 'force-dynamic';

export function GET() {
  const v = icerik();
  // Yalnız örnek kartlar varken gelişimler sayfası arama motorlarına verilmez (Pages demosu sayfaları buradan gezdiği için orada kalır)
  const gelisim = gercekGelisim(v.gelisimler) || process.env.TEK_SAYFA === '1';
  const yollar = [
    ['/'], ...v.hizmetler.map((h) => [`/${h.slug}/`]), ['/eryaman-yuzme-kursu/'],
    ...(gelisim ? [['/ogrenci-gelisimleri/']] : []), ['/galeri/'], ['/yuzme-videolari/'], ['/blog/'], ['/gizlilik/'],
    ...yayindakiYazilar().map((y) => [`/blog/${y.slug}/`, y.guncelleme?.slice(0, 10) || y.tarih]),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${yollar.map(([p, t]) => `  <url><loc>${tamUrl(p)}</loc>${t ? `<lastmod>${t}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
