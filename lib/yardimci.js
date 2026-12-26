// Sunucu ve tarayıcıda ortak küçük yardımcılar.

export const waLink = (numara, mesaj = 'Merhaba, yüzme dersleri hakkında bilgi almak istiyorum.') =>
  `https://wa.me/${numara}?text=${encodeURIComponent(mesaj)}`;

const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
export const tarihYaz = (iso = '') => {
  const [y, a, g] = String(iso).split('-').map(Number);
  return y && a && g ? `${g} ${AYLAR[a - 1]} ${y}` : '';
};

// Ankara'daki bugünün tarihi (sunucu UTC'de çalışır)
export const bugunTR = () => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Istanbul' }).format(new Date());
// Yazı sitede görünür mü: taslak değil ve yayın günü gelmiş
export const yayinda = (y) => !y.taslak && (y.tarih || '') <= bugunTR();
// Okuma süresi yazının kendisinden hesaplanır (dakikada ~200 kelime)
export const okumaDakika = (y) => {
  const metin = [y.govde, y.cevap, ...(y.sss || []).flatMap((s) => [s.soru, s.cevap])].join(' ');
  return Math.max(1, Math.round(metin.replace(/<[^>]*>/g, ' ').split(/\s+/).filter(Boolean).length / 200));
};
// Adresteki ?sayfa= değeri (1-1000)
export const sayfaNo = (x) => Math.max(1, Math.min(1000, Math.floor(Number(x)) || 1));
// Eryaman sayfasının havuzu
export const eryamanMi = (h) => /eryaman/i.test(`${h?.ad} ${h?.adres}`);
// Örnek kartlar dışında gerçek öğrenci gelişimi var mı
export const gercekGelisim = (liste = []) => liste.some((g) => !g.ornek);

export const SEVIYE_ADI = { 1: 'Damla', 2: 'Dalga', 3: 'Yunus', 4: 'Kulaç', 5: 'Usta' };

export const harfler = (ad = '') => ad.split(/\s+/).filter(Boolean).map((p) => p[0]).join('').slice(0, 2).toLocaleUpperCase('tr');

export const slugYap = (s = '') => s
  .toLocaleLowerCase('tr')
  .replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u')
  .normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-+/, '').slice(0, 80).replace(/-+$/, ''); // kesimden sonra kırp: adres sonraki kayıtta değişmesin

// Videolar sayfası akışı: her video iki satır boyunda, ardından dört fotoğraf (Instagram keşfet düzeni)
export const kesfetSirasi = (videolar = [], fotolar = []) => {
  const sira = []; let vi = 0; let fi = 0;
  while (vi < videolar.length || fi < fotolar.length) {
    if (vi < videolar.length) { sira.push({ ...videolar[vi], tip: 'video', yan: vi % 2 === 1 }); vi += 1; }
    for (let n = 0; n < 4 && fi < fotolar.length; n += 1) { sira.push({ ...fotolar[fi], tip: 'foto' }); fi += 1; }
  }
  return sira;
};

export const SAYFA_BOYU = { kesfet: 15, galeri: 24 };

// İstek sınırları için adresin kökü: IPv6'da bir ev hattı /64 kullanır, o yüzden ilk dört parça
export const ipKok = (ip) => {
  if (!ip.includes(':') || ip.includes('.')) return ip;
  const [bas, son = ''] = ip.split('::').map((p) => p.split(':').filter(Boolean));
  return [...bas, ...Array(Math.max(0, 8 - bas.length - son.length)).fill('0'), ...son].slice(0, 4).join(':');
};

// Panel yüklemeleri bu boyda parçalarla gider (Cloudflare tek istekte 100 MB'tan fazlasını geçirmez)
export const PARCA_BOYU = 20 * 1024 * 1024;
