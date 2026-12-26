// mp4/mov dosyasındaki konum, cihaz vb. bilgileri yerinde siler: moov ve trak içindeki udta/meta kutularının adı
// "free" yapılır, içi sıfırlanır. Boyutlar değişmediği için görüntü ve ses verisine dokunulmaz.
import fs from 'node:fs';

const SIL = new Set(['udta', 'meta', 'uuid']);
const SIFIR = Buffer.alloc(1024 * 1024);

// Videoda HEVC varsa true döner (bazı telefon ve bilgisayarlar açamaz)
export function mp4Temizle(yol) {
  const fd = fs.openSync(yol, 'r+');
  let kalan = 100000; // bozuk dosyada sonsuza gitmesin
  let hevc = false;
  const gez = (bas, son) => {
    const b = Buffer.alloc(16);
    let yer = bas;
    while (yer + 8 <= son && kalan > 0) {
      kalan -= 1;
      if (fs.readSync(fd, b, 0, 16, yer) < 8) return;
      const tur = b.toString('latin1', 4, 8);
      let boy = b.readUInt32BE(0);
      let baslik = 8;
      if (boy === 1) { boy = Number(b.readBigUInt64BE(8)); baslik = 16; } else if (boy === 0) boy = son - yer; // 0: dosyanın sonuna kadar
      if (boy < baslik || boy > son - yer) return; // bozuk kutu
      if (SIL.has(tur)) {
        fs.writeSync(fd, 'free', yer + 4, 'latin1');
        for (let p = yer + baslik; p < yer + boy; p += SIFIR.length) fs.writeSync(fd, SIFIR, 0, Math.min(SIFIR.length, yer + boy - p), p);
      } else if (tur === 'moov') {
        const m = Buffer.alloc(Math.min(boy, 16 * 1024 * 1024));
        fs.readSync(fd, m, 0, m.length, yer);
        hevc ||= m.includes('hvc1') || m.includes('hev1');
        gez(yer + baslik, yer + boy);
      } else if (tur === 'trak') gez(yer + baslik, yer + boy);
      yer += boy;
    }
  };
  try { gez(0, fs.fstatSync(fd).size); } finally { fs.closeSync(fd); }
  return hevc;
}
