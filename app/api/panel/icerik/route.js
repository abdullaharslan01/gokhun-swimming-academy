import { icerik, kaydet, yetimleriSil } from '@/lib/depo';
import { yetkili, hata } from '@/lib/oturum';
import { bolumuDogrula, BOLUMLER } from '@/lib/dogrula';

export const dynamic = 'force-dynamic';

export async function GET(req) {
  const red = await yetkili(req, { degistirir: false });
  if (red) return red;
  return Response.json(icerik());
}

// Tek bölümü kaydeder: { bolum: 'galeri', veri: [...] } → temizlenmiş hâlini döner
export async function PUT(req) {
  const red = await yetkili(req);
  if (red) return red;
  let g;
  try { g = await req.json(); } catch { return hata('Geçersiz veri.'); }
  if (!BOLUMLER.includes(g?.bolum)) return hata('Bilinmeyen bölüm.');
  const mevcut = icerik();
  let temiz;
  try { temiz = bolumuDogrula(g.bolum, g.veri, mevcut); } catch (e) { return hata(e.message || 'Kaydedilemedi.'); }
  const yeni = kaydet({ ...mevcut, [g.bolum]: temiz });
  try { yetimleriSil(yeni); } catch { /* temizlik başarısız olsa da kayıt tamam */ }
  return Response.json({ tamam: true, veri: yeni[g.bolum] });
}
