// Panelden gelen her bölümü şemaya göre süzer: bilinmeyen alanlar atılır, metinler kırpılır,
// görsel/video yolları yalnız sitenin kendi dosyaları olabilir, linkler yalnız https.
// Yarım kalmış kayıt sessizce atılmaz: hangi alan olduğunu söyleyen bir hata fırlatılır, panel onu gösterir.
import { SEMA, GELISIM_GRUPLARI, SSS_ALANLARI } from './sema.js';
import { htmlTemizle, metin, sayi, guvenliLink } from './temizle.js';
import { slugYap, bugunTR, yayinda } from './yardimci.js';

const YEREL = /^\/(uploads|img|video)\/[A-Za-z0-9._/-]{1,160}$/;
const yerel = (s) => { const v = metin(s, 200); return YEREL.test(v) && !v.includes('..') ? v : ''; };
const IG = /^https:\/\/(www\.)?instagram\.com\/[A-Za-z0-9_./?=&%-]{1,180}$/;
const HARITA = /^https:\/\/(www\.google\.com\/maps\/embed[/?]|(www|maps)\.google\.com\/maps\?\S*output=embed)/;
const kimlik = (s, yedek) => (/^[A-Za-z0-9_-]{1,40}$/.test(String(s || '')) ? String(s) : yedek);
const yeniId = () => Math.random().toString(36).slice(2, 10);
const tarih = (s) => (/^\d{4}-\d{2}-\d{2}$/.test(String(s || '')) ? String(s) : '');
const tirnak = (s) => `“${s.replace(/[“”]/g, '')}”`;
const bos = (x) => (Array.isArray(x) ? !x.length : !x);
const dizi = (x, max, yer) => {
  if (!Array.isArray(x)) return [];
  if (x.length > max) throw new Error(`${yer} en çok ${max} tane olabilir (şu an ${x.length}).`);
  return x;
};

// '@ad' ya da linkin kendisi → https://www.instagram.com/…
function igLink(s, yer) {
  const ham = metin(s, 220);
  if (!ham) return '';
  const v = ham.startsWith('@') ? `https://www.instagram.com/${ham.slice(1)}/` : guvenliLink(ham);
  if (!IG.test(v)) throw new Error(`${yer} https://www.instagram.com/… şeklinde olmalı.`);
  return v;
}

function link(s, yer) {
  const v = guvenliLink(s);
  if (!v && String(s ?? '').trim()) throw new Error(`${yer} geçerli bir link değil. https:// ile başlayan adresi yapıştırın.`);
  return v;
}

// Google'ın verdiği <iframe …> kodu da, yalnız adresi de kabul edilir
function haritaLink(s, yer) {
  const v = link(/<iframe[^>]*\ssrc=["']([^"']+)/i.exec(String(s ?? ''))?.[1].replace(/&amp;/g, '&') ?? s, yer);
  if (v && !HARITA.test(v)) throw new Error(`${yer} Google Haritalar’daki “Harita yerleştir” kodu olmalı.`);
  return v;
}

function alanDegeri(alan, deger, yer) {
  const ad = `${yer}${tirnak(alan.etiket)}`;
  switch (alan.tur) {
    case 'metin': return metin(deger, alan.max || 200);
    case 'uzun':
    case 'zengin': return metin(deger, alan.max || 1000).replace(/\r/g, '');
    case 'gorsel':
    case 'video': return yerel(deger);
    case 'link': return link(deger, ad);
    case 'instagram': return igLink(deger, ad);
    case 'harita': return haritaLink(deger, ad);
    case 'sayi': return sayi(deger, alan.min ?? 0, alan.ust ?? 9999);
    case 'etiketler': return dizi(deger, alan.max || 10, ad).map((t) => metin(t, 40)).filter(Boolean);
    case 'liste': return satirlar(alan.alanlar, deger, alan.max || 20, alan.oge, `${ad}, `);
    default: return '';
  }
}

const nesne = (alanlar, kaynak, yer = '') => Object.fromEntries(alanlar.map((a) => [a.ad, alanDegeri(a, kaynak?.[a.ad], yer)]));

function zorunluBak(alanlar, o, yer = '') {
  const a = alanlar.find((x) => x.zorunlu && bos(o[x.ad]));
  if (a) throw new Error(`${yer}${tirnak(a.etiket)} boş bırakılamaz.`);
  return o;
}

// Tamamen boş satırlar atılır, yarım kalanlar hata verir
function satirlar(alanlar, liste, max, oge, yer = '') {
  return dizi(liste, max, `${yer}${oge}`).flatMap((x, i) => {
    const y = `${yer}${i + 1}. ${oge.toLocaleLowerCase('tr')}: `;
    const o = nesne(alanlar, x, y);
    return Object.values(o).every(bos) ? [] : [zorunluBak(alanlar, o, y)];
  });
}

function galeri(liste) {
  return dizi(liste, 3000, 'Fotoğraf').map((f) => ({
    id: kimlik(f.id, yeniId()), src: yerel(f.src), kucuk: yerel(f.kucuk) || undefined, alt: metin(f.alt, 200),
    gen: sayi(f.gen, 0, 10000, 0) || undefined, yuk: sayi(f.yuk, 0, 10000, 0) || undefined,
  })).filter((f) => f.src);
}

function videolar(liste) {
  return dizi(liste, 1000, 'Video').map((v, i) => ({
    id: kimlik(v.id, yeniId()), src: yerel(v.src), poster: yerel(v.poster), not: metin(v.not, 120),
    link: igLink(v.link, `${metin(v.not, 120) ? `“${metin(v.not, 120)}” videosu` : `${i + 1}. video`}: Instagram linki`), tarih: tarih(v.tarih) || undefined,
  })).filter((v) => v.src);
}

function gelisimler(liste) {
  return dizi(liste, 500, 'Öğrenci kartı').flatMap((g) => {
    const ornek = g.ornek === true || undefined;
    const izin = (!ornek && g.izin === true) || undefined;
    const ad = metin(g.ad, 60);
    const kart = `“${ad || 'Adsız öğrenci'}” kartı`;
    const o = {
      id: kimlik(g.id, yeniId()), ornek, ad, grup: GELISIM_GRUPLARI.includes(g.grup) ? g.grup : '',
      seviye: sayi(g.seviye, 0, 5, 0), tarih: metin(g.tarih, 40), not: metin(g.not, 600),
      medya: dizi(g.medya, 8, `${kart}: Kare`).map((m) => ({ tip: m.tip === 'video' ? 'video' : 'foto', src: yerel(m.src), poster: yerel(m.poster) || undefined, an: metin(m.an, 30) })).filter((m) => m.src),
      izin, izinTarihi: izin && (tarih(g.izinTarihi) || bugunTR()),
    };
    if (!o.medya.length) {
      if (!ad && !o.not && !o.tarih) return [];
      throw new Error(`${kart}: en az bir fotoğraf ya da video ekleyin ya da kartı silin.`);
    }
    if (!ornek && !izin) throw new Error(`${kart}: “Öğrencinin/velinin yazılı izni alındı” kutusu işaretli değil. İzin yoksa kartı silin.`);
    return [o];
  });
}

const yaziTemizle = (y) => ({
  baslik: metin(y.baslik, 160), kategori: metin(y.kategori, 40) || 'Genel', tarih: tarih(y.tarih) || bugunTR(),
  ozet: metin(y.ozet, 400), cevap: metin(y.cevap, 800), kapak: yerel(y.kapak) || '/img/foto/su-yuzeyi.webp',
  govde: htmlTemizle(y.govde, 80000), sss: satirlar(SSS_ALANLARI, y.sss, 15, 'Soru', `“${metin(y.baslik, 160) || 'Başlıksız yazı'}”: `),
  taslak: y.taslak === true || undefined,
});
const yaziOzu = (y) => JSON.stringify([y.baslik, y.ozet, y.cevap, y.kapak, y.govde, y.sss]);

function yazilar(liste, eski) {
  const gelen = dizi(liste, 2000, 'Yazı');
  const eskiler = new Map(eski.map((y) => [y.slug, y]));
  const dolu = new Set(gelen.map((y) => y.slug).filter(Boolean));
  const kullanilan = new Set();
  return gelen.flatMap((y) => {
    const t = yaziTemizle(y);
    if (!t.baslik) {
      if (!y.slug && !t.ozet && !t.cevap && !t.govde && !t.sss.length) return [];
      throw new Error('Başlığı olmayan bir yazı var. Başlık yazın ya da yazıyı silin.');
    }
    if (String(y.govde || '').length > 80000) throw new Error(`“${t.baslik}” çok uzun. Yazıyı ikiye bölün.`);
    // Yayındaki adres hiç değişmez; yeni yazı da başka yazının adresini alamaz
    let slug = y.slug;
    if (!/^[a-z0-9-]{1,90}$/.test(slug || '') || kullanilan.has(slug)) {
      const kok = slugYap(t.baslik) || `yazi-${yeniId()}`;
      slug = kok;
      for (let n = 2; dolu.has(slug) || kullanilan.has(slug); n += 1) slug = `${kok}-${n}`;
    }
    kullanilan.add(slug);
    // Yayındayken metni değişen yazıya güncelleme tarihi (iki taraf da aynı temizlikten geçirilip karşılaştırılır)
    const o = eskiler.get(slug);
    const guncelleme = o && yayinda(o) && yaziOzu(yaziTemizle(o)) !== yaziOzu(t) ? bugunTR() : o?.guncelleme;
    return [{ slug, ...t, guncelleme: guncelleme >= t.tarih ? guncelleme : undefined }];
  });
}

// Sabit listeler (ders sayfaları, eğitmenler, seviyeler): sayısı ve kimlik alanları (slug, id, ilgili yazılar) değişmez
function sabitListe(sema, eski, yeni) {
  return eski.map((o, i) => {
    const yer = `${o[sema.liste.etiketAlani]}: `;
    return { ...o, ...zorunluBak(sema.alanlar, nesne(sema.alanlar, { ...o, ...yeni[i] }, yer), yer) };
  });
}

// 0542…, 542…, 0090 542…, +90 (0) 542… → 90542…  (uluslararası numaralar ülke koduyla)
function numara(s, etiket) {
  const n = String(s).replace(/\D/g, '').replace(/^00/, '').replace(/^0?(?=[2-58]\d{9}$)/, '90').replace(/^900(?=[2-58]\d{9}$)/, '90');
  if (!/^(90[2-58]\d{9}|(?!90)[1-9]\d{10,14})$/.test(n)) throw new Error(`“${etiket}” geçerli bir numara değil. Ör. 0542 898 06 01`);
  return n;
}

export const BOLUMLER = ['site', 'ana', 'hizmetler', 'eryaman', 'egitmenler', 'seviyeler', 'sss', 'kayitAdimlari', 'dersAkisi', 'havuzlar', 'galeri', 'videolar', 'gelisimler', 'yazilar'];

export function bolumuDogrula(bolum, veri, mevcut) {
  const sema = SEMA[bolum];
  if (sema && !sema.liste) {
    const temiz = zorunluBak(sema.alanlar, nesne(sema.alanlar, veri));
    if (bolum === 'site') {
      temiz.telefon = `+${numara(temiz.telefon, 'Telefon (arama için)')}`;
      temiz.whatsapp = numara(temiz.whatsapp, 'WhatsApp numarası');
    }
    return { ...mevcut[bolum], ...temiz };
  }
  if (!Array.isArray(veri)) throw new Error('Geçersiz veri.');
  if (bolum === 'galeri') return galeri(veri);
  if (bolum === 'videolar') return videolar(veri);
  if (bolum === 'gelisimler') return gelisimler(veri);
  if (bolum === 'yazilar') return yazilar(veri, mevcut.yazilar);
  if (!sema) throw new Error('Bilinmeyen bölüm');
  if (sema.liste.sabit) return sabitListe(sema, mevcut[bolum], veri);
  return satirlar(sema.alanlar, veri, sema.liste.max || 30, sema.liste.oge);
}
