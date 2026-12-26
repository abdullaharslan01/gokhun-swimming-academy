// Tek IP'den gelen istek yağmurunu sayfa üretilmeden keser: IP başına 10 saniyede 100 sayfa/API isteği.
// Yalnız Caddy'nin eklediği X-Gercek-IP varken çalışır (yerelde ve demo üretiminde kapalı).
import { NextResponse } from 'next/server';
import { ipKok } from './lib/yardimci.js';

const PENCERE = 10e3;
const SINIR = 100;
const sayac = new Map();
let baslangic = 0;
// Docker ağ geçidi gibi iç adresler herkesin ortak adresi olabilir; onları sayma
const IC_AG = /^(10\.|127\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|f[cd]|::1$)/;

export function proxy(req) {
  const adres = req.headers.get('x-gercek-ip');
  if (!adres || IC_AG.test(adres)) return NextResponse.next();
  const ip = ipKok(adres);
  const simdi = Date.now();
  if (simdi - baslangic > PENCERE || sayac.size > 10000) { sayac.clear(); baslangic = simdi; }
  const n = (sayac.get(ip) || 0) + 1;
  sayac.set(ip, n);
  if (n <= SINIR) return NextResponse.next();
  return new Response('Çok hızlı istek geldi. Birkaç saniye sonra yeniden deneyin.', {
    status: 429, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Retry-After': '10', 'Cache-Control': 'no-store' },
  });
}

// Durağan dosyalar, yüklemeler (gövdesi büyük) ve sağlık kontrolü bu kapıdan hiç geçmez
export const config = { matcher: '/((?!_next/|img/|video/|fonts/|js/|uploads/|api/panel/yukle|api/saglik).*)' };
