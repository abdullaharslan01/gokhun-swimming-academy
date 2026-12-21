// Başlık, açıklama, canonical, Open Graph ve schema.org verisi.
import { icerik } from './depo.js';

export const NOINDEX = process.env.NOINDEX === '1';
export const tamUrl = (p = '') => {
  if (/^https?:\/\//.test(p)) return p;
  return icerik().site.url.replace(/\/$/, '') + '/' + String(p).replace(/^\//, '');
};

export function meta({ yolu, baslik, aciklama, gorsel = '/img/foto/hero-ders.webp', tur = 'website', noindex = false }) {
  const kanonik = tamUrl(yolu);
  return {
    title: baslik,
    description: aciklama,
    alternates: { canonical: kanonik },
    robots: NOINDEX || noindex
      ? { index: false, follow: false }
      : { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    openGraph: { type: tur, locale: 'tr_TR', siteName: icerik().site.ad, title: baslik, description: aciklama, url: kanonik, images: [tamUrl(gorsel)] },
    twitter: { card: 'summary_large_image' },
    other: { 'geo.region': 'TR-06', 'geo.placename': 'Ankara' },
  };
}

const kimlik = () => tamUrl('/#isletme');

export function isletmeSemasi() {
  const { site, hizmetler, egitmenler, ana } = icerik();
  return {
    '@type': ['SportsActivityLocation', 'LocalBusiness'],
    '@id': kimlik(),
    name: site.ad,
    alternateName: ['Gökhun Hoca Yüzme', 'Gökhun Baylık Yüzme Dersi'],
    description: ana.seoAciklama,
    url: tamUrl('/'),
    logo: tamUrl('/img/logo-gokhun.jpg'),
    image: [tamUrl(ana.heroGorsel), tamUrl('/img/logo-gokhun.jpg')],
    telephone: site.telefon,
    email: site.eposta || undefined,
    sameAs: [site.instagram].filter(Boolean),
    address: { '@type': 'PostalAddress', addressLocality: 'Etimesgut', addressRegion: 'Ankara', addressCountry: 'TR', streetAddress: 'Eryaman 1-2 Metro İstasyonu yanı' },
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
    '@type': 'Person', '@id': tamUrl('/#' + g.id), name: g.ad, jobTitle: g.unvan, worksFor: { '@id': kimlik() },
    ...(g.portre ? { image: tamUrl(g.portre) } : {}),
    ...(i === 0 ? { alumniOf: { '@type': 'CollegeOrUniversity', name: 'Gazi Üniversitesi' }, sameAs: [site.instagram] } : {}),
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
