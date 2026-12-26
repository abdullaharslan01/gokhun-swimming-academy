// İçerik deposu: bütün site içeriği tek JSON dosyasında (DATA_DIR/icerik.json), yüklenen dosyalar DATA_DIR/uploads.
// Tek yönetici olduğu için veritabanı gerekmez; yazma geçici dosya + rename ile atomiktir, yedeği tek dosya.
import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import { tohum } from './tohum.js';

export const VERI_KLASORU = path.resolve(/*turbopackIgnore: true*/ process.env.DATA_DIR || path.join(process.cwd(), 'data'));
export const YUKLEME_KLASORU = path.join(VERI_KLASORU, 'uploads');
const DOSYA = path.join(VERI_KLASORU, 'icerik.json');
const ONCEKI = path.join(VERI_KLASORU, 'icerik.onceki.json'); // son kayıttan önceki hâl
const BOZUK = path.join(VERI_KLASORU, 'icerik.bozuk.json'); // okunamayan dosyanın kopyası (elle kurtarmak için)

// Sayfalar ve API rotaları aynı belleği görsün diye globalThis'te. kaynak: dosya | onceki | tohum
const d = (globalThis.gsDepo ??= { icerik: null, iz: '', kaynak: '', bozuk: false, temizlik: 0 });

const nesne = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const oku = (dosya) => {
  const v = JSON.parse(fs.readFileSync(dosya, 'utf8'));
  if (!nesne(v)) throw new Error('içerik bir nesne değil');
  return v;
};

const birlestir = (dosya) => {
  // Sonradan eklenen ya da türü bozulmuş bölümler varsayılanla gelsin
  const t = tohum();
  const s = { ...t, ...dosya, site: { ...t.site, ...(dosya.site || {}) }, ana: { ...t.ana, ...(dosya.ana || {}) }, eryaman: { ...t.eryaman, ...(dosya.eryaman || {}) } };
  for (const k of Object.keys(t)) if (Array.isArray(t[k]) && !Array.isArray(s[k])) s[k] = t[k];
  s.hizmetler = s.hizmetler.map((h) => ({ ...t.hizmetler.find((x) => x.slug === h?.slug), ...h }));
  return s;
};

// Dosya değişti mi: ctime sahiplik/izin düzeltmesini de yakalar. '' = dosya yok
const dosyaIzi = () => {
  try { const s = fs.statSync(DOSYA); return `${s.mtimeMs}-${s.ctimeMs}-${s.size}`; } catch (e) { return e.code === 'ENOENT' ? '' : 'okunamadi'; }
};

export function icerik() {
  const iz = dosyaIzi();
  if (!d.icerik || iz !== d.iz) {
    d.bozuk = false;
    // Dosya yok ama önceki kayıt duruyorsa ilk kurulum değildir: dosya silinmiş, okunamıyor say
    if (!iz && !fs.existsSync(ONCEKI)) { d.icerik = tohum(); d.kaynak = 'tohum'; } else {
      try { d.icerik = birlestir(oku(DOSYA)); d.kaynak = 'dosya'; } catch (e) {
        // Site kapanmasın: bellekteki son iyi hâl, yoksa bir önceki kayıt, o da yoksa ilk içerik
        console.error(`icerik.json okunamadı: ${e.message}`);
        d.bozuk = true;
        if (!d.icerik || d.kaynak === 'tohum') {
          try { d.icerik = birlestir(oku(ONCEKI)); d.kaynak = 'onceki'; } catch { d.icerik = tohum(); d.kaynak = 'tohum'; }
        }
      }
    }
    d.iz = iz;
  }
  // Günde bir temizlik; yalnız içerik dosyadan sağlam okunduysa (yoksa kullanılan dosyalar da yetim görünür)
  if (d.kaynak === 'dosya' && !d.bozuk && Date.now() - d.temizlik > 86400e3) {
    d.temizlik = Date.now();
    yetimleriSil(d.icerik);
  }
  return d.icerik;
}

export const icerikBozuk = () => { icerik(); return d.bozuk; };

function atomikYaz(hedef, yaz) {
  const gecici = `${hedef}.${process.pid}.tmp`;
  try { yaz(gecici); fs.renameSync(gecici, hedef); } finally { fs.rmSync(gecici, { force: true }); }
}

export function kaydet(yeni) {
  icerik();
  if (d.bozuk && d.kaynak === 'tohum') {
    throw new Error('İçerik dosyası okunamıyor, bu yüzden kayıt kapalı (gerçek içerik silinmesin diye). Site yöneticisine haber verin.');
  }
  try {
    fs.mkdirSync(VERI_KLASORU, { recursive: true });
    if (d.iz) atomikYaz(d.bozuk ? BOZUK : ONCEKI, (g) => fs.copyFileSync(DOSYA, g));
    atomikYaz(DOSYA, (g) => fs.writeFileSync(g, JSON.stringify({ ...yeni, guncelleme: new Date().toISOString() }, null, 1), { flush: true }));
    if (!fs.existsSync(ONCEKI)) atomikYaz(ONCEKI, (g) => fs.copyFileSync(DOSYA, g));
    if (d.bozuk) d.temizlik = Date.now(); // onarım kaydından hemen sonra dosya silme
  } catch (e) {
    console.error(`icerik.json yazılamadı: ${e.message}`);
    throw Object.assign(new Error(e.code === 'ENOSPC'
      ? 'Sunucuda yer kalmadı. Eski videoları silin ya da site yöneticisine haber verin.'
      : 'Sunucu kaydı diske yazamadı. Site yöneticisine haber verin.'), { code: e.code });
  }
  return icerik();
}

// Yan kopyalar (-k.webp, kapak vb.) aynı adla başlar: ab12.mp4, ab12.webp, ab12-k.webp → ab12
const kokAd = (ad) => ad.split(/[-.]/)[0];
function kullanilanlar(veri) {
  const s = new Set();
  JSON.stringify(veri, (_, v) => {
    if (typeof v === 'string') for (const m of v.matchAll(/\/uploads\/([A-Za-z0-9._-]+)/g)) s.add(kokAd(m[1]));
    return v;
  });
  return s;
}

// eski'de olup yeni'de olmayan yüklemeleri hemen siler (kaldırılan öğrenci fotoğrafı yayında kalmasın);
// hiç kullanılmamışları bir günden eskiyse siler (yeni yüklenip henüz kaydedilmemişlere dokunmaz)
export function yetimleriSil(yeni, eski) {
  const kullanilan = kullanilanlar(yeni);
  const birakilan = kullanilanlar(eski);
  let dosyalar = [];
  try { dosyalar = fs.readdirSync(YUKLEME_KLASORU); } catch { return; }
  // Bozuk dosyanın kopyası dururken yetim silinmez: gerçek içerikte kullanılıyor olabilirler
  const sinir = fs.existsSync(BOZUK) ? 0 : Date.now() - 86400e3;
  for (const ad of dosyalar) {
    const kok = kokAd(ad);
    if (kok && kullanilan.has(kok)) continue;
    const yol = path.join(YUKLEME_KLASORU, ad);
    try { if ((kok && birakilan.has(kok)) || fs.statSync(yol).mtimeMs < sinir) fs.unlinkSync(yol); } catch { /* yoksay */ }
  }
}
