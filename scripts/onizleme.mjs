#!/usr/bin/env node
// GitHub Pages önizlemesi: Pages sunucu çalıştıramaz. Derlenmiş uygulamayı geçici olarak başlatır, her sayfanın
// o anki hâlini dist/ klasörüne HTML olarak kaydeder (ilk içerikle, panel olmadan, arama motorlarına kapalı).
//   npm run build && BASE=/gokhun-swimming-academy/ node scripts/onizleme.mjs
// Gerçek site Docker'da çalışır; bu yalnız hocaya gösterilecek demo link içindir.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const KOK = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const DIST = path.join(KOK, 'dist');
const B = (process.env.BASE || '/').replace(/\/?$/, '/');
const PORT = 3990;
const ADRES = `http://127.0.0.1:${PORT}`;

const bosVeri = fs.mkdtempSync(path.join(os.tmpdir(), 'gs-onizleme-'));
const sunucu = spawn(process.execPath, [path.join(KOK, 'node_modules/next/dist/bin/next'), 'start', '-p', String(PORT), '-H', '127.0.0.1'], {
  cwd: KOK, env: { ...process.env, NOINDEX: '1', TEK_SAYFA: '1', DATA_DIR: bosVeri, NEXT_TELEMETRY_DISABLED: '1' }, stdio: ['ignore', 'ignore', 'inherit'],
});
const bitir = (kod) => { sunucu.kill(); fs.rmSync(bosVeri, { recursive: true, force: true }); process.exit(kod); };

async function bekle() {
  for (let i = 0; i < 60; i += 1) {
    try { if ((await fetch(`${ADRES}/robots.txt`)).ok) return; } catch { /* henüz açılmadı */ }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error('Sunucu açılmadı');
}

// Kökten başlayan adresleri alt klasöre taşı; Next'in tarayıcı betiklerini çıkar (sayfalar zaten tam HTML),
// yerine sitenin kendi iki küçük betiğini koy.
const kokAdres = (s) => s.replace(/(\s(?:href|src|poster|data-src|data-poster|action)=")\/(?!\/)/g, `$1${B}`);
function htmlDuzelt(html) {
  let h = html
    .replace(/<script\b[^>]*\bsrc="\/_next\/[^"]*"[^>]*><\/script>/g, '')
    .replace(/<script>\(?self\.__next_f[\s\S]*?<\/script>/g, '')
    .replace(/<link\b[^>]*\bas="script"[^>]*\/?>/g, '')
    .replace(/<script\b[^>]*\bid="_R_"[^>]*>[\s\S]*?<\/script>/g, '');
  h = kokAdres(h);
  return h.replace('</body>', `<script src="${B}js/whatsapp.js" defer></script><script src="${B}js/site.js" defer></script></body>`);
}

async function yaz(yol, icerik) {
  const hedef = path.join(DIST, yol);
  fs.mkdirSync(path.dirname(hedef), { recursive: true });
  fs.writeFileSync(hedef, icerik);
}

try {
  await bekle();
  fs.rmSync(DIST, { recursive: true, force: true });
  fs.cpSync(path.join(KOK, 'public'), DIST, { recursive: true });
  // Derlenmiş CSS: içindeki /img/... adresleri de alt klasöre
  fs.cpSync(path.join(KOK, '.next/static'), path.join(DIST, '_next/static'), { recursive: true });
  for (const f of fs.readdirSync(path.join(DIST, '_next/static'), { recursive: true })) {
    if (!String(f).endsWith('.css')) continue;
    const p = path.join(DIST, '_next/static', f);
    fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(/url\((['"]?)\/(?!\/)/g, `url($1${B}`));
  }

  const sitemap = await (await fetch(`${ADRES}/sitemap.xml`)).text();
  const yollar = new Set([...sitemap.matchAll(/<loc>https?:\/\/[^/]+(\/[^<]*)<\/loc>/g)].map((m) => m[1]));
  let sayi = 0;
  for (const y of yollar) {
    const r = await fetch(ADRES + y);
    if (!r.ok) throw new Error(`${y} → ${r.status}`);
    const html = await r.text();
    // Sitemap'te olmayan ama link verilen sayfalar da kaydedilsin (döngü sonradan eklenenleri de gezer)
    for (const [, l] of html.matchAll(/<a\b[^>]*\shref="(\/(?:[a-z0-9-]+\/)*)[#"]/g)) if (!l.startsWith('/panel/')) yollar.add(l);
    await yaz(path.join(y, 'index.html'), htmlDuzelt(html));
    sayi += 1;
  }
  // Üç parçalı adres: hiçbir rotaya uymadığı için 404 sayfası tam HTML gelir
  const yok = await (await fetch(`${ADRES}/onizleme/yok/sayfa/`)).text();
  if (!yok.includes('<h1')) throw new Error('404 sayfası boş geldi');
  await yaz('404.html', htmlDuzelt(yok));
  for (const d of ['robots.txt', 'llms.txt', 'sitemap.xml']) await yaz(d, await (await fetch(`${ADRES}/${d}`)).text());
  await yaz('.nojekyll', '');
  console.log(`✓ dist/ hazır: ${sayi} sayfa · BASE=${B} · noindex`);
  bitir(0);
} catch (e) {
  console.error('✗', e.message);
  bitir(1);
}
