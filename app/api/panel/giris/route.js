import {
  ayar, sifreDogru, oturumDegeri, ayniKaynak, denemeSiniri, denemeSay, denemeSil, sifreSirasi, sifreSirasiBirak, istekIp, hata, CEREZ,
} from '@/lib/oturum';

export async function POST(req) {
  if (!ayniKaynak(req)) return hata('Geçersiz istek kaynağı.', 403);
  if (!ayar()) return hata('Panel şifresi henüz belirlenmemiş. Sunucuda: docker compose exec app node scripts/sifre.mjs', 503);
  if (Number(req.headers.get('content-length')) > 4096) return hata('Geçersiz istek.', 413);
  const ip = istekIp(req);
  const COK = 'Çok fazla hatalı deneme. 15 dakika sonra tekrar deneyin.';
  if (denemeSiniri(ip)) return hata(COK, 429);
  let g = {};
  try { g = (await req.json()) || {}; } catch { /* boş */ }

  if (!await sifreSirasi()) return hata('Sunucu şu an yoğun. Birkaç saniye sonra tekrar deneyin.', 503);
  let dogru = false;
  try {
    // Sınır burada yeniden bakılır ve deneme hesaptan önce sayılır: aynı anda gelen istekler sınırı aşamaz
    if (denemeSiniri(ip)) return hata(COK, 429);
    denemeSay(ip);
    dogru = await sifreDogru(g.kullanici, g.sifre);
  } finally { sifreSirasiBirak(); }
  if (!dogru) {
    await new Promise((r) => setTimeout(r, 600));
    return hata('Kullanıcı adı ya da şifre hatalı.', 401);
  }
  denemeSil(ip);
  const { deger, sure } = oturumDegeri();
  const guvenli = (req.headers.get('x-forwarded-proto') || new URL(req.url).protocol.replace(':', '')) === 'https';
  const yanit = Response.json({ tamam: true });
  yanit.headers.append('Set-Cookie', `${CEREZ}=${deger}; Path=/; Max-Age=${sure}; HttpOnly; SameSite=Strict${guvenli ? '; Secure' : ''}`);
  return yanit;
}
