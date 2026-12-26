// İlk açılışta (data/icerik.json yokken) sitenin başlangıç içeriği. Sonrasında her şey panelden değişir.
import {
  SITE, HAVUZLAR, EGITMENLER, HIZMETLER, SSS, ADIMLAR, VARSAYILAN_GALERI, VARSAYILAN_VIDEOLAR, SEVIYELER, KAYIT_ADIMLARI, FOTO_OLCU, ERYAMAN,
} from '../icerik/site.mjs';
import { YAZILAR, KATEGORILER } from '../icerik/yazilar.mjs';

// Galeri sayfası için örnek fotoğrafların geri kalanı (Gökhun Hoca kendi fotoğraflarını yükledikçe silinir)
const EK_FOTOLAR = [
  ['img/foto/yetiskin.webp', 'Kapalı havuzda serbest stil yüzen yetişkin'],
  ['img/foto/cocuk.webp', 'Kolluklu, gülümseyen çocuk havuz kenarında'],
  ['img/foto/kadin-2.webp', 'Havuzda yüzen kadın'],
  ['img/foto/su-korkusu.webp', 'Su altında sakin şekilde süzülen yüzücü'],
  ['img/foto/derinden.webp', 'Havuzun derininden görünüm'],
  ['img/foto/hero-ders.webp', 'Eğitmen havuzda öğrencisine birebir ders veriyor'],
  ['img/foto/kickboard.webp', 'Tahta (kickboard) ile ayak vuruşu'],
  ['img/foto/kulvar.webp', 'Kulvar ipleri ve havuz'],
  ['img/foto/sualti.webp', 'Su altında yüzücü'],
];

const kok = (p) => (p ? '/' + String(p).replace(/^\//, '') : '');
const ornekFoto = ([src, alt], i) => {
  const [gen, yuk] = FOTO_OLCU[src.slice('img/foto/'.length, -'.webp'.length)];
  return { id: `g${i + 1}`, src: kok(src), kucuk: kok(src.replace('.webp', '-800.webp')), alt, gen, yuk };
};
const cift = (liste = [], a = 'baslik', b = 'metin') => liste.map(([x, y]) => ({ [a]: x, [b]: y }));

export function tohum() {
  return {
    surum: 1,
    site: {
      ad: SITE.ad,
      url: process.env.SITE_URL || SITE.url, // sunucuda .env'deki alan adı; ilk panel kaydından sonra panelden değişir
      telefon: SITE.telefon,
      telefonYazi: SITE.telefonYazi,
      whatsapp: SITE.whatsapp,
      eposta: SITE.eposta,
      instagram: SITE.instagram,
      instagramKullanici: SITE.instagramKullanici,
      bolgeYazi: 'Eryaman & Batıkent · Ankara',
      bolgeler: SITE.bolgeler,
      altYazi: 'Ankara’da birebir ve grup yüzme dersleri. Gazi’nin spor bilimleri tecrübesiyle temel seviyeden teknik seviyeye.',
      fotoKredi: 'Örnek fotoğraflar Unsplash, videolar Pexels lisansıyla kullanılmıştır.',
    },
    ana: {
      seoBaslik: 'Ankara Yüzme Kursu | Eryaman, Batıkent – Gökhun Swimming',
      seoAciklama: 'Eryaman ve Batıkent’te birebir ve grup yüzme dersi: yetişkinler sıfırdan, kadınlar kadın eğitmenle, çocuklar oyunla. Su korkusuna adım adım program.',
      kicker: 'Eryaman · Batıkent · Ankara',
      baslik: 'Ankara’da yüzme kursu ve birebir yüzme dersi',
      vurgu: 'yüzme',
      giris: 'Eryaman ve Batıkent’te yüzme kursu: hiç bilmiyorsanız sıfırdan, sudan korkuyorsanız sakin sakin. **Gökhun Hoca** ve kadın öğrenciler için **Nefise Hoca** ile yetişkinlere, kadınlara ve çocuklara birebir ve küçük grup yüzme eğitimi.',
      heroGorsel: '/img/foto/hero-ders.webp',
      heroAlt: 'Yüzme eğitmeni havuzda öğrencisine birebir ders veriyor',
      heroVideo: '',
      heroRozet: 'Eğitmeniniz ders boyunca **suyun içinde, yanınızda**',
      guven: [
        { ikon: 'kisi', ust: 'Birebir', alt: '& grup' },
        { ikon: 'kalp', ust: 'Kadın', alt: 'eğitmen seçeneği' },
        { ikon: 'sicak', ust: 'Kapalı', alt: 'ısıtılmış havuz' },
        { ikon: 'kalkan', ust: 'Gazi', alt: 'spor bilimleri' },
      ],
      dersBaslik: 'Herkes için ayrı bir başlangıç',
      dersAciklama: 'Yaşınız, seviyeniz ya da korkunuz ne olursa olsun; ders size göre başlar.',
      videoBaslik: 'Derslerden kareler',
      videoAciklama: 'Gökhun Hoca’nın havuzdan paylaştığı kısa videolar. Dokunun, sağa sola kaydırarak izleyin.',
      seviyeBaslik: 'Seviyeler: yüzmeyi basamak basamak öğrenin',
      seviyeAciklama: 'İlerleme takvime göre değil, hazır olmanıza göre. Her basamağın net bir hedefi var; ilk derste hangi basamakta olduğunuzu birlikte görüyoruz.',
      ilkBaslik: 'Üç adımda suya giriyorsunuz',
      ilkGorsel: '/img/foto/birebir.webp',
      ilkAlt: 'Eğitmen havuz kenarında öğrencilere tahta ile ayak vuruşunu gösteriyor',
      ilkNot: 'Güvenlik her şeyden önce: sığdan başlıyoruz, güven gelmeden derine geçmiyoruz.',
      egitmenBaslik: 'Gökhun Hoca ve Nefise Hoca',
      egitmenAciklama: 'Kadın öğrencilerimiz isterse dersleri baştan sona kadın eğitmenle alıyor.',
      gelisimBaslik: 'İlk dersten bugüne',
      gelisimAciklama: 'Öğrencilerimizin izniyle paylaştığımız gelişimler.',
      galeriBaslik: 'Havuzdan fotoğraflar',
      havuzBaslik: 'Eryaman ve Batıkent’te yüzme kursu',
      havuzAciklama: 'Eryaman, Etimesgut, Sincan, Batıkent ve Yenimahalle’den kolay ulaşım.',
      ucretBaslik: 'Dersinizi seçin, ücretini sorun',
      ucretAciklama: 'Ücret; dersin türüne, havuza ve pakete göre değişir. Dersin yanındaki düğmeye dokunun, birkaç kısa soruyla mesajınız hazırlansın.',
      sssBaslik: 'Sık sorulan sorular',
      blogBaslik: 'Su korkusundan teknik ipuçlarına',
      kapanisBaslik: 'Yüzmeyi öğrenmek için',
      kapanisVurgu: 'geç değil.',
      kapanisMetin: 'Yetişkin, kadın ya da çocuk; hiç bilmiyor ya da sudan korkuyor olun. İlk adım tek bir mesaj.',
    },
    hizmetler: HIZMETLER.map((h) => ({
      slug: h.slug, menu: h.menu, kart: h.kart, kartAlt: h.kartAlt,
      baslik: h.baslik, vurgu: h.h1Vurgu, seoBaslik: h.seoBaslik, aciklama: h.aciklama,
      gorsel: kok(h.gorsel), gorselAlt: h.gorselAlt, tur: h.tur, giris: h.giris,
      maddeler: cift(h.maddeler),
      hazirlik: cift(h.hazirlik), veliBaslik: h.veliBaslik || '', veliMetin: h.veliMetin || '',
      sss: cift(h.sss, 'soru', 'cevap'),
      yazilar: h.yazilar,
    })),
    eryaman: { ...ERYAMAN, gorsel: kok(ERYAMAN.gorsel), ulasim: cift(ERYAMAN.ulasim), sss: cift(ERYAMAN.sss, 'soru', 'cevap') },
    egitmenler: EGITMENLER.map((g) => ({
      id: g.id, ad: g.ad, unvan: g.unvan, kisa: g.kisa, uzun: g.uzun, etiketler: g.etiketler, portre: '',
    })),
    seviyeler: SEVIYELER.map((s) => ({ ad: s.ad, ozet: s.ozet, hedef: s.hedef })),
    sss: cift(SSS, 'soru', 'cevap'),
    kayitAdimlari: cift(KAYIT_ADIMLARI),
    dersAkisi: cift(ADIMLAR),
    havuzlar: HAVUZLAR.map((h) => ({ ad: h.ad, adres: h.adres, ilce: h.ilce, not: h.not, harita: h.harita, gomulu: h.gomulu })),
    kategoriler: KATEGORILER,
    yazilar: YAZILAR.map((y) => ({
      slug: y.slug, baslik: y.baslik, kategori: y.kategori, tarih: y.tarih, dakika: y.dakika,
      ozet: y.ozet, cevap: y.cevap || '', kapak: kok(y.kapak || `img/blog/${y.slug}.jpg`),
      govde: y.govde, sss: cift(y.sss || [], 'soru', 'cevap'),
    })),
    galeri: [...VARSAYILAN_GALERI, ...EK_FOTOLAR].map(ornekFoto),
    videolar: VARSAYILAN_VIDEOLAR.map(([src, poster, not], i) => ({ id: `v${i + 1}`, src: kok(src), poster: kok(poster), not, link: '' })),
    // Örnek kartlar: Gökhun Hoca gerçek öğrenci gelişimi ekleyince panelden silinir
    gelisimler: [
      { id: 'o1', ornek: true, ad: 'Kadın öğrenci', grup: 'Kadın', seviye: 3, tarih: '', not: 'Su korkusuyla başladı. Önce nefes, sonra süzülme; şimdi havuzun bir ucundan öbür ucuna yüzüyor.', medya: [{ tip: 'foto', src: '/img/foto/su-korkusu.webp', an: 'İlk ders' }, { tip: 'foto', src: '/img/foto/kadin.webp', an: 'Bugün' }] },
      { id: 'o2', ornek: true, ad: 'Çocuk öğrenci', grup: 'Çocuk', seviye: 2, tarih: '', not: 'Yüzünü suya sokmak istemiyordu. Oyunlarla başladık, artık tahta ile ayak vuruşu yapıyor.', medya: [{ tip: 'foto', src: '/img/foto/cocuk.webp', an: 'İlk ders' }, { tip: 'video', src: '/video/cocukla-birebir.mp4', poster: '/video/cocukla-birebir.webp', an: 'Bugün' }] },
      { id: 'o3', ornek: true, ad: 'Yetişkin öğrenci', grup: 'Yetişkin', seviye: 4, tarih: '', not: '40 yaşında sıfırdan başladı. Serbest stilde nefes ritmini oturttu.', medya: [{ tip: 'video', src: '/video/tahta-ile-ders.mp4', poster: '/video/tahta-ile-ders.webp', an: 'İlk ders' }, { tip: 'foto', src: '/img/foto/yetiskin.webp', an: 'Bugün' }] },
    ],
  };
}
