// Dosya yükleme: panel dosyayı 20 MB'lık parçalarla sırayla gönderir (?tur=&kimlik=&parca=&boyut=), gövde parçanın kendisidir.
// Parçalar geçici dosyaya eklenir; son parçada dosya denetlenip yerine konur.
// Fotoğraf: telefon yönüne göre döndürülür, konum vb. bilgileri silinir, en çok 2000 px webp + 640 px küçük kopya.
// Video: mp4 / mov / webm olduğu dosyanın ilk baytlarından anlaşılır; konum bilgisi silinir, görüntüye dokunulmaz.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import sharp from 'sharp';
import { YUKLEME_KLASORU } from '@/lib/depo';
import { yetkili, hata } from '@/lib/oturum';
import { PARCA_BOYU } from '@/lib/yardimci';
import { mp4Temizle } from './mp4';

export const dynamic = 'force-dynamic';

const MB = 1024 * 1024;
const SINIR = { gorsel: 30 * MB, video: 400 * MB };
const EK = '.yukleniyor';
const YER_YOK = 'Sunucuda yer kalmadı. Eski videoları silin ya da site yöneticisine haber verin.';
const RESIM_KUTUSU = /^(hei[cxms]|hev[cxms]|mif1|msf1|avi[fs])/; // HEIC/AVIF fotoğraflar da mp4 gibi "ftyp" ile başlar

const suren = new Map(); // kimlik → { iptal, bitti }: aynı dosyanın iki parçası üst üste yazılmasın
const bitenler = new Map(); // kimlik → sonuç: cevabı yolda kaybolan son parça tekrar gelirse

class Red extends Error { constructor(mesaj, durum) { super(mesaj); this.durum = durum; } }
const geciciYol = (kimlik) => path.join(YUKLEME_KLASORU, `.${kimlik}${EK}`);
const boyutu = (yol) => { try { return fs.statSync(yol).size; } catch { return 0; } };
const basOku = (yol) => { const fd = fs.openSync(yol, 'r'); const b = Buffer.alloc(16); fs.readSync(fd, b, 0, 16, 0); fs.closeSync(fd); return b; };

function videoTuru(bas) {
  if (bas.toString('latin1', 4, 8) === 'ftyp' && !RESIM_KUTUSU.test(bas.toString('latin1', 8, 12))) return bas.toString('latin1', 8, 10) === 'qt' ? 'mov' : 'mp4';
  if (bas.readUInt32BE(0) === 0x1a45dfa3) return 'webm';
  throw new Red('Bu dosya video gibi görünmüyor (mp4, mov ya da webm olmalı).', 415);
}

// Yeni yükleme başlarken: 2 saattir dokunulmayan yarım dosyalar silinir, aynı anda en çok 3 yarım yükleme olur
function yerAc(boyut) {
  fs.mkdirSync(YUKLEME_KLASORU, { recursive: true });
  const yarim = [];
  for (const ad of fs.readdirSync(YUKLEME_KLASORU)) {
    if (!ad.endsWith(EK)) continue;
    const yol = path.join(YUKLEME_KLASORU, ad);
    try { yarim.push({ yol, yas: Date.now() - fs.statSync(yol).mtimeMs }); } catch { /* bu arada bitti */ }
  }
  // Sınır dolduysa 10 dakikadır tek bayt gelmeyenler de terk edilmiş sayılır (kapatılan sekme paneli kilitlemesin)
  const omur = yarim.filter((y) => y.yas < 2 * 3600e3).length >= 3 ? 600e3 : 2 * 3600e3;
  const canli = yarim.filter((y) => { if (y.yas < omur) return true; fs.rmSync(y.yol, { force: true }); return false; });
  if (canli.length >= 3) throw new Red('Aynı anda en çok 3 dosya yüklenebilir. Öncekiler bitince tekrar deneyin.', 429);
  const disk = fs.statfsSync(YUKLEME_KLASORU);
  if (disk.bavail * disk.bsize < boyut + 20 * MB) throw new Red(YER_YOK, 507);
}

async function parcaYaz(req, gecici, bas, uzunluk, signal) {
  if (boyutu(gecici) > bas) fs.truncateSync(gecici, bas); // yarıda kalmış önceki denemenin fazlası
  let gelen = 0;
  const say = async function* (kaynak) {
    for await (const p of kaynak) {
      gelen += p.length;
      if (gelen > uzunluk) throw new Red('Dosya beklenenden büyük geldi. Tekrar deneyin.', 413);
      yield p;
    }
  };
  try {
    await pipeline(Readable.fromWeb(req.body), say, fs.createWriteStream(gecici, { flags: 'a' }), { signal });
  } catch (e) {
    if (e instanceof Red || e.code === 'ENOSPC') throw e;
    throw new Red('Yükleme yarıda kesildi.', 408);
  }
  if (gelen !== uzunluk || boyutu(gecici) !== bas + uzunluk) throw new Red('Yükleme yarıda kesildi.', 408);
}

async function bitir(gecici, tur) {
  const ad = crypto.randomBytes(8).toString('hex');
  if (tur === 'video') {
    const uzanti = videoTuru(basOku(gecici));
    const hevc = uzanti !== 'webm' && mp4Temizle(gecici);
    const boyut = boyutu(gecici);
    fs.renameSync(gecici, path.join(/*turbopackIgnore: true*/ YUKLEME_KLASORU, `${ad}.${uzanti}`));
    return { src: `/uploads/${ad}.${uzanti}`, tip: 'video', boyut, hevc: hevc || undefined };
  }
  try {
    const resim = sharp(gecici, { failOn: 'error', limitInputPixels: 120e6 }).rotate();
    const buyuk = await resim.clone().resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 })
      .toFile(path.join(YUKLEME_KLASORU, `${ad}.webp`));
    await resim.clone().resize({ width: 640, height: 640, fit: 'inside', withoutEnlargement: true }).webp({ quality: 74 })
      .toFile(path.join(YUKLEME_KLASORU, `${ad}-k.webp`));
    return { src: `/uploads/${ad}.webp`, kucuk: `/uploads/${ad}-k.webp`, tip: 'foto', gen: buyuk.width, yuk: buyuk.height };
  } catch (e) {
    for (const x of [`${ad}.webp`, `${ad}-k.webp`]) fs.rmSync(path.join(YUKLEME_KLASORU, x), { force: true });
    if (/no space/i.test(e.message)) throw new Red(YER_YOK, 507);
    const bas = basOku(gecici).toString('latin1');
    if (bas.slice(4, 8) === 'ftyp' && RESIM_KUTUSU.test(bas.slice(8))) {
      throw new Red('Bu fotoğraf HEIC biçiminde. JPG olarak kaydedip yükleyin. iPhone’da Ayarlar → Kamera → Biçimler → En Uyumlu seçilirse yeni fotoğraflar JPG çekilir.', 415);
    }
    throw new Red('Bu dosya okunamadı. JPG, PNG ya da WEBP fotoğraf yükleyin.', 415);
  }
}

export async function POST(req) {
  const red = await yetkili(req);
  if (red) return red;
  const p = new URL(req.url).searchParams;
  const tur = p.get('tur') === 'video' ? 'video' : 'gorsel';
  const kimlik = p.get('kimlik') || '';
  const parca = Number(p.get('parca') || NaN);
  const boyut = Number(p.get('boyut') || NaN);
  const bas = parca * PARCA_BOYU;
  if (boyut === 0) return hata('Dosya boş.');
  if (!/^[a-f0-9]{16,40}$/.test(kimlik) || !Number.isInteger(parca) || parca < 0 || !Number.isInteger(boyut) || boyut < 0 || (boyut <= SINIR[tur] && bas >= boyut)) return hata('Geçersiz yükleme isteği.');
  if (boyut > SINIR[tur]) return hata(tur === 'video' ? 'Video en çok 400 MB olabilir.' : 'Fotoğraf en çok 30 MB olabilir.', 413);
  if (!req.body) return hata('Dosya gelmedi.');

  // Aynı dosyanın önceki isteği hâlâ açıksa (kopan bağlantı) onu kes, bitmesini bekle
  while (suren.has(kimlik)) { suren.get(kimlik).iptal.abort(); await suren.get(kimlik).bitti; }
  if (bitenler.has(kimlik)) return Response.json(bitenler.get(kimlik));
  const iptal = new AbortController();
  let birak;
  suren.set(kimlik, { iptal, bitti: new Promise((r) => { birak = r; }) });

  const gecici = geciciYol(kimlik);
  const uzunluk = Math.min(PARCA_BOYU, boyut - bas);
  try {
    const eldeki = boyutu(gecici);
    if (parca === 0 && !fs.existsSync(gecici)) yerAc(boyut);
    else if (eldeki < bas || eldeki > bas + uzunluk) throw new Red('Parçalar sırayla gelmedi. Dosyayı baştan yükleyin.', 409);
    await parcaYaz(req, gecici, bas, uzunluk, iptal.signal);
    if (parca === 0 && tur === 'video') videoTuru(basOku(gecici)); // video olmayan dosyanın gerisi boşuna yüklenmesin
    if (bas + uzunluk < boyut) return Response.json({ tamam: true });
    const sonuc = await bitir(gecici, tur);
    fs.rmSync(gecici, { force: true });
    bitenler.set(kimlik, sonuc);
    setTimeout(() => bitenler.delete(kimlik), 600e3).unref();
    return Response.json(sonuc);
  } catch (e) {
    if (e.durum !== 408 && e.durum !== 409) fs.rmSync(gecici, { force: true }); // yarıda kalan parça yeniden denenebilir
    if (e instanceof Red) return hata(e.message, e.durum);
    if (e.code === 'ENOSPC') return hata(YER_YOK, 507);
    console.error('yükleme', e);
    return hata('Dosya sunucuda kaydedilemedi. Tekrar deneyin; olmazsa site yöneticisine haber verin.', 500);
  } finally {
    suren.delete(kimlik);
    birak();
  }
}

// Vazgeçilen ya da başarısız yüklemenin yarım dosyasını siler
export async function DELETE(req) {
  const red = await yetkili(req);
  if (red) return red;
  const kimlik = new URL(req.url).searchParams.get('kimlik') || '';
  if (!/^[a-f0-9]{16,40}$/.test(kimlik)) return hata('Geçersiz yükleme isteği.');
  if (suren.has(kimlik)) { suren.get(kimlik).iptal.abort(); await suren.get(kimlik).bitti; }
  fs.rmSync(geciciYol(kimlik), { force: true });
  return Response.json({ tamam: true });
}
