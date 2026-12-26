#!/usr/bin/env node
// Panel kullanıcı adı ve şifresini belirler. Şifre ekranda görünmez; DATA_DIR/config.json'a yalnız özeti (scrypt) yazılır.
//   Sunucuda:  docker compose exec app node scripts/sifre.mjs
//   Yerelde:   npm run sifre
// Etkileşimsiz (ör. test): PANEL_KULLANICI=… PANEL_SIFRE=… node scripts/sifre.mjs
// Şifre değişince açık oturumların hepsi kapanır (imza anahtarı yenilenir).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import readline from 'node:readline';

const KLASOR = path.resolve(process.env.DATA_DIR || path.join(process.cwd(), 'data'));

function sor(soru, gizli = false) {
  return new Promise((coz) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    if (gizli) rl._writeToOutput = (s) => { if (s.startsWith(soru)) rl.output.write(soru); };
    rl.question(soru, (c) => { rl.close(); if (gizli) process.stdout.write('\n'); coz(c); });
  });
}

let kullanici = process.env.PANEL_KULLANICI;
let sifre = process.env.PANEL_SIFRE;
if (!kullanici || !sifre) {
  kullanici = (await sor('Panel kullanıcı adı [gokhun]: ')).trim() || 'gokhun';
  console.log('Şifreyi yazın (yazarken ekranda bir şey görünmez, bu normal), sonra Enter.');
  for (let deneme = 1; ; deneme += 1) {
    if (deneme > 3) { console.error('Şifre belirlenemedi, komutu yeniden çalıştırın.'); process.exit(1); }
    const a = await sor('Yeni şifre (en az 10 karakter): ', true);
    const b = await sor('Aynı şifre tekrar: ', true);
    if (a !== b) { console.log('✗ İki şifre aynı değil.'); continue; }
    if ([...a].length < 10) { console.log('✗ En az 10 karakter olmalı.'); continue; }
    sifre = a; break;
  }
}
if ([...sifre].length < 10) { console.error('✗ Şifre en az 10 karakter olmalı.'); process.exit(1); }

const tuz = crypto.randomBytes(16);
const ozet = crypto.scryptSync(sifre, tuz, 64);
fs.mkdirSync(KLASOR, { recursive: true });
const dosya = path.join(KLASOR, 'config.json');
fs.writeFileSync(dosya, JSON.stringify({
  kullanici,
  sifre: `scrypt$${tuz.toString('hex')}$${ozet.toString('hex')}`,
  anahtar: crypto.randomBytes(32).toString('base64url'),
}, null, 1), { mode: 0o600 });
fs.chmodSync(dosya, 0o600);
// Konteynerde root olarak çalışır; uygulama kullanıcısı da okuyabilsin diye dosyayı klasörün sahibine ver
if (process.getuid?.() === 0) { const s = fs.statSync(KLASOR); fs.chownSync(dosya, s.uid, s.gid); }
console.log('✓ Panel şifresi kaydedildi. Giriş adresi: /panel/');
