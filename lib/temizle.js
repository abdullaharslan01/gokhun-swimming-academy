// Panelden gelen metin ve blog HTML'ini temizler. Blog gövdesinde yalnız izinli etiketler ve güvenli linkler kalır.

const IZINLI = new Set(['p', 'h2', 'h3', 'ul', 'ol', 'li', 'strong', 'b', 'em', 'i', 'a', 'blockquote', 'br', 'table', 'thead', 'tbody', 'tr', 'th', 'td']);
const ICERIGIYLE_SIL = new Set(['script', 'style', 'iframe', 'object', 'embed', 'template', 'noscript', 'svg', 'math', 'textarea', 'select']);
const BOS = new Set(['br']);

const kacir = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const nitelikler = (s) => {
  const o = {};
  for (const m of String(s).matchAll(/([a-zA-Z-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/g)) o[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4] ?? '';
  return o;
};
const guvenliHref = (h) => {
  const v = String(h).trim().replace(/&amp;/g, '&');
  if (/^(https?:\/\/|\/(?!\/)|#|mailto:|tel:)/i.test(v) && !/[\s"'<>\\]|javascript:/i.test(v)) return v;
  return null;
};

export function htmlTemizle(girdi = '', sinir = 60000) {
  const s = String(girdi).slice(0, sinir * 2);
  let cikti = '';
  let atla = 0; // içeriğiyle silinen etiketin içindeyiz
  for (const m of s.matchAll(/<!--[\s\S]*?-->|<\/?([a-zA-Z][a-zA-Z0-9]*)([^>]*)>|[^<]+|</g)) {
    const [tam, ad, ek] = m;
    if (tam.startsWith('<!--')) continue;
    if (!ad) { if (!atla) cikti += tam === '<' ? '&lt;' : tam.replace(/>/g, '&gt;'); continue; }
    const etiket = ad.toLowerCase() === 'div' ? 'p' : ad.toLowerCase(); // düzenleyicinin açtığı div'ler paragraf olur
    const kapanis = tam.startsWith('</');
    if (ICERIGIYLE_SIL.has(etiket)) { atla = Math.max(0, atla + (kapanis ? -1 : (/\/\s*>$/.test(tam) ? 0 : 1))); continue; }
    if (atla || !IZINLI.has(etiket)) continue;
    if (kapanis) { if (!BOS.has(etiket)) cikti += `</${etiket}>`; continue; }
    const n = nitelikler(ek);
    let at = '';
    if (etiket === 'a') {
      const h = guvenliHref(n.href || '');
      if (h) at += ` href="${kacir(h)}"`;
      if (h && /^https?:\/\//i.test(h)) at += ' target="_blank" rel="noopener"';
    }
    if (etiket === 'p' && n.class === 'not') at += ' class="not"';
    cikti += `<${etiket}${at}>`;
  }
  return cikti.slice(0, sinir).trim();
}

// Düz metin: etiketler atılır, boşluk kırpılır, uzunluk sınırlanır
export const metin = (s, sinir = 300) => String(s ?? '').replace(/<[^>]*>/g, '').replace(/\u0000/g, '').trim().slice(0, sinir);
export const sayi = (s, alt, ust, varsayilan = alt) => {
  const n = Math.round(Number(s));
  return Number.isFinite(n) ? Math.min(ust, Math.max(alt, n)) : varsayilan;
};
export const guvenliLink = (s, sinir = 500) => {
  const v = metin(s, sinir);
  return v && /^https:\/\/[^\s"'<>]+$/i.test(v) ? v : '';
};
