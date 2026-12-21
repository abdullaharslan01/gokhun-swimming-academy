import { ayar, sifreDogru, oturumDegeri, ayniKaynak, denemeSiniri, hataliDeneme, istekIp, hata, CEREZ } from '@/lib/oturum';

export async function POST(req) {
  if (!ayniKaynak(req)) return hata('Geçersiz istek kaynağı.', 403);
  if (!ayar()) return hata('Panel şifresi henüz belirlenmemiş. Sunucuda: npm run sifre', 503);
  const ip = istekIp(req);
  if (denemeSiniri(ip)) return hata('Çok fazla hatalı deneme. 15 dakika sonra tekrar deneyin.', 429);
  let g = {};
  try { g = await req.json(); } catch { /* boş */ }
  if (!sifreDogru(g.kullanici, g.sifre)) {
    hataliDeneme(ip);
    await new Promise((r) => setTimeout(r, 600));
    return hata('Kullanıcı adı ya da şifre hatalı.', 401);
  }
  const { deger, sure } = oturumDegeri();
  const guvenli = (req.headers.get('x-forwarded-proto') || new URL(req.url).protocol.replace(':', '')) === 'https';
  const yanit = Response.json({ tamam: true });
  yanit.headers.append('Set-Cookie', `${CEREZ}=${deger}; Path=/; Max-Age=${sure}; HttpOnly; SameSite=Strict${guvenli ? '; Secure' : ''}`);
  return yanit;
}
