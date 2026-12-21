// Panel girişi: tek yönetici. Şifre özeti DATA_DIR/config.json'da (scripts/sifre.mjs yazar).
// Oturum çerezi imzalıdır (HMAC); şifre değişince anahtar da değişir ve eski oturumlar düşer.
import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import { VERI_KLASORU } from './depo.js';

export const CEREZ = 'gs_oturum';
const SURE = 7 * 24 * 3600; // saniye

export function ayar() {
  try { return JSON.parse(fs.readFileSync(path.join(VERI_KLASORU, 'config.json'), 'utf8')); } catch { return null; }
}

export function sifreDogru(kullanici, sifre) {
  const a = ayar();
  if (!a?.sifre || typeof kullanici !== 'string' || typeof sifre !== 'string') return false;
  const [tur, tuz, ozet] = a.sifre.split('$');
  if (tur !== 'scrypt' || !tuz || !ozet) return false;
  const hesap = crypto.scryptSync(sifre, Buffer.from(tuz, 'hex'), 64);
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

// Giriş denemesi sınırı: IP başına 15 dakikada 6, toplamda 60 hatalı deneme
const denemeler = new Map();
const PENCERE = 15 * 60e3;
const taze = (ip) => {
  const k = (denemeler.get(ip) || []).filter((t) => Date.now() - t < PENCERE);
  if (k.length) denemeler.set(ip, k); else denemeler.delete(ip);
  return k;
};
export function denemeSiniri(ip) {
  return taze(ip).length >= 6 || taze('*').length >= 60;
}
export function hataliDeneme(ip) {
  for (const k of [ip, '*']) denemeler.set(k, [...taze(k), Date.now()]);
}
// Cloudflare arkasında gerçek ziyaretçi IP'si cf-connecting-ip'te; yoksa Caddy'nin eklediği x-forwarded-for
export function istekIp(req) {
  return req.headers.get('cf-connecting-ip') || (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'yerel';
}

export const hata = (mesaj, durum = 400) => Response.json({ hata: mesaj }, { status: durum });

// Panel API'lerinin ortak kapısı: giriş + aynı kaynak
export async function yetkili(req, { degistirir = true } = {}) {
  if (degistirir && !ayniKaynak(req)) return hata('Geçersiz istek kaynağı.', 403);
  if (!(await girisli())) return hata('Oturum kapalı. Tekrar giriş yapın.', 401);
  return null;
}
