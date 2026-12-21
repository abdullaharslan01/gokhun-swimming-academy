// Panelden yüklenen dosyalar. Docker'da Caddy bunları doğrudan diskten verir; bu rota geliştirme ve yedek yol.
import fs from 'node:fs';
import path from 'node:path';
import { Readable } from 'node:stream';
import { YUKLEME_KLASORU } from '@/lib/depo';

export const dynamic = 'force-dynamic';

const TUR = { webp: 'image/webp', jpg: 'image/jpeg', png: 'image/png', mp4: 'video/mp4', webm: 'video/webm', mov: 'video/quicktime' };

export async function GET(req, { params }) {
  const { ad } = await params;
  const m = /^[a-z0-9-]{6,80}\.(webp|jpg|png|mp4|webm|mov)$/.exec(ad || '');
  if (!m) return new Response('Bulunamadı', { status: 404 });
  const dosya = path.join(YUKLEME_KLASORU, ad);
  let st;
  try { st = fs.statSync(dosya); } catch { return new Response('Bulunamadı', { status: 404 }); }
  const ortak = { 'Content-Type': TUR[m[1]], 'Accept-Ranges': 'bytes', 'Cache-Control': 'public, max-age=31536000, immutable' };
  const aralik = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get('range') || '');
  if (aralik && (aralik[1] || aralik[2])) {
    let bas = aralik[1] ? Number(aralik[1]) : st.size - Number(aralik[2]);
    let son = aralik[1] && aralik[2] ? Number(aralik[2]) : st.size - 1;
    bas = Math.max(0, bas); son = Math.min(son, st.size - 1);
    if (bas > son) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${st.size}` } });
    return new Response(Readable.toWeb(fs.createReadStream(dosya, { start: bas, end: son })), {
      status: 206, headers: { ...ortak, 'Content-Range': `bytes ${bas}-${son}/${st.size}`, 'Content-Length': String(son - bas + 1) },
    });
  }
  return new Response(Readable.toWeb(fs.createReadStream(dosya)), { headers: { ...ortak, 'Content-Length': String(st.size) } });
}
