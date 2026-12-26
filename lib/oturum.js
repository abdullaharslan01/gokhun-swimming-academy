// Panel girişi: tek yönetici. Şifre özeti DATA_DIR/config.json'da (scripts/sifre.mjs yazar).
// Oturum çerezi imzalıdır (HMAC); şifre değişince anahtar da değişir ve eski oturumlar düşer.
import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { promisify } from 'node:util';
import { cookies } from 'next/headers';
import { VERI_KLASORU } from './depo.js';
import { ipKok } from './yardimci.js';

export const CEREZ = 'gs_oturum';
const SURE = 7 * 24 * 3600; // saniye

export function ayar() {
  try { return JSON.parse(fs.readFileSync(path.join(VERI_KLASORU, 'config.json'), 'utf8')); } catch { return null; }
}

const scrypt = promisify(crypto.scrypt);
export async function sifreDogru(kullanici, sifre) {
  const a = ayar();
  if (!a?.sifre || typeof kullanici !== 'string' || typeof sifre !== 'string') return false;
  const [tur, tuz, ozet] = a.sifre.split('$');
  if (tur !== 'scrypt' || !tuz || !ozet) return false;
  const hesap = await scrypt(sifre, Buffer.from(tuz, 'hex'), 64);
  const beklenen = Buffer.from(ozet, 'hex');
  const kullaniciDogru = crypto.timingSafeEqual(
    crypto.createHash('sha256').update(kullanici).digest(),
    crypto.createHash('sha256').update(String(a.kullanici)).digest(),
  );
  return beklenen.length === hesap.length && crypto.timingSafeEqual(hesap, beklenen) && kullaniciDogru;
}

const imza = (anahtar, metin) => crypto.createHmac('sha256', anahtar).update(metin).digest('base64url');

export function oturumDegeri() {
  const a = ayar();
  const bitis = Math.floor(Date.now() / 1000) + SURE;
  return { deger: `${bitis}.${imza(a.anahtar, `${a.kullanici}.${bitis}`)}`, sure: SURE };
}

export async function girisli() {
  const a = ayar();
  if (!a?.anahtar) return false;
  const c = (await cookies()).get(CEREZ)?.value || '';
  const [bitis, im] = c.split('.');
  if (!bitis || !im || Number(bitis) < Date.now() / 1000) return false;
  const beklenen = Buffer.from(imza(a.anahtar, `${a.kullanici}.${bitis}`));
  const gelen = Buffer.from(im);
  return beklenen.length === gelen.length && crypto.timingSafeEqual(beklenen, gelen);
}

// Panelin değiştiren isteklerinde başka siteden gelen istekleri reddet (çerez ayrıca SameSite=Strict)
export function ayniKaynak(req) {
  const origin = req.headers.get('origin');
  if (!origin) return false;
  const host = req.headers.get('x-forwarded-host') || req.headers.get('host');
  try { return new URL(origin).host === host; } catch { return false; }
}

// Giriş denemesi sınırı: IP başına 15 dakikada 6. Genel bir sınır yok: yoksa herkes hocayı panelden kilitleyebilir.
const denemeler = new Map();
const PENCERE = 15 * 60e3;
const taze = (ip) => (denemeler.get(ip) || []).filter((t) => Date.now() - t < PENCERE);
export const denemeSiniri = (ip) => taze(ip).length >= 6;
export function denemeSay(ip) {
  const k = [...taze(ip), Date.now()];
  denemeler.delete(ip); // sona taşınsın: baştakiler en eskiler
  denemeler.set(ip, k);
  if (denemeler.size > 5000) denemeler.delete(denemeler.keys().next().value);
}
export const denemeSil = (ip) => denemeler.delete(ip);

// Şifre özeti hesabı ağırdır: aynı anda en çok 2. Yer yoksa ~3 saniye bekler, yine yoksa false döner.
let hesaplanan = 0;
export async function sifreSirasi() {
  for (let i = 0; hesaplanan >= 2; i += 1) {
    if (i >= 30) return false;
    await new Promise((r) => setTimeout(r, 100));
  }
  hesaplanan += 1;
  return true;
}
export const sifreSirasiBirak = () => { hesaplanan -= 1; };

// Ziyaretçi IP'sini yalnız Caddy bildirir (docker/caddy/Caddyfile). IPv6'da bir ev/hat bütün /64'ü kullanır: ilk dört parça.
export function istekIp(req) {
  return ipKok(req.headers.get('x-gercek-ip') || 'yerel');
}

export const hata = (mesaj, durum = 400) => Response.json({ hata: mesaj }, { status: durum });

// Panel API'lerinin ortak kapısı: giriş + aynı kaynak
export async function yetkili(req, { degistirir = true } = {}) {
  if (degistirir && !ayniKaynak(req)) return hata('Geçersiz istek kaynağı.', 403);
  if (!(await girisli())) return hata('Oturum kapalı. Tekrar giriş yapın.', 401);
  return null;
}
