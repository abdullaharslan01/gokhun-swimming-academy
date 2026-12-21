import { ayniKaynak, hata, CEREZ } from '@/lib/oturum';

export function POST(req) {
  if (!ayniKaynak(req)) return hata('Geçersiz istek kaynağı.', 403);
  const yanit = Response.json({ tamam: true });
  yanit.headers.append('Set-Cookie', `${CEREZ}=; Path=/; Max-Age=0; HttpOnly; SameSite=Strict`);
  return yanit;
}
