// Dosya yükleme: gövde doğrudan dosyanın kendisi (form değil), diske akarak yazılır.
// Fotoğraf: telefon yönüne göre döndürülür, konum vb. bilgileri silinir, en çok 2000 px webp + 640 px küçük kopya.
// Video: mp4 / mov / webm olduğu dosyanın ilk baytlarından anlaşılır, olduğu gibi saklanır.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { Readable, Transform } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import sharp from 'sharp';
import { YUKLEME_KLASORU } from '@/lib/depo';
import { yetkili, hata } from '@/lib/oturum';

export const dynamic = 'force-dynamic';
export const maxDuration = 300;

const SINIR = { gorsel: 30 * 1024 * 1024, video: 400 * 1024 * 1024 };

function videoTuru(bas) {
  if (bas.length >= 12 && bas.toString('latin1', 4, 8) === 'ftyp') return bas.toString('latin1', 8, 10) === 'qt' ? 'mov' : 'mp4';
  if (bas.length >= 4 && bas.readUInt32BE(0) === 0x1a45dfa3) return 'webm';
  return null;
}

export async function POST(req) {
  const red = await yetkili(req);
  if (red) return red;
  const tur = new URL(req.url).searchParams.get('tur') === 'video' ? 'video' : 'gorsel';
  const boy = Number(req.headers.get('content-length') || 0);
  if (boy > SINIR[tur]) return hata(tur === 'video' ? 'Video en çok 400 MB olabilir.' : 'Fotoğraf en çok 30 MB olabilir.', 413);
  if (!req.body) return hata('Dosya gelmedi.');

  fs.mkdirSync(YUKLEME_KLASORU, { recursive: true });
  const ad = crypto.randomBytes(8).toString('hex');
  const gecici = path.join(YUKLEME_KLASORU, `.${ad}.yukleniyor`);
  let toplam = 0;
  const say = new Transform({
    transform(parca, _, cb) {
      toplam += parca.length;
      if (toplam > SINIR[tur]) cb(new Error('buyuk')); else cb(null, parca);
    },
  });
  try {
    await pipeline(Readable.fromWeb(req.body), say, fs.createWriteStream(gecici));
  } catch (e) {
    fs.rmSync(gecici, { force: true });
    return hata(e.message === 'buyuk' ? 'Dosya çok büyük.' : 'Yükleme yarıda kesildi.', e.message === 'buyuk' ? 413 : 400);
  }
  if (!toplam) { fs.rmSync(gecici, { force: true }); return hata('Dosya boş.'); }

  try {
    if (tur === 'video') {
      const fd = fs.openSync(gecici, 'r'); const bas = Buffer.alloc(16); fs.readSync(fd, bas, 0, 16, 0); fs.closeSync(fd);
      const uzanti = videoTuru(bas);
      if (!uzanti) throw new Error('Bu dosya video gibi görünmüyor (mp4, mov ya da webm olmalı).');
      fs.renameSync(gecici, path.join(/*turbopackIgnore: true*/ YUKLEME_KLASORU, `${ad}.${uzanti}`));
      return Response.json({ src: `/uploads/${ad}.${uzanti}`, tip: 'video', boyut: toplam });
    }
    const resim = sharp(gecici, { failOn: 'error', limitInputPixels: 120e6 }).rotate();
    const buyuk = await resim.clone().resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 })
      .toFile(path.join(YUKLEME_KLASORU, `${ad}.webp`));
    await resim.clone().resize({ width: 640, height: 640, fit: 'inside', withoutEnlargement: true }).webp({ quality: 74 })
      .toFile(path.join(YUKLEME_KLASORU, `${ad}-k.webp`));
    return Response.json({ src: `/uploads/${ad}.webp`, kucuk: `/uploads/${ad}-k.webp`, tip: 'foto', gen: buyuk.width, yuk: buyuk.height });
  } catch (e) {
    for (const x of [`${ad}.webp`, `${ad}-k.webp`]) fs.rmSync(path.join(YUKLEME_KLASORU, x), { force: true });
    return hata(e.message?.startsWith('Bu dosya') ? e.message : 'Bu dosya okunamadı. JPG, PNG ya da WEBP fotoğraf yükleyin.', 415);
  } finally {
    fs.rmSync(gecici, { force: true });
  }
}
