// Sağlık kontrolü (Docker ve dış izleme): içerik okunabiliyorsa 200, icerik.json bozuk ya da okunamıyorsa 500
import { icerikBozuk } from '@/lib/depo';

export const dynamic = 'force-dynamic';

export function GET() {
  let durum = 'tamam';
  try { if (icerikBozuk()) durum = 'icerik dosyasi okunamiyor'; } catch { durum = 'hata'; }
  return Response.json({ durum }, { status: durum === 'tamam' ? 200 : 500, headers: { 'Cache-Control': 'no-store' } });
}
