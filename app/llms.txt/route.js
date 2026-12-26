import { icerik } from '@/lib/depo';
import { tamUrl } from '@/lib/seo';
import { yayindakiYazilar } from '@/components/bolumler';
import { ornekVar } from '@/lib/akis';
import { gercekGelisim } from '@/lib/yardimci';

export const dynamic = 'force-dynamic';

export function GET() {
  const { site, ana, egitmenler, havuzlar, hizmetler, eryaman, sss, galeri, videolar, gelisimler } = icerik();
  const metin = `# ${site.ad}

> ${ana.seoAciklama}

- Eğitmenler: ${egitmenler.map((g) => `${g.ad} (${g.unvan})`).join(', ')}
- Telefon / WhatsApp: ${site.telefonYazi}
- Instagram: ${site.instagram}
- Havuzlar: ${havuzlar.map((h) => `${h.ad} (${h.adres})`).join('; ')}
- Hizmet bölgesi: ${site.bolgeler.join(', ')}

## Dersler
${hizmetler.map((h) => `- [${h.baslik}](${tamUrl(`/${h.slug}/`)}): ${h.aciklama}`).join('\n')}

## Sayfalar
- [${eryaman.baslik}](${tamUrl('/eryaman-yuzme-kursu/')}): ${eryaman.aciklama}
${gercekGelisim(gelisimler) || process.env.TEK_SAYFA === '1' ? `- [Öğrenci gelişimleri](${tamUrl('/ogrenci-gelisimleri/')}): öğrencilerin izniyle ilk dersten bugüne fotoğraf ve videolar.\n` : ''}- [Fotoğraf galerisi](${tamUrl('/galeri/')}): ${ornekVar(galeri) ? 'yüzme fotoğrafları (bir kısmı örnek görsel)' : 'derslerden fotoğraflar'}.
- [Yüzme videoları](${tamUrl('/yuzme-videolari/')}): ${ornekVar(videolar) ? 'kısa yüzme videoları (bir kısmı örnek görüntü)' : 'derslerden kısa videolar ve fotoğraflar'}.

## Sık sorulan sorular
${sss.map((s) => `- **${s.soru}** ${s.cevap}`).join('\n')}

## Yüzme rehberi
${yayindakiYazilar().map((y) => `- [${y.baslik}](${tamUrl(`/blog/${y.slug}/`)}): ${y.cevap || y.ozet}`).join('\n')}
`;
  return new Response(metin, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
