import { icerik } from '@/lib/depo';
import { tamUrl } from '@/lib/seo';
import { yayindakiYazilar } from '@/components/bolumler';

export const dynamic = 'force-dynamic';

export function GET() {
  const { site, havuzlar, hizmetler, sss } = icerik();
  const metin = `# ${site.ad}

> Ankara’da (Eryaman ve Batıkent) birebir ve grup yüzme dersi veren yüzme eğitmeni Gökhun Baylık ve kadın öğrenciler için kadın eğitmen Nefise Hoca. Yetişkinler sıfırdan, kadınlar kadın eğitmenle, çocuklar oyunla; su korkusu olanlara adım adım program.

- Telefon / WhatsApp: ${site.telefonYazi}
- Instagram: ${site.instagram}
- Havuzlar: ${havuzlar.map((h) => `${h.ad} (${h.adres})`).join('; ')}
- Hizmet bölgesi: ${site.bolgeler.join(', ')}

## Dersler
${hizmetler.map((h) => `- [${h.baslik}](${tamUrl(`/${h.slug}/`)}): ${h.aciklama}`).join('\n')}

## Sayfalar
- [Öğrenci gelişimleri](${tamUrl('/ogrenci-gelisimleri/')}): öğrencilerin izniyle ilk dersten bugüne fotoğraf ve videolar.
- [Fotoğraf galerisi](${tamUrl('/galeri/')}): derslerden fotoğraflar.
- [Yüzme videoları](${tamUrl('/yuzme-videolari/')}): derslerden kısa videolar ve fotoğraflar.

## Sık sorulan sorular
${sss.map((s) => `- **${s.soru}** ${s.cevap}`).join('\n')}

## Yüzme rehberi
${yayindakiYazilar().map((y) => `- [${y.baslik}](${tamUrl(`/blog/${y.slug}/`)}): ${y.cevap || y.ozet}`).join('\n')}
`;
  return new Response(metin, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
