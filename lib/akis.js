// Videolar ve galeri sayfalarının sayfa sayfa listesi (ilk sayfa sunucuda, sonrakiler /api/akis/ ile kaydırdıkça)
import { icerik } from './depo.js';
import { kesfetSirasi, SAYFA_BOYU } from './yardimci.js';

export function akisSayfasi(tur, sayfa = 1) {
  const v = icerik();
  const hepsi = tur === 'galeri'
    ? v.galeri.map((f) => ({ tip: 'foto', src: f.src, kucuk: f.kucuk || '', alt: f.alt || '' }))
    : kesfetSirasi(v.videolar, v.galeri).map((o) => (o.tip === 'video'
      ? { tip: 'video', src: o.src, poster: o.poster || '', not: o.not || '', link: o.link || '', yan: o.yan }
      : { tip: 'foto', src: o.src, kucuk: o.kucuk || '', alt: o.alt || '' }));
  // TEK_SAYFA=1: GitHub Pages önizlemesi (sunucu yok, hepsi ilk sayfada)
  const boy = process.env.TEK_SAYFA === '1' ? Infinity : SAYFA_BOYU[tur === 'galeri' ? 'galeri' : 'kesfet'];
  const n = Math.max(1, Math.min(1000, Math.floor(Number(sayfa)) || 1));
  return { ogeler: hepsi.slice((n - 1) * boy, n * boy), sayfa: n, devam: n * boy < hepsi.length, toplam: hepsi.length };
}
