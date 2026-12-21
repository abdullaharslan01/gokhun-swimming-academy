// Sunucu ve tarayıcıda ortak küçük yardımcılar.

export const waLink = (numara, mesaj = 'Merhaba, yüzme dersleri hakkında bilgi almak istiyorum.') =>
  `https://wa.me/${numara}?text=${encodeURIComponent(mesaj)}`;

const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
export const tarihYaz = (iso = '') => {
  const [y, a, g] = String(iso).split('-').map(Number);
  return y && a && g ? `${g} ${AYLAR[a - 1]} ${y}` : '';
};

export const SEVIYE_ADI = { 1: 'Damla', 2: 'Dalga', 3: 'Yunus', 4: 'Kulaç', 5: 'Usta' };

export const harfler = (ad = '') => ad.split(/\s+/).filter(Boolean).map((p) => p[0]).join('').slice(0, 2).toLocaleUpperCase('tr');

export const slugYap = (s = '') => s
  .toLocaleLowerCase('tr')
  .replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u')
  .normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);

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
