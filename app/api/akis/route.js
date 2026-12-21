import { akisSayfasi } from '@/lib/akis';

export const dynamic = 'force-dynamic';

export function GET(req) {
  const u = new URL(req.url);
  const tur = u.searchParams.get('tur') === 'galeri' ? 'galeri' : 'kesfet';
  return Response.json(akisSayfasi(tur, u.searchParams.get('sayfa')), { headers: { 'Cache-Control': 'no-store' } });
}
