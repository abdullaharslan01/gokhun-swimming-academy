// İçerik deposu: bütün site içeriği tek JSON dosyasında (DATA_DIR/icerik.json), yüklenen dosyalar DATA_DIR/uploads.
// Tek yönetici olduğu için veritabanı gerekmez; yazma geçici dosya + rename ile atomiktir, yedeği tek dosya.
import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import { tohum } from './tohum.js';

export const VERI_KLASORU = path.resolve(/*turbopackIgnore: true*/ process.env.DATA_DIR || path.join(process.cwd(), 'data'));
export const YUKLEME_KLASORU = path.join(VERI_KLASORU, 'uploads');
const DOSYA = path.join(VERI_KLASORU, 'icerik.json');

let onbellek = null;
let zaman = 0;

const birlestir = (dosya) => {
  // Sonradan eklenen bölümler eski dosyalarda da varsayılanla gelsin
  const t = tohum();
  return { ...t, ...dosya, site: { ...t.site, ...(dosya.site || {}) }, ana: { ...t.ana, ...(dosya.ana || {}) } };
};

export function icerik() {
  try {
    const st = fs.statSync(DOSYA);
    if (!onbellek || st.mtimeMs !== zaman) {
      onbellek = birlestir(JSON.parse(fs.readFileSync(DOSYA, 'utf8')));
      zaman = st.mtimeMs;
    }
  } catch (e) {
    if (e.code !== 'ENOENT') throw e;
    if (!onbellek) onbellek = tohum();
  }
  return onbellek;
}

export function kaydet(yeni) {
  fs.mkdirSync(VERI_KLASORU, { recursive: true });
  const gecici = `${DOSYA}.${process.pid}.tmp`;
  fs.writeFileSync(gecici, JSON.stringify({ ...yeni, guncelleme: new Date().toISOString() }, null, 1));
  fs.renameSync(gecici, DOSYA);
  onbellek = null;
  return icerik();
}

// Hiçbir yerde kullanılmayan ve bir günden eski yüklemeleri siler (yeni yüklenip henüz kaydedilmemişlere dokunmaz)
export function yetimleriSil(veri) {
  const kullanilan = new Set();
  JSON.stringify(veri, (_, v) => {
    if (typeof v === 'string') for (const m of v.matchAll(/\/uploads\/([A-Za-z0-9._-]+)/g)) kullanilan.add(m[1]);
    return v;
  });
  let dosyalar = [];
  try { dosyalar = fs.readdirSync(YUKLEME_KLASORU); } catch { return; }
  const sinir = Date.now() - 86400e3;
  for (const ad of dosyalar) {
    if (kullanilan.has(ad)) continue;
    const yol = path.join(YUKLEME_KLASORU, ad);
    try { if (fs.statSync(yol).mtimeMs < sinir) fs.unlinkSync(yol); } catch { /* yoksay */ }
  }
}
