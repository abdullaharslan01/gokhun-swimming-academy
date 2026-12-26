// Başlık, açıklama, canonical, Open Graph ve schema.org verisi.
import { icerik } from './depo.js';
import { yuklenmis } from './akis.js';

export const NOINDEX = process.env.NOINDEX === '1';
export const tamUrl = (p = '') => {
  if (/^https?:\/\//.test(p)) return p;
  return icerik().site.url.replace(/\/$/, '') + '/' + String(p).replace(/^\//, '');
};

// Paylaşım görseli verilmezse 1200x630 sabit görsel kullanılır
export function meta({ yolu, baslik, aciklama, gorsel, gorselAlt, tur = 'website', yazi = {}, noindex = false }) {
  const kanonik = tamUrl(yolu);
  const resim = gorsel
    ? { url: tamUrl(gorsel), alt: gorselAlt || baslik }
    : { url: tamUrl('/img/paylasim.jpg'), width: 1200, height: 630, alt: `${icerik().site.ad}: Ankara’da yüzme dersi` };
  return {
    title: baslik,
    description: aciklama,
    alternates: { canonical: kanonik },
    robots: NOINDEX || noindex
      ? { index: false, follow: !NOINDEX }
      : { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    openGraph: { type: tur, locale: 'tr_TR', siteName: icerik().site.ad, title: baslik, description: aciklama, url: kanonik, images: [resim], ...yazi },
    twitter: { card: 'summary_large_image' },
    other: { 'geo.region': 'TR-06', 'geo.placename': 'Ankara' },
  };
}

const kimlik = () => tamUrl('/#isletme');
const adres = (h) => ({ '@type': 'PostalAddress', streetAddress: h?.adres || undefined, addressLocality: h?.ilce || 'Ankara', addressRegion: 'Ankara', addressCountry: 'TR' });

// İşletmenin kısa hâli: yayıncı/hakkında bağlantıları blog, galeri ve video sayfalarında da bir yere çıksın
export const yayinciSemasi = () => {
  const { site, havuzlar } = icerik();
  return { '@type': ['SportsActivityLocation', 'LocalBusiness'], '@id': kimlik(), name: site.ad, url: tamUrl('/'), logo: tamUrl('/img/logo-gokhun.jpg'), image: tamUrl('/img/logo-gokhun.jpg'), telephone: site.telefon, address: adres(havuzlar[0]) };
};

export function isletmeSemasi() {
  const { site, hizmetler, egitmenler, havuzlar, ana } = icerik();
  return {
    ...yayinciSemasi(),
    alternateName: egitmenler[0]?.ad ? `${egitmenler[0].ad} Yüzme Dersi` : undefined,
    description: ana.seoAciklama,
    image: [...(yuklenmis(ana.heroGorsel) ? [tamUrl(ana.heroGorsel)] : []), tamUrl('/img/logo-gokhun.jpg')],
    email: site.eposta || undefined,
    sameAs: [site.instagram].filter(Boolean),
    location: havuzlar.map((h) => ({ '@type': 'Place', name: h.ad, address: adres(h), hasMap: h.harita || undefined })),
    areaServed: site.bolgeler.map((b) => ({ '@type': 'Place', name: `${b}${b === 'Ankara' ? '' : ', Ankara'}` })),
    founder: { '@id': tamUrl('/#' + (egitmenler[0]?.id || 'gokhun')) },
    employee: egitmenler.map((g) => ({ '@id': tamUrl('/#' + g.id) })),
    knowsAbout: ['Yüzme eğitimi', 'Su korkusu', 'Yetişkin yüzme', 'Çocuk yüzme', 'Serbest stil', 'Sırtüstü', 'Kurbağalama'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog', name: 'Yüzme dersleri',
      itemListElement: hizmetler.map((h) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: h.baslik.split(':')[0], url: tamUrl(`/${h.slug}/`) } })),
    },
  };
}

export function kisiSemalari() {
  const { site, egitmenler } = icerik();
  return egitmenler.map((g, i) => ({
    '@type': 'Person', '@id': tamUrl('/#' + g.id), name: g.ad, jobTitle: g.unvan, description: g.kisa || undefined, worksFor: { '@id': kimlik() },
    ...(g.portre ? { image: tamUrl(g.portre) } : {}),
    ...((g.uzun || '').includes('Gazi Üniversitesi') ? { alumniOf: { '@type': 'CollegeOrUniversity', name: 'Gazi Üniversitesi' } } : {}),
    ...(i === 0 && site.instagram ? { sameAs: [site.instagram] } : {}),
  }));
}

export const sssSemasi = (liste) => ({
  '@type': 'FAQPage',
  mainEntity: liste.map(({ soru, cevap }) => ({ '@type': 'Question', name: soru, acceptedAnswer: { '@type': 'Answer', text: cevap } })),
});

export const kirintiSemasi = (adimlar) => ({
  '@type': 'BreadcrumbList',
  itemListElement: adimlar.map(([ad, p], i) => ({ '@type': 'ListItem', position: i + 1, name: ad, item: tamUrl(p) })),
});

export const koleksiyon = (ad, yolu) => ({ '@type': 'CollectionPage', name: ad, url: tamUrl(yolu), about: { '@id': kimlik() } });
export const KIMLIK = kimlik;
