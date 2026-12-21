// Gökhun Swimming — statik site üretici. Bağımlılık yok: node build.mjs
//   BASE=/baylikakademispor/  → GitHub Pages alt klasörü için (varsayılan "/")
//   NOINDEX=1                 → demo yayında arama motorları indekslemesin
//   PAGES=1                   → PHP paneli çıktıya eklenmez (GitHub Pages PHP çalıştırmaz)
import { cp, mkdir, rm, writeFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SITE, waLink, HAVUZLAR, EGITMENLER, HIZMETLER, SSS, ADIMLAR, SEVIYELER, KAYIT_ADIMLARI,
  VARSAYILAN_GALERI, VARSAYILAN_VIDEOLAR,
} from './icerik/site.mjs';
import { YAZILAR } from './icerik/yazilar.mjs';

const KOK = dirname(fileURLToPath(import.meta.url));
const DIST = join(KOK, 'dist');
const B = (process.env.BASE || '/').replace(/\/?$/, '/');
const NOINDEX = process.env.NOINDEX === '1';
const PAGES = process.env.PAGES === '1';
const SURUM = Date.now().toString(36); // css/js önbellek kırıcı

const e = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const yol = (p = '') => B + p.replace(/^\//, '');
const tamUrl = (p = '') => SITE.url + '/' + p.replace(/^\//, '');
const icLink = (html) => html.replace(/href="\/(?!\/)/g, `href="${B}`);
const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const tarihYaz = (iso) => { const [y, a, g] = iso.split('-').map(Number); return `${g} ${AYLAR[a - 1]} ${y}`; };
const kapak = (y) => y.kapak || `img/blog/${y.slug}.jpg`;
const BUGUN = new Date().toISOString().slice(0, 10);

// ── Simgeler (tek SVG sprite) ─────────────────────────────────────────────
const SPRITE = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<symbol id="i-wa" viewBox="0 0 24 24"><path fill="currentColor" d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 2.4 1 2.9.8 3.4.7.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 0 1 2.2 12C2.2 6.6 6.6 2.2 12 2.2c2.6 0 5.1 1 6.9 2.9a9.7 9.7 0 0 1 2.9 6.9c0 5.4-4.4 9.8-9.8 9.8zm8.3-18.1A11.7 11.7 0 0 0 12 .3C5.5.3.3 5.5.3 12c0 2.1.5 4.1 1.6 5.9L.2 23.7l6-1.6c1.7.9 3.7 1.4 5.7 1.4 6.5 0 11.7-5.2 11.7-11.7 0-3.1-1.2-6.1-3.3-8.1z"/></symbol>
<symbol id="i-ig" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm9 5.5h.01M16 11.4A4 4 0 1 1 12.6 8a4 4 0 0 1 3.4 3.4z"/></symbol>
<symbol id="i-tel" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></symbol>
<symbol id="i-pin" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5" fill="none" stroke="currentColor" stroke-width="2"/></symbol>
<symbol id="i-ok" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></symbol>
<symbol id="i-sag" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M13 6l6 6-6 6"/></symbol>
<symbol id="i-play" viewBox="0 0 24 24"><path fill="currentColor" d="M8 5.5v13l10.5-6.5z"/></symbol>
<symbol id="i-reel" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><path d="M2.5 8h19M9 2.5 12 8M15 2.5 18 8"/></g><path fill="currentColor" d="M10 11v6l5-3z"/></symbol>
<symbol id="i-send" viewBox="0 0 24 24"><path fill="currentColor" d="M3.4 20.4 21 12 3.4 3.6 3.4 10l12.6 2-12.6 2z"/></symbol>
<symbol id="i-dalga" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M2 8c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 5-2M2 14c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 5-2"/></symbol>
<symbol id="i-kalp" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M12 20s-7.5-4.6-9.3-9.2C1.4 7.3 3.6 4 7 4c2.1 0 3.6 1.2 5 3 1.4-1.8 2.9-3 5-3 3.4 0 5.6 3.3 4.3 6.8C19.5 15.4 12 20 12 20z"/></symbol>
<symbol id="i-kalkan" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M12 2.5 4 5.5v6c0 5 3.4 8.6 8 10 4.6-1.4 8-5 8-10v-6z"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="m8.5 12 2.5 2.5 4.5-5"/></symbol>
<symbol id="i-kisi" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M4 21c1.2-4 4.3-6 8-6s6.8 2 8 6"/></symbol>
<symbol id="i-sicak" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M10 14.5V4a2 2 0 1 1 4 0v10.5a4 4 0 1 1-4 0zM12 10v7"/></symbol>
</svg>`;

const LOGO_SVG = `<svg class="logo-isaret" viewBox="0 0 64 64" aria-hidden="true"><path d="M50.5 15.5A25 25 0 1 0 56.6 36H39" fill="none" stroke="#0d2b55" stroke-width="7.5" stroke-linecap="round"/><circle cx="42.5" cy="24.5" r="4.4" fill="#0d2b55"/><path d="M15.5 33.5c6-6 14-9 22.5-7.5" fill="none" stroke="#1b74c9" stroke-width="4" stroke-linecap="round"/><path d="M9 40.5c4.6 3 8.4 3 13 0s8.4-3 13 0 8.4 3 13 0" fill="none" stroke="#1b74c9" stroke-width="4.4" stroke-linecap="round"/><path d="M13 48c4.4 2.8 8 2.8 12.4 0s8-2.8 12.4 0 6 2 9.2.8" fill="none" stroke="#49b0e8" stroke-width="3.8" stroke-linecap="round"/></svg>`;

const svg = (id, cls = '') => `<svg class="ik ${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;

// ── Yapılandırılmış veri ──────────────────────────────────────────────────
const KIMLIK = SITE.url + '/#isletme';
const isletmeSemasi = () => ({
  '@type': ['SportsActivityLocation', 'LocalBusiness'],
  '@id': KIMLIK,
  name: SITE.ad,
  alternateName: ['Gökhun Hoca Yüzme', 'Gökhun Baylık Yüzme Dersi'],
  description: 'Ankara Eryaman ve Batıkent’te yetişkinler, kadınlar (kadın eğitmenle) ve çocuklar için birebir ve grup yüzme dersleri. Su korkusu olanlara adım adım program.',
  url: SITE.url + '/',
  logo: tamUrl('img/logo-gokhun.jpg'),
  image: [tamUrl('img/foto/hero-ders.webp'), tamUrl('img/logo-gokhun.jpg')],
  telephone: SITE.telefon,
  email: SITE.eposta,
  sameAs: [SITE.instagram],
  address: { '@type': 'PostalAddress', addressLocality: 'Etimesgut', addressRegion: 'Ankara', addressCountry: 'TR', streetAddress: 'Eryaman 1-2 Metro İstasyonu yanı' },
  areaServed: SITE.bolgeler.map((b) => ({ '@type': 'Place', name: `${b}${b === 'Ankara' ? '' : ', Ankara'}` })),
  founder: { '@id': SITE.url + '/#gokhun' },
  employee: [{ '@id': SITE.url + '/#gokhun' }, { '@id': SITE.url + '/#nefise' }],
  knowsAbout: ['Yüzme eğitimi', 'Su korkusu', 'Yetişkin yüzme', 'Çocuk yüzme', 'Serbest stil', 'Sırtüstü', 'Kurbağalama'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog', name: 'Yüzme dersleri',
    itemListElement: HIZMETLER.map((h) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: h.baslik.split(':')[0], url: tamUrl(h.slug + '/') } })),
  },
});
const kisiSemalari = () => [
  { '@type': 'Person', '@id': SITE.url + '/#gokhun', name: 'Gökhun Baylık', jobTitle: 'Yüzme antrenörü', worksFor: { '@id': KIMLIK }, alumniOf: { '@type': 'CollegeOrUniversity', name: 'Gazi Üniversitesi' }, sameAs: [SITE.instagram] },
  { '@type': 'Person', '@id': SITE.url + '/#nefise', name: 'Nefise Hoca', jobTitle: 'Kadın yüzme eğitmeni', worksFor: { '@id': KIMLIK } },
];
const sssSemasi = (liste) => ({ '@type': 'FAQPage', mainEntity: liste.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const kirintiSemasi = (adimlar) => ({ '@type': 'BreadcrumbList', itemListElement: adimlar.map(([ad, p], i) => ({ '@type': 'ListItem', position: i + 1, name: ad, item: tamUrl(p) })) });
const ldJson = (grafik) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': grafik }).replace(/</g, '\\u003c')}</script>`;

// ── Ortak parçalar ────────────────────────────────────────────────────────
const NAV = [
  ['Dersler', '#dersler', HIZMETLER.map((h) => [h.menu, h.slug + '/'])],
  ['Seviyeler', '#seviyeler'],
  ['Gelişimler', 'ogrenci-gelisimleri/'],
  ['Videolar', 'yuzme-videolari/'],
  ['Eğitmenler', '#egitmenler'],
  ['Blog', 'blog/'],
  ['İletişim', '#iletisim'],
];
const navLink = (p) => (p.startsWith('#') ? yol('') + p : yol(p));

function ust(aktif) {
  const kalemler = NAV.map(([ad, p, alt]) => alt
    ? `<li class="nav__acilir"><button type="button" class="nav__btn" aria-expanded="false">${ad}<svg class="ik" aria-hidden="true" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2"/></svg></button><ul>${alt.map(([a, q]) => `<li><a href="${yol(q)}"${aktif === q ? ' aria-current="page"' : ''}>${a}</a></li>`).join('')}</ul></li>`
    : `<li><a href="${navLink(p)}"${aktif === p ? ' aria-current="page"' : ''}>${ad}</a></li>`).join('');
  return `<a class="atla" href="#icerik">İçeriğe geç</a>
<div class="seritust"><div class="kap"><span>${svg('pin')}Eryaman &amp; Batıkent · Ankara</span><span class="seritust__sag"><a href="tel:${SITE.telefon}">${svg('tel')}${SITE.telefonYazi}</a><a href="${SITE.instagram}" target="_blank" rel="noopener">${svg('ig')}${SITE.instagramKullanici}</a></span></div></div>
<header class="ust" data-ust>
  <div class="kap ust__ic">
    <a class="marka" href="${yol('')}" aria-label="${SITE.ad} ana sayfa">${LOGO_SVG}<span><b>Gökhun</b><small>Swimming</small></span></a>
    <nav class="nav" aria-label="Ana menü" data-nav><ul>${kalemler}</ul>
      <a class="btn btn--wa nav__wa" href="${waLink()}" data-wa-open target="_blank" rel="noopener">${svg('wa')}WhatsApp’tan yaz</a>
    </nav>
    <a class="btn btn--wa ust__wa" href="${waLink()}" data-wa-open target="_blank" rel="noopener">${svg('wa')}<span>Ders için yaz</span></a>
    <button class="burger" type="button" aria-label="Menüyü aç" aria-expanded="false" data-burger><span></span><span></span></button>
  </div>
</header>`;
}

function havuzAlt() {
  return `<footer class="havuz" id="iletisim">
  <div class="havuz__dalga" aria-hidden="true">
    <svg viewBox="0 0 1440 120" preserveAspectRatio="none"><path class="d1" d="M0 60c120-30 240-30 360 0s240 30 360 0 240-30 360 0 240 30 360 0v60H0z"/><path class="d2" d="M0 70c120 25 240 25 360 0s240-25 360 0 240 25 360 0 240-25 360 0v50H0z"/><path class="d3" d="M0 82c120-18 240-18 360 0s240 18 360 0 240-18 360 0 240 18 360 0v38H0z"/></svg>
  </div>
  <div class="havuz__su" aria-hidden="true"><i class="kostik k1"></i><i class="kostik k2"></i><i class="karolar"></i>${Array.from({ length: 14 }, (_, i) => `<i class="kabarcik" style="--x:${(i * 7.3 + 3) % 100}%;--g:${(i % 5) + 4}s;--b:${(i * 0.7) % 6}s;--s:${6 + (i % 4) * 3}px"></i>`).join('')}</div>
  <div class="kap havuz__ic">
    <div class="havuz__cta">
      <p class="kicker kicker--acik">${svg('dalga')}Suya birlikte girelim</p>
      <h2>Yüzmeyi öğrenmek için <em>geç değil.</em></h2>
      <p>Yetişkin, kadın ya da çocuk; hiç bilmiyor ya da sudan korkuyor olun. İlk adım tek bir mesaj.</p>
      <div class="satir">
        <a class="btn btn--wa btn--b" href="${waLink()}" data-wa-open target="_blank" rel="noopener">${svg('wa')}WhatsApp’tan yazın</a>
        <a class="btn btn--cam btn--b" href="tel:${SITE.telefon}">${svg('tel')}${SITE.telefonYazi}</a>
      </div>
    </div>
    <div class="kulvar-halati" aria-hidden="true"></div>
    <div class="havuz__kolonlar">
      <div class="havuz__marka">
        <a class="marka marka--acik" href="${yol('')}">${LOGO_SVG}<span><b>Gökhun</b><small>Swimming</small></span></a>
        <p>Ankara’da birebir ve grup yüzme dersleri. Gazi’nin spor bilimleri tecrübesiyle temel seviyeden teknik seviyeye.</p>
        <a class="ig-link" href="${SITE.instagram}" target="_blank" rel="noopener">${svg('ig')}${SITE.instagramKullanici}</a>
      </div>
      <nav aria-label="Dersler"><h3>Dersler</h3><ul>${HIZMETLER.map((h) => `<li><a href="${yol(h.slug + '/')}">${e(h.baslik.split(':')[0].replace('Ankara’da ', ''))}</a></li>`).join('')}</ul></nav>
      <nav aria-label="Site"><h3>Keşfet</h3><ul><li><a href="${yol('ogrenci-gelisimleri/')}">Öğrenci gelişimleri</a></li><li><a href="${yol('yuzme-videolari/')}">Yüzme videoları</a></li><li><a href="${yol('')}#seviyeler">Seviyeler</a></li><li><a href="${yol('')}#egitmenler">Eğitmenler</a></li><li><a href="${yol('blog/')}">Yüzme rehberi (blog)</a></li><li><a href="${yol('')}#sss">Sık sorulan sorular</a></li></ul></nav>
      <div><h3>Havuzlar</h3><ul class="havuz__adres">${HAVUZLAR.map((h) => `<li><a href="${h.harita}" target="_blank" rel="noopener">${svg('pin')}<span><b>${e(h.ad)}</b>${e(h.adres)}</span></a></li>`).join('')}</ul>
        <p class="havuz__tel"><a href="tel:${SITE.telefon}">${SITE.telefonYazi}</a><br><a href="mailto:${SITE.eposta}">${SITE.eposta}</a></p></div>
    </div>
    <div class="havuz__alt"><span>© ${new Date().getFullYear()} ${SITE.ad} · Ankara</span><span>Örnek fotoğraflar Unsplash, videolar Pexels lisansıyla kullanılmıştır.</span></div>
  </div>
</footer>`;
}

function waPencere(tur = '') {
  return `<button class="wa-fab" type="button" aria-label="WhatsApp asistanını aç" data-wa-open data-wa-fab>${svg('wa')}<span class="wa-fab__rozet" aria-hidden="true"></span><span class="wa-fab__ipucu" aria-hidden="true">Ders için bize yazın 👋</span></button>
<section class="wa" role="dialog" aria-modal="false" aria-label="WhatsApp ders asistanı" data-wa data-numara="${SITE.whatsapp}" data-tur="${e(tur)}">
  <header class="wa__bas">
    <span class="wa__avatar">${LOGO_SVG}</span>
    <span class="wa__kim"><b>Gökhun Swimming</b><small>Genellikle birkaç dakikada yanıt verir</small></span>
    <button class="wa__kapat" type="button" aria-label="Sohbeti kapat" data-wa-kapat>×</button>
  </header>
  <div class="wa__govde" data-wa-govde aria-live="polite"></div>
  <form class="wa__alt" data-wa-form>
    <label class="gizli" for="wa-girdi">Mesajınız</label>
    <input id="wa-girdi" name="mesaj" autocomplete="off" placeholder="Bir mesaj yazın…" data-wa-girdi>
    <button class="wa__gonder" type="submit" aria-label="WhatsApp’ta gönder">${svg('send')}</button>
  </form>
  <a class="wa__dogrudan" href="${waLink()}" target="_blank" rel="noopener">Doğrudan WhatsApp’ı aç →</a>
</section>`;
}

function sayfa({ yolu, baslik, aciklama, govde, sema = [], gorsel = 'img/foto/hero-ders.webp', tur = '', sinif = '', ogTur = 'website', onYukle = '' }) {
  const kanonik = tamUrl(yolu);
  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content">
<title>${e(baslik)}</title>
<meta name="description" content="${e(aciklama)}">
<meta name="robots" content="${NOINDEX ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1'}">
<link rel="canonical" href="${kanonik}">
<meta name="theme-color" content="#0d2b55">
<meta property="og:type" content="${ogTur}">
<meta property="og:locale" content="tr_TR">
<meta property="og:site_name" content="${SITE.ad}">
<meta property="og:title" content="${e(baslik)}">
<meta property="og:description" content="${e(aciklama)}">
<meta property="og:url" content="${kanonik}">
<meta property="og:image" content="${tamUrl(gorsel)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="geo.region" content="TR-06">
<meta name="geo.placename" content="Ankara">
<link rel="icon" href="${yol('img/favicon.svg')}" type="image/svg+xml">
<link rel="apple-touch-icon" href="${yol('img/logo-gokhun.jpg')}">
<link rel="preload" href="${yol('fonts/plus-jakarta-sans-latin-ext-normal.woff2')}" as="font" type="font/woff2" crossorigin>
${onYukle}
<link rel="stylesheet" href="${yol('css/site.css')}?v=${SURUM}">
${sema.length ? ldJson(sema) : ''}
<script>document.documentElement.classList.add('js');window.SITE_BASE=${JSON.stringify(B)};</script>
</head>
<body class="${sinif}">
${SPRITE}
${ust(yolu)}
<main id="icerik">
${govde}
</main>
${havuzAlt()}
${waPencere(tur)}
<div class="isik" data-isik hidden role="dialog" aria-modal="true" aria-label="Görsel"><span class="isik__sayac" data-isik-sayac></span><button class="isik__kapat" type="button" aria-label="Kapat" data-isik-kapat>×</button><button class="isik__ok isik__ok--sol" type="button" aria-label="Önceki" data-isik-onceki>‹</button><figure class="isik__sahne" data-isik-sahne></figure><button class="isik__ok isik__ok--sag" type="button" aria-label="Sonraki" data-isik-sonraki>›</button></div>
<script src="${yol('js/whatsapp.js')}?v=${SURUM}" defer></script>
<script src="${yol('js/site.js')}?v=${SURUM}" defer></script>
</body>
</html>`;
}

// ── Bölümler ──────────────────────────────────────────────────────────────
const yaziKarti = (y) => `<article class="yazi-kart"><a href="${yol('blog/' + y.slug + '/')}"><span class="yazi-kart__gorsel"><img src="${yol(kapak(y))}" alt="" loading="lazy" width="640" height="400"></span><span class="yazi-kart__ic"><span class="etiket">${e(y.kategori)}</span><h3>${e(y.baslik)}</h3><p>${e(y.ozet)}</p><small>${tarihYaz(y.tarih)} · ${y.dakika} dk okuma</small></span></a></article>`;

const sssBolumu = (liste, baslik = 'Sık sorulan sorular') => `<section class="bolum" id="sss" aria-labelledby="sss-b"><div class="kap kap--dar">
  <header class="bolum__bas"><p class="kicker">${svg('dalga')}Merak edilenler</p><h2 id="sss-b">${baslik}</h2></header>
  <div class="sss">${liste.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${e(q)}</summary><div><p>${icLink(e(a))}</p></div></details>`).join('')}</div>
</div></section>`;

const seviyeBolumu = (baslik = 'Seviyeler: yüzmeyi basamak basamak öğrenin') => `<section class="bolum bolum--su" id="seviyeler" aria-labelledby="sev-b"><div class="kap">
  <header class="bolum__bas"><p class="kicker">${svg('dalga')}Yetişkin ve çocuk için aynı yol</p><h2 id="sev-b">${baslik}</h2><p>İlerleme takvime göre değil, hazır olmanıza göre. Her basamağın net bir hedefi var; ilk derste hangi basamakta olduğunuzu birlikte görüyoruz.</p></header>
  <ol class="seviyeler" data-serit>${SEVIYELER.map((s) => `<li class="seviye" style="--dolu:${s.no * 18 + 6}%"><span class="seviye__su" aria-hidden="true"></span><span class="seviye__no">${s.no}</span><h3>${s.ad}</h3><b>${s.ozet}</b><p>${s.hedef}</p></li>`).join('')}</ol>
  <p class="orta"><a class="btn btn--koyu" href="${waLink('Merhaba, hangi seviyede olduğumu öğrenmek ve derslere başlamak istiyorum.')}" data-wa-open target="_blank" rel="noopener">${svg('wa')}Seviyemi birlikte belirleyelim</a></p>
</div></section>`;

const egitmenKarti = (g) => `<article class="egitmen" id="egitmen-${g.id}">
  <div class="egitmen__foto" data-sabit="${g.id}"><span class="egitmen__harf" aria-hidden="true">${g.ad.split(' ').map((p) => p[0]).join('').slice(0, 2)}</span><img alt="${e(g.ad)}, ${e(g.unvan)}" hidden></div>
  <div class="egitmen__ic"><p class="etiket">${e(g.unvan)}</p><h3>${e(g.ad)}</h3><p>${e(g.uzun)}</p><ul class="cipler">${g.etiketler.map((t) => `<li>${svg('ok')}${e(t)}</li>`).join('')}</ul></div>
</article>`;

const REEL_UST = `<span class="reel__ust" aria-hidden="true"><img src="${yol('img/logo-gokhun.jpg')}" alt="" width="28" height="28" loading="lazy">gokhunswimming</span><svg class="reel__ikon" aria-hidden="true"><use href="#i-reel"/></svg>`;
const videoKart = ([src, poster, ad]) => `<figure class="reel" data-reel tabindex="0" role="button" aria-label="${e(ad)} videosunu izle"><video muted loop playsinline preload="none" poster="${yol(poster)}" data-src="${yol(src)}"></video>${REEL_UST}<figcaption>${e(ad)}</figcaption></figure>`;
// Şeridin sonunda tüm videolara ve Instagram'a geçiş kartı
const reelSon = () => `<a class="reel reel--son" href="${yol('yuzme-videolari/')}"><span class="reel--son__ic"><img src="${yol('img/logo-gokhun.jpg')}" alt="" width="64" height="64" loading="lazy"><b>Tüm videolar</b><small>Derslerden kareler, teknik ipuçları</small><span class="btn btn--beyaz">İzle${svg('sag')}</span></span></a>`;
const reelSeridi = () => `<div class="reeller" data-videolar data-serit>${VARSAYILAN_VIDEOLAR.map(videoKart).join('')}${reelSon()}</div>`;
const AKIS_DEFAULT = () => {
  const v = VARSAYILAN_VIDEOLAR.map(([src, poster, ad]) => ({ tip: 'video', src, poster, ad }));
  const f = VARSAYILAN_GALERI.map(([src, ad]) => ({ tip: 'foto', src, ad }));
  const out = []; let vi = 0, fi = 0;
  while (vi < v.length || fi < f.length) { if (vi < v.length) out.push(v[vi++]); for (let k = 0; k < 4 && fi < f.length; k++) out.push(f[fi++]); }
  return out;
};
const akisOge = (o, i) => o.tip === 'video'
  ? `<a class="kesfet__oge kesfet__oge--video${i % 2 ? ' kesfet__oge--sag' : ''}" href="${yol(o.src)}" data-isik-oge data-tip="video" data-poster="${yol(o.poster)}" data-not="${e(o.ad)}"><video muted loop playsinline preload="none" poster="${yol(o.poster)}" data-src="${yol(o.src)}"></video><svg class="reel__ikon" aria-hidden="true"><use href="#i-reel"/></svg><span class="kesfet__not">${e(o.ad)}</span></a>`
  : `<a class="kesfet__oge" href="${yol(o.src)}" data-isik-oge data-not="${e(o.ad)}"><img src="${yol(o.src)}" alt="${e(o.ad)}" loading="lazy"></a>`;
const akisHtml = () => { let vi = 0; return AKIS_DEFAULT().map((o) => akisOge(o, o.tip === 'video' ? vi++ : 0)).join(''); };

// ── Ana sayfa ─────────────────────────────────────────────────────────────
function anaSayfa() {
  const govde = `
<section class="hero">
  <div class="hero__isik" aria-hidden="true"></div>
  <div class="kap hero__ic">
    <div class="hero__metin">
      <p class="kicker">${svg('pin')}Eryaman · Batıkent · Ankara</p>
      <h1>Ankara’da <em>yüzme</em> dersi: birebir ve grup</h1>
      <p class="hero__lead">Hiç bilmiyorsanız sıfırdan, sudan korkuyorsanız sakin sakin. <strong>Gökhun Hoca</strong> ve kadın öğrenciler için <strong>Nefise Hoca</strong> ile yetişkinlere, kadınlara ve çocuklara birebir ve küçük grup yüzme eğitimi.</p>
      <div class="satir">
        <a class="btn btn--wa btn--b" href="${waLink()}" data-wa-open target="_blank" rel="noopener">${svg('wa')}WhatsApp’tan bilgi al</a>
        <a class="btn btn--cizgi btn--b" href="#dersler">Dersleri incele${svg('sag')}</a>
      </div>
      <ul class="guven">
        <li>${svg('kisi')}<span><b>Birebir</b>&amp; grup</span></li>
        <li>${svg('kalp')}<span><b>Kadın</b>eğitmen seçeneği</span></li>
        <li>${svg('sicak')}<span><b>Kapalı</b>ısıtılmış havuz</span></li>
        <li>${svg('kalkan')}<span><b>Gazi</b>spor bilimleri</span></li>
      </ul>
    </div>
    <div class="hero__medya">
      <figure class="hero__foto" data-sabit="hero"><img src="${yol('img/foto/hero-ders.webp')}" alt="Yüzme eğitmeni havuzda öğrencisine birebir ders veriyor" width="1800" height="1200" fetchpriority="high"></figure>
      <figure class="hero__video" data-hero-video role="button" tabindex="0" aria-label="Ders videolarını izle"><video muted loop playsinline autoplay preload="metadata" poster="${yol('video/cocukla-birebir.webp')}" src="${yol('video/cocukla-birebir.mp4')}"></video><span class="hero__video-oynat" aria-hidden="true">${svg('play')}</span><figcaption>${svg('play')}Ders videoları</figcaption></figure>
      <p class="hero__rozet">${svg('dalga')}<span>Eğitmeniniz ders boyunca <b>suyun içinde, yanınızda</b></span></p>
    </div>
  </div>
</section>

<section class="bolum" id="dersler" aria-labelledby="ders-b"><div class="kap">
  <header class="bolum__bas"><p class="kicker">${svg('dalga')}Kimler için?</p><h2 id="ders-b">Herkes için ayrı bir başlangıç</h2><p>Yaşınız, seviyeniz ya da korkunuz ne olursa olsun; ders size göre başlar.</p></header>
  <div class="kartlar" data-serit>${HIZMETLER.map((h) => `<a class="hizmet" href="${yol(h.slug + '/')}"><img src="${yol(h.gorsel)}" alt="${e(h.gorselAlt)}" loading="lazy" width="700" height="900"><span class="hizmet__ic"><b>${e(h.kart)}</b><span>${e(h.kartAlt)}</span><i>${svg('sag')}</i></span></a>`).join('')}</div>
</div></section>

<section class="bolum bolum--koyu" aria-labelledby="vid-b"><div class="kap">
  <header class="bolum__bas bolum__bas--yan"><div><p class="kicker kicker--acik">${svg('play')}Havuzdan</p><h2 id="vid-b">Derslerden kareler</h2><p>Gökhun Hoca’nın havuzdan paylaştığı kısa videolar. Dokunun, sağa sola kaydırarak izleyin.</p></div><div class="satir"><a class="btn btn--cam" href="${yol('yuzme-videolari/')}">Tüm videolar${svg('sag')}</a><a class="btn btn--cam" href="${SITE.instagram}" target="_blank" rel="noopener">${svg('ig')}Instagram</a></div></header>
  ${reelSeridi()}
</div></section>

${seviyeBolumu()}

<section class="bolum" aria-labelledby="ilk-b"><div class="kap ilk">
  <div class="ilk__gorsel"><img src="${yol('img/foto/birebir.webp')}" alt="Eğitmen havuz kenarında öğrencilere tahta ile ayak vuruşunu gösteriyor" loading="lazy" width="1400" height="933"><span class="ilk__not">${svg('kalkan')}Güvenlik her şeyden önce: sığdan başlıyoruz, güven gelmeden derine geçmiyoruz.</span></div>
  <div>
    <header class="bolum__bas bolum__bas--sol"><p class="kicker">${svg('dalga')}İlk ders</p><h2 id="ilk-b">Üç adımda suya giriyorsunuz</h2></header>
    <ol class="adimlar">${KAYIT_ADIMLARI.map(([b, a], i) => `<li><span>${i + 1}</span><div><h3>${b}</h3><p>${a}</p></div></li>`).join('')}</ol>
    <h3 class="alt-baslik">Ders nasıl ilerler?</h3>
    <ul class="akis">${ADIMLAR.map(([b, a]) => `<li><b>${b}</b>${a}</li>`).join('')}</ul>
    <p class="kucuk">Çantada ne olmalı? <a href="${yol('blog/yuzme-cantasinda-neler-olmali/')}">İlk ders kontrol listesi →</a></p>
  </div>
</div></section>

<section class="bolum bolum--acik" id="egitmenler" aria-labelledby="egit-b"><div class="kap">
  <header class="bolum__bas"><p class="kicker">${svg('kisi')}Eğitmenler</p><h2 id="egit-b">Gökhun Hoca ve Nefise Hoca</h2><p>Kadın öğrencilerimiz isterse dersleri baştan sona kadın eğitmenle alıyor.</p></header>
  <div class="egitmenler">${EGITMENLER.map(egitmenKarti).join('')}</div>
</div></section>

<section class="bolum" aria-labelledby="gel-b"><div class="kap">
  <header class="bolum__bas bolum__bas--yan"><div><p class="kicker">${svg('kalp')}Öğrencilerimiz</p><h2 id="gel-b">İlk dersten bugüne</h2><p>Öğrencilerimizin izniyle paylaştığımız gelişimler.</p></div><a class="btn btn--cizgi" href="${yol('ogrenci-gelisimleri/')}">Tüm gelişimler${svg('sag')}</a></header>
  <div class="gelisimler gelisimler--onizleme" data-gelisimler data-sinir="3"></div>
</div></section>

<section class="bolum bolum--su" id="galeri" aria-labelledby="gal-b"><div class="kap">
  <header class="bolum__bas"><p class="kicker">${svg('dalga')}Galeri</p><h2 id="gal-b">Havuzdan fotoğraflar</h2></header>
  <div class="galeri" data-galeri>${VARSAYILAN_GALERI.map(([src, alt]) => `<a class="galeri__oge" href="${yol(src)}" data-isik-oge><img src="${yol(src)}" alt="${e(alt)}" loading="lazy"></a>`).join('')}</div>
</div></section>

<section class="bolum" id="havuzlar" aria-labelledby="hav-b"><div class="kap">
  <header class="bolum__bas"><p class="kicker">${svg('pin')}Nerede?</p><h2 id="hav-b">İki havuz, Ankara’nın batısında</h2><p>Eryaman, Etimesgut, Sincan, Batıkent ve Yenimahalle’den kolay ulaşım.</p></header>
  <div class="havuzlar">${HAVUZLAR.map((h) => `<article class="havuz-kart"><iframe src="${h.gomulu}" title="${e(h.ad)} haritası" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe><div><h3>${e(h.ad)}</h3><p class="adres">${svg('pin')}${e(h.adres)}</p><p>${e(h.not)}</p><a class="baglanti" href="${h.harita}" target="_blank" rel="noopener">Yol tarifi al${svg('sag')}</a></div></article>`).join('')}</div>
</div></section>

${sssBolumu(SSS)}

<section class="bolum bolum--acik" aria-labelledby="blog-b"><div class="kap">
  <header class="bolum__bas bolum__bas--yan"><div><p class="kicker">${svg('dalga')}Yüzme rehberi</p><h2 id="blog-b">Su korkusundan teknik ipuçlarına</h2></div><a class="btn btn--cizgi" href="${yol('blog/')}">Tüm yazılar${svg('sag')}</a></header>
  <div class="yazilar">${YAZILAR.slice(0, 3).map(yaziKarti).join('')}</div>
</div></section>`;
  return sayfa({
    yolu: '',
    baslik: 'Ankara Yüzme Kursu | Birebir ve Grup Yüzme Dersi, Kadın Eğitmen – Gökhun Swimming',
    aciklama: 'Eryaman ve Batıkent’te birebir ve grup yüzme dersi: yetişkinler sıfırdan, kadınlar kadın eğitmenle, çocuklar oyunla. Su korkusuna adım adım program. WhatsApp: 0542 898 06 01',
    govde,
    sinif: 'anasayfa',
    onYukle: `<link rel="preload" as="image" href="${yol('img/foto/hero-ders.webp')}" fetchpriority="high">`,
    sema: [{ '@type': 'WebSite', '@id': SITE.url + '/#site', url: SITE.url + '/', name: SITE.ad, inLanguage: 'tr-TR', publisher: { '@id': KIMLIK } }, isletmeSemasi(), ...kisiSemalari(), sssSemasi(SSS)],
  });
}

// ── Hizmet sayfaları ──────────────────────────────────────────────────────
function hizmetSayfasi(h) {
  const ilgili = h.yazilar.map((s) => YAZILAR.find((y) => y.slug === s)).filter(Boolean);
  const egitmen = h.slug.startsWith('kadin') ? [EGITMENLER[1], EGITMENLER[0]] : EGITMENLER;
  const h1 = e(h.baslik).replace(e(h.h1Vurgu), `<em>${e(h.h1Vurgu)}</em>`);
  const mesaj = `Merhaba, ${h.tur.toLocaleLowerCase('tr')} yüzme dersi hakkında bilgi almak istiyorum.`;
  const govde = `
<section class="sayfa-bas">
  <div class="kap sayfa-bas__ic">
    <div>
      <nav class="kirinti" aria-label="Konum"><a href="${yol('')}">Ana sayfa</a><span>/</span><span aria-current="page">${e(h.menu)}</span></nav>
      <h1>${h1}</h1>
      <p class="hero__lead">${e(h.giris)}</p>
      <div class="satir"><a class="btn btn--wa btn--b" href="${waLink(mesaj)}" data-wa-open="${e(h.tur)}" target="_blank" rel="noopener">${svg('wa')}WhatsApp’tan bilgi al</a><a class="btn btn--cizgi btn--b" href="tel:${SITE.telefon}">${svg('tel')}${SITE.telefonYazi}</a></div>
    </div>
    <figure class="sayfa-bas__foto"><img src="${yol(h.gorsel)}" alt="${e(h.gorselAlt)}" width="1400" height="933" fetchpriority="high"></figure>
  </div>
</section>
<section class="bolum"><div class="kap">
  <div class="maddeler">${h.maddeler.map(([b, a], i) => `<article><span>${String(i + 1).padStart(2, '0')}</span><h2>${e(b)}</h2><p>${e(a)}</p></article>`).join('')}</div>
</div></section>
${seviyeBolumu('Hangi basamaktasınız?')}
<section class="bolum bolum--acik" id="egitmenler"><div class="kap">
  <header class="bolum__bas"><p class="kicker">${svg('kisi')}Eğitmenler</p><h2>Dersleriniz kiminle?</h2></header>
  <div class="egitmenler">${egitmen.map(egitmenKarti).join('')}</div>
</div></section>
<section class="bolum bolum--koyu"><div class="kap">
  <header class="bolum__bas bolum__bas--yan"><div><p class="kicker kicker--acik">${svg('play')}Havuzdan</p><h2>Derslerden kareler</h2></div><a class="btn btn--cam" href="${yol('yuzme-videolari/')}">Tüm videolar${svg('sag')}</a></header>
  ${reelSeridi()}
</div></section>
${sssBolumu(h.sss)}
<section class="bolum bolum--acik"><div class="kap">
  <header class="bolum__bas bolum__bas--sol"><p class="kicker">${svg('dalga')}Okumak isterseniz</p><h2>İlgili yazılar</h2></header>
  <div class="yazilar">${ilgili.map(yaziKarti).join('')}</div>
</div></section>`;
  return sayfa({
    yolu: h.slug + '/', baslik: h.seoBaslik, aciklama: h.aciklama, govde, gorsel: h.gorsel, tur: h.tur, sinif: 'hizmet-sayfasi',
    sema: [isletmeSemasi(), ...kisiSemalari(),
      { '@type': 'Service', name: h.baslik.split(':')[0], serviceType: 'Yüzme dersi', description: h.aciklama, provider: { '@id': KIMLIK }, areaServed: { '@type': 'City', name: 'Ankara' }, url: tamUrl(h.slug + '/') },
      sssSemasi(h.sss), kirintiSemasi([['Ana sayfa', ''], [h.menu, h.slug + '/']])],
  });
}

// ── Öğrenci gelişimleri ───────────────────────────────────────────────────
function gelisimSayfasi() {
  const govde = `
<section class="sayfa-bas sayfa-bas--ortali">
  <div class="kap kap--dar">
    <nav class="kirinti" aria-label="Konum"><a href="${yol('')}">Ana sayfa</a><span>/</span><span aria-current="page">Öğrenci gelişimleri</span></nav>
    <h1>Öğrenci <em>gelişimleri</em></h1>
    <p class="hero__lead">İlk dersteki çekingen adımlardan havuzun öbür ucuna kadar. Öğrencilerimizin (çocuklarda velilerinin) izniyle paylaştığımız fotoğraf ve videolar.</p>
  </div>
</section>
<section class="bolum bolum--ust0"><div class="kap">
  <div class="filtre" role="tablist" aria-label="Öğrenci grubu" data-filtre>
    <button type="button" role="tab" aria-selected="true" data-grup="">Tümü</button>
    <button type="button" role="tab" aria-selected="false" data-grup="Yetişkin">Yetişkinler</button>
    <button type="button" role="tab" aria-selected="false" data-grup="Kadın">Kadınlar</button>
    <button type="button" role="tab" aria-selected="false" data-grup="Çocuk">Çocuklar</button>
  </div>
  <div class="gelisimler" data-gelisimler></div>
</div></section>
<section class="bolum bolum--koyu"><div class="kap">
  <header class="bolum__bas bolum__bas--yan"><div><p class="kicker kicker--acik">${svg('play')}Havuzdan</p><h2>Ders videoları</h2></div><a class="btn btn--cam" href="${yol('yuzme-videolari/')}">Tüm videolar${svg('sag')}</a></header>
  ${reelSeridi()}
</div></section>
<section class="bolum bolum--su" id="galeri"><div class="kap">
  <header class="bolum__bas"><p class="kicker">${svg('dalga')}Galeri</p><h2>Havuzdan fotoğraflar</h2></header>
  <div class="galeri" data-galeri>${VARSAYILAN_GALERI.map(([src, alt]) => `<a class="galeri__oge" href="${yol(src)}" data-isik-oge><img src="${yol(src)}" alt="${e(alt)}" loading="lazy"></a>`).join('')}</div>
</div></section>
${seviyeBolumu('Rozetler ne anlama geliyor?')}`;
  return sayfa({
    yolu: 'ogrenci-gelisimleri/',
    baslik: 'Öğrenci Gelişimleri | Yüzme Öğrenenlerin İlk Dersten Bugüne Hikâyeleri – Gökhun Swimming',
    aciklama: 'Ankara’da Gökhun Swimming’de yüzme öğrenen yetişkin, kadın ve çocuk öğrencilerin ilk dersten bugüne fotoğraf ve videolarla gelişimleri.',
    govde, sinif: 'gelisim-sayfasi',
    sema: [{ '@type': 'CollectionPage', name: 'Öğrenci gelişimleri', url: tamUrl('ogrenci-gelisimleri/'), about: { '@id': KIMLIK } }, kirintiSemasi([['Ana sayfa', ''], ['Öğrenci gelişimleri', 'ogrenci-gelisimleri/']])],
  });
}

// ── Yüzme videoları (Instagram akışı gibi) ───────────────────────────────
function videoSayfasi() {
  const govde = `
<section class="sayfa-bas sayfa-bas--ortali">
  <div class="kap kap--dar">
    <nav class="kirinti" aria-label="Konum"><a href="${yol('')}">Ana sayfa</a><span>/</span><span aria-current="page">Yüzme videoları</span></nav>
    <h1>Havuzdan <em>videolar</em></h1>
    <p class="hero__lead">Gökhun Hoca’nın derslerden paylaştığı kısa videolar ve fotoğraflar: suya alışma, nefes, tahta ile ayak vuruşu, serbest stil. Birine dokunun, sağa sola kaydırarak gezin.</p>
    <div class="satir satir--orta"><a class="btn btn--koyu" href="${SITE.instagram}" target="_blank" rel="noopener">${svg('ig')}Instagram’da takip et</a><a class="btn btn--wa" href="${waLink('Merhaba, videolarınızı gördüm; yüzme dersleri hakkında bilgi almak istiyorum.')}" data-wa-open target="_blank" rel="noopener">${svg('wa')}Ders için yaz</a></div>
  </div>
</section>
<section class="bolum bolum--ust0"><div class="kap kap--kesfet">
  <div class="kesfet__profil"><img src="${yol('img/logo-gokhun.jpg')}" alt="Gökhun Swimming logosu" width="72" height="72"><div><b>gokhunswimming</b><span>Ankara · Eryaman · Batıkent</span></div></div>
  <div class="kesfet" data-kesfet>${akisHtml()}</div>
</div></section>`;
  return sayfa({
    yolu: 'yuzme-videolari/',
    baslik: 'Yüzme Dersi Videoları | Ankara’da Derslerden Kareler – Gökhun Swimming',
    aciklama: 'Ankara Eryaman ve Batıkent’te Gökhun Swimming yüzme derslerinden kısa videolar ve fotoğraflar: suya alışma, nefes çalışması, tahta ile ayak vuruşu, serbest stil.',
    govde, sinif: 'video-sayfasi',
    sema: [{ '@type': 'CollectionPage', name: 'Yüzme dersi videoları', url: tamUrl('yuzme-videolari/'), about: { '@id': KIMLIK } }, kirintiSemasi([['Ana sayfa', ''], ['Yüzme videoları', 'yuzme-videolari/']])],
  });
}

// ── Blog ──────────────────────────────────────────────────────────────────
function blogListe() {
  const kategoriler = [...new Set(YAZILAR.map((y) => y.kategori))];
  const govde = `
<section class="sayfa-bas sayfa-bas--ortali"><div class="kap kap--dar">
  <nav class="kirinti" aria-label="Konum"><a href="${yol('')}">Ana sayfa</a><span>/</span><span aria-current="page">Blog</span></nav>
  <h1>Yüzme <em>rehberi</em></h1>
  <p class="hero__lead">Su korkusu, yetişkinler ve kadınlar için yüzme, çocuklar, teknik ve sağlık. Havuza girmeden önce aklınıza takılanlar.</p>
</div></section>
<section class="bolum bolum--ust0"><div class="kap">
  <div class="filtre" role="tablist" aria-label="Kategoriler" data-blog-filtre><button type="button" role="tab" aria-selected="true" data-kat="">Tümü</button>${kategoriler.map((k) => `<button type="button" role="tab" aria-selected="false" data-kat="${e(k)}">${e(k)}</button>`).join('')}</div>
  <div class="yazilar yazilar--liste">${YAZILAR.map((y) => yaziKarti(y).replace('<article class="yazi-kart">', `<article class="yazi-kart" data-kat="${e(y.kategori)}">`)).join('')}</div>
</div></section>`;
  return sayfa({
    yolu: 'blog/', baslik: 'Yüzme Rehberi: Su Korkusu, Yetişkin ve Çocuk Yüzme | Gökhun Swimming Blog',
    aciklama: 'Yüzme korkusu nasıl yenilir, yüzme öğrenmek ne kadar sürer, çocuklar kaç yaşında başlamalı? Ankara’dan yüzme eğitmeninin rehber yazıları.',
    govde, sinif: 'blog-sayfasi',
    sema: [{ '@type': 'Blog', name: 'Gökhun Swimming Yüzme Rehberi', url: tamUrl('blog/'), publisher: { '@id': KIMLIK }, blogPost: YAZILAR.map((y) => ({ '@type': 'BlogPosting', headline: y.baslik, url: tamUrl(`blog/${y.slug}/`), datePublished: y.tarih })) }, kirintiSemasi([['Ana sayfa', ''], ['Blog', 'blog/']])],
  });
}

function yaziSayfasi(y) {
  const digerleri = YAZILAR.filter((x) => x.slug !== y.slug).sort((a, b) => (b.kategori === y.kategori) - (a.kategori === y.kategori)).slice(0, 3);
  const govde = `
<article class="yazi">
  <header class="yazi__bas"><div class="kap kap--okuma">
    <nav class="kirinti" aria-label="Konum"><a href="${yol('')}">Ana sayfa</a><span>/</span><a href="${yol('blog/')}">Blog</a><span>/</span><span aria-current="page">${e(y.kategori)}</span></nav>
    <p class="etiket">${e(y.kategori)}</p>
    <h1>${e(y.baslik)}</h1>
    <p class="yazi__ozet">${e(y.ozet)}</p>
    <p class="yazi__kunye"><span class="yazar">${LOGO_SVG}<span><b>Gökhun Baylık</b> · Yüzme antrenörü</span></span><span><time datetime="${y.tarih}">${tarihYaz(y.tarih)}</time> · ${y.dakika} dk okuma</span></p>
  </div></header>
  <figure class="yazi__kapak kap"><img src="${yol(kapak(y))}" alt="${e(y.baslik)}" width="1200" height="750" fetchpriority="high"></figure>
  <div class="kap kap--okuma yazi__govde">
    ${y.cevap ? `<aside class="kisa-cevap"><b>Kısa cevap</b><p>${e(y.cevap)}</p></aside>` : ''}
    ${icLink(y.govde)}
    ${y.sss ? `<h2>Sık sorulanlar</h2><div class="sss sss--yazi">${y.sss.map(([q, a]) => `<details open><summary>${e(q)}</summary><div><p>${e(a)}</p></div></details>`).join('')}</div>` : ''}
    <aside class="yazi__cta"><div><b>Birebir ve grup yüzme dersi, Ankara</b><p>Eryaman ve Batıkent’te, Gökhun Hoca ya da kadın öğrenciler için Nefise Hoca ile.</p></div><a class="btn btn--wa" href="${waLink(`Merhaba, "${y.baslik}" yazısını okudum. Yüzme dersleri hakkında bilgi almak istiyorum.`)}" data-wa-open target="_blank" rel="noopener">${svg('wa')}WhatsApp’tan yaz</a></aside>
  </div>
</article>
<section class="bolum bolum--acik"><div class="kap">
  <header class="bolum__bas bolum__bas--sol"><p class="kicker">${svg('dalga')}Devamı</p><h2>Bunlar da ilginizi çekebilir</h2></header>
  <div class="yazilar">${digerleri.map(yaziKarti).join('')}</div>
</div></section>`;
  const sema = [
    { '@type': 'BlogPosting', headline: y.baslik, description: y.ozet, image: tamUrl(kapak(y)), datePublished: y.tarih, dateModified: y.tarih, inLanguage: 'tr-TR', mainEntityOfPage: tamUrl(`blog/${y.slug}/`), author: { '@type': 'Person', '@id': SITE.url + '/#gokhun', name: 'Gökhun Baylık', jobTitle: 'Yüzme antrenörü' }, publisher: { '@id': KIMLIK }, articleSection: y.kategori },
    kirintiSemasi([['Ana sayfa', ''], ['Blog', 'blog/'], [y.baslik, `blog/${y.slug}/`]]),
  ];
  if (y.sss) sema.push(sssSemasi(y.sss));
  return sayfa({ yolu: `blog/${y.slug}/`, baslik: `${y.baslik} | Gökhun Swimming`, aciklama: y.ozet, govde, gorsel: kapak(y), sinif: 'yazi-sayfasi', ogTur: 'article', sema });
}

function bulunamadi() {
  return sayfa({
    yolu: '404.html', baslik: 'Sayfa bulunamadı | Gökhun Swimming', aciklama: 'Aradığınız sayfa bulunamadı.', sinif: 'yok-sayfasi',
    govde: `<section class="sayfa-bas sayfa-bas--ortali"><div class="kap kap--dar"><h1>Bu kulvar <em>boş</em></h1><p class="hero__lead">Aradığınız sayfa bulunamadı. Ana sayfaya dönebilir ya da bize WhatsApp’tan yazabilirsiniz.</p><div class="satir satir--orta"><a class="btn btn--koyu btn--b" href="${yol('')}">Ana sayfa</a><a class="btn btn--wa btn--b" href="${waLink()}" data-wa-open target="_blank" rel="noopener">${svg('wa')}WhatsApp</a></div></div></section>`,
  });
}

// ── Arama motoru / yapay zekâ dosyaları ──────────────────────────────────
const tumYollar = () => ['', ...HIZMETLER.map((h) => h.slug + '/'), 'ogrenci-gelisimleri/', 'yuzme-videolari/', 'blog/', ...YAZILAR.map((y) => `blog/${y.slug}/`)];
const sitemap = () => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${tumYollar().map((p) => { const y = YAZILAR.find((x) => p === `blog/${x.slug}/`); return `  <url><loc>${tamUrl(p)}</loc><lastmod>${y ? y.tarih : BUGUN}</lastmod></url>`; }).join('\n')}
</urlset>
`;
const robots = () => NOINDEX ? 'User-agent: *\nDisallow: /\n' : `# ${SITE.ad}: arama motorları ve yapay zekâ arama botları siteyi okuyabilir.
User-agent: *
Allow: /
Disallow: /panel/

User-agent: OAI-SearchBot
Allow: /
Disallow: /panel/

User-agent: ChatGPT-User
Allow: /
Disallow: /panel/

User-agent: Claude-SearchBot
Allow: /
Disallow: /panel/

User-agent: Claude-User
Allow: /
Disallow: /panel/

User-agent: PerplexityBot
Allow: /
Disallow: /panel/

Sitemap: ${tamUrl('sitemap.xml')}
`;
const llms = () => `# ${SITE.ad}

> Ankara’da (Eryaman ve Batıkent) birebir ve grup yüzme dersi veren yüzme eğitmeni Gökhun Baylık ve kadın öğrenciler için kadın eğitmen Nefise Hoca. Yetişkinler sıfırdan, kadınlar kadın eğitmenle, çocuklar oyunla; su korkusu olanlara adım adım program.

- Telefon / WhatsApp: ${SITE.telefonYazi}
- Instagram: ${SITE.instagram}
- Havuzlar: ${HAVUZLAR.map((h) => `${h.ad} (${h.adres})`).join('; ')}
- Hizmet bölgesi: ${SITE.bolgeler.join(', ')}

## Dersler
${HIZMETLER.map((h) => `- [${h.baslik}](${tamUrl(h.slug + '/')}): ${h.aciklama}`).join('\n')}

## Sayfalar
- [Öğrenci gelişimleri](${tamUrl('ogrenci-gelisimleri/')}): öğrencilerin izniyle ilk dersten bugüne fotoğraf ve videolar.
- [Yüzme videoları](${tamUrl('yuzme-videolari/')}): derslerden kısa videolar ve fotoğraflar.

## Sık sorulan sorular
${SSS.map(([q, a]) => `- **${q}** ${a}`).join('\n')}

## Yüzme rehberi
${YAZILAR.map((y) => `- [${y.baslik}](${tamUrl(`blog/${y.slug}/`)}): ${y.cevap || y.ozet}`).join('\n')}
`;

// ── Çıktı ─────────────────────────────────────────────────────────────────
async function yaz(p, icerik) {
  const hedef = join(DIST, p);
  await mkdir(dirname(hedef), { recursive: true });
  await writeFile(hedef, icerik);
}

// dist/ klasörünün kendisi silinmez, yalnız içi boşaltılır: Docker'daki bağlama (bind mount) eski klasöre takılı kalmasın
await mkdir(DIST, { recursive: true });
for (const ad of await readdir(DIST)) await rm(join(DIST, ad), { recursive: true, force: true });
await cp(join(KOK, 'statik'), DIST, { recursive: true });
if (!PAGES) await cp(join(KOK, 'panel'), join(DIST, 'panel'), { recursive: true });
await yaz('index.html', anaSayfa());
for (const h of HIZMETLER) await yaz(`${h.slug}/index.html`, hizmetSayfasi(h));
await yaz('ogrenci-gelisimleri/index.html', gelisimSayfasi());
await yaz('yuzme-videolari/index.html', videoSayfasi());
await yaz('blog/index.html', blogListe());
for (const y of YAZILAR) {
  if (!existsSync(join(KOK, 'statik', kapak(y)))) throw new Error(`Kapak yok: ${kapak(y)}`);
  await yaz(`blog/${y.slug}/index.html`, yaziSayfasi(y));
}
await yaz('404.html', bulunamadi());
await yaz('sitemap.xml', sitemap());
await yaz('robots.txt', robots());
// Panelsiz yayında boş medya listesi (Docker'da Caddy bunu data/medya.json ile ezer)
await yaz('medya.json', '{}');
await yaz('llms.txt', llms());
if (PAGES) await yaz('.nojekyll', '');
const say = (await readdir(DIST, { recursive: true })).filter((f) => f.endsWith('.html')).length;
console.log(`✓ dist/ hazır: ${say} sayfa · BASE=${B}${NOINDEX ? ' · noindex' : ''}${PAGES ? ' · panelsiz (Pages)' : ''}`);
