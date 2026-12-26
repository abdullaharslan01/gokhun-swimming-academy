import fs from 'node:fs';
import path from 'node:path';
import { icerik, icerikBozuk, kaydet, yetimleriSil, YUKLEME_KLASORU } from '@/lib/depo';
import { yetkili, hata } from '@/lib/oturum';
import { bolumuDogrula, BOLUMLER } from '@/lib/dogrula';

export const dynamic = 'force-dynamic';

const ayni = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const yuklenenler = (v) => new Set([...JSON.stringify(v).matchAll(/\/uploads\/([A-Za-z0-9._-]+)/g)].map((m) => m[1]));

export async function GET(req) {
  const red = await yetkili(req, { degistirir: false });
  if (red) return red;
  return Response.json(icerik());
}

// Tek bölümü kaydeder: { bolum: 'galeri', veri: [...], temel: panelin bildiği son hâl,
// cevapsiz: cevabı gelmeyen önceki kayıt } → temizlenmiş hâlini döner
export async function PUT(req) {
  const red = await yetkili(req);
  if (red) return red;
  let g;
  try { g = await req.json(); } catch { return hata('Geçersiz veri.'); }
  if (!BOLUMLER.includes(g?.bolum)) return hata('Bilinmeyen bölüm.');
  const mevcut = icerik();
  let temiz;
  try { temiz = bolumuDogrula(g.bolum, g.veri, mevcut); } catch (e) { return hata(e.message || 'Kaydedilemedi.'); }
  // Cevabı yolda kaybolan kayıt tekrar gelmiş: zaten kayıtlı
  if (ayni(temiz, mevcut[g.bolum])) return Response.json({ tamam: true, veri: mevcut[g.bolum] });
  // Çakışma mı, yoksa cevabı kaybolan kendi önceki kaydı mı?
  const kendiKaydi = () => { try { return g.cevapsiz !== undefined && ayni(bolumuDogrula(g.bolum, g.cevapsiz, mevcut), mevcut[g.bolum]); } catch { return false; } };
  if (g.temel !== undefined && !ayni(g.temel, mevcut[g.bolum]) && !kendiKaydi()) return hata('Bu bölüm başka bir sekmede ya da cihazda değiştirilmiş; buradaki değişiklikler kaydedilmedi.', 409);
  // Bu arada silinmiş bir dosya seçilmişse sitede kırık görsel kalmasın
  const bilinen = yuklenenler(mevcut);
  if ([...yuklenenler(temiz)].some((ad) => !bilinen.has(ad) && !fs.existsSync(path.join(/*turbopackIgnore: true*/ YUKLEME_KLASORU, ad)))) {
    return hata('Seçtiğiniz bir fotoğraf ya da video artık sunucuda yok. Yeniden yükleyip tekrar kaydedin.');
  }
  const onarim = icerikBozuk();
  let yeni;
  try { yeni = kaydet({ ...mevcut, [g.bolum]: temiz }); } catch (e) {
    console.error('kayıt', e);
    return e.code === 'ENOSPC'
      ? hata('Sunucuda yer kalmadı. Eski videoları silin ya da site yöneticisine haber verin.', 507)
      : hata(e.message || 'Kaydedilemedi.', 500);
  }
  try { if (!onarim) yetimleriSil(yeni, mevcut); } catch { /* temizlik başarısız olsa da kayıt tamam */ }
  return Response.json({ tamam: true, veri: yeni[g.bolum] });
}
