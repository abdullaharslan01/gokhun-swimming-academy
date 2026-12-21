// Panelden gelen her bölümü şemaya göre süzer: bilinmeyen alanlar atılır, metinler kırpılır,
// görsel/video yolları yalnız sitenin kendi dosyaları olabilir, linkler yalnız https.
import { SEMA, GELISIM_GRUPLARI } from './sema.js';
import { htmlTemizle, metin, sayi, guvenliLink } from './temizle.js';
import { slugYap } from './yardimci.js';

const YEREL = /^\/(uploads|img|video)\/[A-Za-z0-9._/-]{1,160}$/;
const yerel = (s) => { const v = metin(s, 200); return YEREL.test(v) && !v.includes('..') ? v : ''; };
const IG = /^https:\/\/(www\.)?instagram\.com\/[A-Za-z0-9_./?=&%-]{1,180}$/;
const kimlik = (s, yedek) => (/^[A-Za-z0-9_-]{1,40}$/.test(String(s || '')) ? String(s) : yedek);
const yeniId = () => Math.random().toString(36).slice(2, 10);
const dizi = (x, max) => (Array.isArray(x) ? x.slice(0, max) : []);
const tarih = (s) => (/^\d{4}-\d{2}-\d{2}$/.test(String(s || '')) ? String(s) : '');

function alanDegeri(alan, deger) {
  switch (alan.tur) {
    case 'metin': return metin(deger, alan.max || 200);
    case 'uzun':
    case 'zengin': return metin(deger, alan.max || 1000).replace(/\r/g, '');
    case 'gorsel':
    case 'video': return yerel(deger);
    case 'link': return guvenliLink(deger);
    case 'sayi': return sayi(deger, alan.min ?? 0, alan.ust ?? 9999);
    case 'etiketler': return dizi(deger, alan.max || 10).map((t) => metin(t, 40)).filter(Boolean);
    case 'liste': return dizi(deger, alan.max || 20).map((o) => nesne(alan.alanlar, o)).filter((o) => Object.values(o).some(Boolean));
    default: return '';
  }
}

const nesne = (alanlar, kaynak = {}) => Object.fromEntries(alanlar.map((a) => [a.ad, alanDegeri(a, kaynak?.[a.ad])]));

function galeri(liste) {
  return dizi(liste, 3000).map((f) => ({
    id: kimlik(f.id, yeniId()), src: yerel(f.src), kucuk: yerel(f.kucuk) || undefined, alt: metin(f.alt, 200),
    gen: sayi(f.gen, 0, 10000, 0) || undefined, yuk: sayi(f.yuk, 0, 10000, 0) || undefined,
  })).filter((f) => f.src);
}

function videolar(liste) {
  return dizi(liste, 1000).map((v) => {
    const link = metin(v.link, 220);
    return { id: kimlik(v.id, yeniId()), src: yerel(v.src), poster: yerel(v.poster), not: metin(v.not, 120), link: IG.test(link) ? link : '', tarih: tarih(v.tarih) };
  }).filter((v) => v.src);
}

function gelisimler(liste) {
  return dizi(liste, 500).map((g) => ({
    id: kimlik(g.id, yeniId()),
    ornek: g.ornek === true || undefined,
    ad: metin(g.ad, 60), grup: GELISIM_GRUPLARI.includes(g.grup) ? g.grup : '',
    seviye: sayi(g.seviye, 0, 5, 0), tarih: metin(g.tarih, 40), not: metin(g.not, 600),
    medya: dizi(g.medya, 8).map((m) => ({ tip: m.tip === 'video' ? 'video' : 'foto', src: yerel(m.src), poster: yerel(m.poster) || undefined, an: metin(m.an, 30) })).filter((m) => m.src),
  })).filter((g) => g.medya.length);
}

function yazilar(liste) {
  const goruldu = new Set();
  return dizi(liste, 2000).map((y) => {
    let slug = slugYap(y.slug || y.baslik) || `yazi-${yeniId()}`;
    while (goruldu.has(slug)) slug = `${slug}-2`;
    goruldu.add(slug);
    return {
      slug, baslik: metin(y.baslik, 160), kategori: metin(y.kategori, 40) || 'Genel', tarih: tarih(y.tarih) || new Date().toISOString().slice(0, 10),
      dakika: sayi(y.dakika, 1, 60, 5), ozet: metin(y.ozet, 400), cevap: metin(y.cevap, 800), kapak: yerel(y.kapak) || '/img/foto/su-yuzeyi.webp',
      govde: htmlTemizle(y.govde, 80000), sss: dizi(y.sss, 15).map((s) => ({ soru: metin(s.soru, 200), cevap: metin(s.cevap, 1200) })).filter((s) => s.soru && s.cevap),
      taslak: y.taslak === true || undefined, guncelleme: tarih(y.guncelleme) || undefined,
    };
  }).filter((y) => y.baslik);
}

// Sabit listeler (ders sayfaları, eğitmenler, seviyeler): sayısı ve kimlik alanları (slug, id, ilgili yazılar) değişmez
function sabitListe(sema, eski, yeni) {
  return eski.map((o, i) => ({ ...o, ...nesne(sema.alanlar, { ...o, ...(Array.isArray(yeni) ? yeni[i] : {}) }) }));
}

export const BOLUMLER = ['site', 'ana', 'hizmetler', 'egitmenler', 'seviyeler', 'sss', 'kayitAdimlari', 'dersAkisi', 'havuzlar', 'galeri', 'videolar', 'gelisimler', 'yazilar'];

export function bolumuDogrula(bolum, veri, mevcut) {
  if (bolum === 'galeri') return galeri(veri);
  if (bolum === 'videolar') return videolar(veri);
  if (bolum === 'gelisimler') return gelisimler(veri);
  if (bolum === 'yazilar') return yazilar(veri);
  const sema = SEMA[bolum];
  if (!sema) throw new Error('Bilinmeyen bölüm');
  if (!sema.liste) {
    const temiz = nesne(sema.alanlar, veri);
    if (bolum === 'site') {
      temiz.telefon = temiz.telefon.replace(/[^\d+]/g, '');
      temiz.whatsapp = temiz.whatsapp.replace(/\D/g, '');
      if (!temiz.url) temiz.url = mevcut.site.url;
      if (!temiz.ad) temiz.ad = mevcut.site.ad;
      if (temiz.instagram && !IG.test(temiz.instagram)) throw new Error('Instagram adresi https://www.instagram.com/… ile başlamalı.');
      if (!/^\d{10,15}$/.test(temiz.whatsapp)) throw new Error('WhatsApp numarası başında 90 ile, yalnız rakam olmalı (ör. 905428980601).');
    }
    if (bolum === 'ana') temiz.guven = temiz.guven.slice(0, 4);
    return { ...mevcut[bolum], ...temiz };
  }
  if (sema.liste.sabit) return sabitListe(sema, mevcut[bolum], veri);
  return dizi(veri, sema.liste.max || 30).map((o) => nesne(sema.alanlar, o)).filter((o) => Object.values(o).some(Boolean));
}
