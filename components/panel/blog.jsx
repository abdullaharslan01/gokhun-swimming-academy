'use client';
// Blog yazıları: liste, yeni yazı, düzenleyici (kalın, başlık, liste, link, alıntı), kapak, sık sorulanlar.
import { useEffect, useRef, useState } from 'react';
import { SSS_ALANLARI } from '@/lib/sema';
import { bugunTR, tarihYaz, yayinda } from '@/lib/yardimci';
import { Alan, uygula, yeniId } from './ortak';

const kacir = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function linkEkle() {
  let u = (prompt('Link adresi (site içi için /blog/… ya da https://…)') || '').trim();
  if (!u) return;
  if (/^[\w-]+(\.[\w-]+)+([/?#]|$)/.test(u)) u = `https://${u}`;
  if (!/^(https?:\/\/|\/(?!\/)|mailto:|tel:)[^\s"'<>]+$/i.test(u)) { alert('Bu link anlaşılamadı. https:// ile başlayan adresi ya da site içi için /blog/… yazın.'); return; }
  if (getSelection().isCollapsed) document.execCommand('insertHTML', false, `<a href="${kacir(u)}">${kacir(u)}</a>`);
  else document.execCommand('createLink', false, u);
}

// Yapıştırılan metin düz yazı olur; boş satırlar paragrafları ayırır
function yapistir(e) {
  e.preventDefault();
  const metin = e.clipboardData.getData('text/plain').replace(/\r\n?/g, '\n').trim();
  if (!metin.includes('\n')) { document.execCommand('insertText', false, metin); return; }
  document.execCommand('insertHTML', false, metin.split(/\n\s*\n/).map((p) => `<p>${kacir(p.trim()).replace(/\n/g, '<br>')}</p>`).join(''));
}

const ARACLAR = [
  ['Başlık', () => document.execCommand('formatBlock', false, 'h2')],
  ['Alt başlık', () => document.execCommand('formatBlock', false, 'h3')],
  ['Paragraf', () => document.execCommand('formatBlock', false, 'p')],
  ['K', () => document.execCommand('bold'), 'Kalın'],
  ['E', () => document.execCommand('italic'), 'Eğik'],
  ['• Liste', () => document.execCommand('insertUnorderedList')],
  ['1. Liste', () => document.execCommand('insertOrderedList')],
  ['Alıntı', () => document.execCommand('formatBlock', false, 'blockquote')],
  ['Link', linkEkle],
  ['Linki kaldır', () => document.execCommand('unlink')],
];

function Duzenleyici({ html, degis }) {
  const r = useRef(null);
  const [kaynak, setKaynak] = useState(false);
  useEffect(() => {
    if (r.current && !kaynak) r.current.innerHTML = html || '<p><br></p>';
    try { document.execCommand('defaultParagraphSeparator', false, 'p'); } catch { /* eski tarayıcı */ }
  }, [kaynak]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="duzenleyici">
      <div className="duzenleyici__araclar" role="toolbar" aria-label="Biçim">
        {!kaynak && ARACLAR.map(([ad, is, baslik]) => (
          <button key={ad} type="button" title={baslik || ad} onMouseDown={(e) => e.preventDefault()} onClick={() => { r.current?.focus(); is(); degis(r.current.innerHTML); }}>{ad}</button>
        ))}
        <button type="button" className="sag" onClick={() => setKaynak(!kaynak)}>{kaynak ? 'Görsel düzenleyici' : 'HTML'}</button>
      </div>
      {kaynak
        ? <textarea className="duzenleyici__kaynak" value={html} rows={18} onChange={(e) => degis(e.target.value)} />
        : (
          <div
            ref={r}
            className="duzenleyici__alan yazi__govde"
            contentEditable
            suppressContentEditableWarning
            onInput={(e) => degis(e.currentTarget.innerHTML)}
            onPaste={yapistir}
          />
        )}
      <small className="ipucu">Word ya da başka yerden yapıştırdığınız metin düz yazı olarak gelir; biçimi yukarıdaki düğmelerle verin.</small>
    </div>
  );
}

const ALANLAR = {
  kapak: { ad: 'kapak', etiket: 'Kapak fotoğrafı', tur: 'gorsel' },
  sss: { ad: 'sss', etiket: 'Sık sorulanlar (isteğe bağlı; Google’da soru-cevap olarak görünebilir)', tur: 'liste', ekle: true, oge: 'Soru', max: 15, alanlar: SSS_ALANLARI },
};

function YaziFormu({ y, kayitli, kimlik, degis, kategoriler, ortam, kapat, sil }) {
  const a = (ad, x) => degis((o) => ({ ...o, [ad]: uygula(x, o[ad]) }));
  return (
    <div className="yazi-formu">
      <div className="satir">
        <button type="button" className="dugme dugme--ikincil" onClick={kapat}>← Tüm yazılar</button>
        {kayitli && yayinda(kayitli) ? <a className="dugme dugme--metin" href={`/blog/${y.slug}/`} target="_blank" rel="noopener">Sitede gör ↗</a> : null}
      </div>
      <label className="alan">Başlık<input value={y.baslik} maxLength={160} onChange={(e) => a('baslik', e.target.value)} placeholder="Ör. Su korkusu nasıl yenilir?" /></label>
      <div className="iki-sutun">
        <label className="alan">Kategori<input list="kategoriler" value={y.kategori} maxLength={40} onChange={(e) => a('kategori', e.target.value)} /><datalist id="kategoriler">{kategoriler.map((k) => <option key={k} value={k} />)}</datalist></label>
        <label className="alan">Tarih<input type="date" value={y.tarih} onChange={(e) => a('tarih', e.target.value)} /></label>
        <label className="alan alan--kutu"><input type="checkbox" checked={!!y.taslak} onChange={(e) => a('taslak', e.target.checked || undefined)} /> Taslak (sitede görünmesin)</label>
      </div>
      {!yayinda(y) ? <p className="bilgi">{y.taslak ? 'Bu yazı taslak: kaydedilir ama sitede görünmez. Yayımlamak için “Taslak” işaretini kaldırıp kaydedin.' : `Planlandı: yazı ${tarihYaz(y.tarih)} tarihinde kendiliğinden yayımlanacak.`}</p> : null}
      <label className="alan">Özet (listede ve Google’da görünen 1-2 cümle)<textarea rows={2} maxLength={400} value={y.ozet} onChange={(e) => a('ozet', e.target.value)} /></label>
      <label className="alan">Kısa cevap (isteğe bağlı; yazının başındaki kutu, yapay zekâ aramaları için)<textarea rows={3} maxLength={800} value={y.cevap} onChange={(e) => a('cevap', e.target.value)} /></label>
      <Alan alan={ALANLAR.kapak} deger={y.kapak} degis={(x) => a('kapak', x)} ortam={ortam} />
      <div className="alan"><span className="alan-baslik">Yazı</span><Duzenleyici key={kimlik} html={y.govde} degis={(x) => a('govde', x)} /></div>
      <Alan alan={ALANLAR.sss} deger={y.sss} degis={(x) => a('sss', x)} ortam={ortam} />
      {y.slug ? <p className="ipucu">Yazının adresi: /blog/{y.slug}/ (Google’da kayıtlı olduğu için değişmez)</p> : null}
      <button type="button" className="dugme dugme--tehlike" onClick={() => { if (confirm('Bu yazıyı silmek istiyor musunuz? Bu işlem geri alınamaz (kaydettikten sonra).')) sil(); }}>Yazıyı sil</button>
    </div>
  );
}

// kimlikler: yeni yazı ilk kayıtta adres (slug) alınca da aynı yazı açık kalsın diye { slug: gecici }
export function BlogBolumu({ deger, kayitlilar, kimlikler, degis, kategoriler, ortam }) {
  const [acik, setAcik] = useState(null);
  const [ara, setAra] = useState('');
  const kimlik = (y) => y.gecici || kimlikler[y.slug] || y.slug;
  const y = deger.find((o) => kimlik(o) === acik);
  if (y) {
    return (
      <YaziFormu
        y={y}
        kimlik={acik}
        kayitli={kayitlilar.find((o) => o.slug === y.slug)}
        degis={(f) => degis((l) => l.map((o) => (kimlik(o) === acik ? f(o) : o)))}
        kategoriler={kategoriler}
        ortam={ortam}
        kapat={() => setAcik(null)}
        sil={() => { degis((l) => l.filter((o) => kimlik(o) !== acik)); setAcik(null); }}
      />
    );
  }
  const yeni = () => {
    const gecici = yeniId();
    degis((l) => [{ gecici, slug: '', baslik: '', kategori: kategoriler[0] || 'Genel', tarih: bugunTR(), ozet: '', cevap: '', kapak: '', govde: '', sss: [], taslak: true }, ...l]);
    setAcik(gecici);
  };
  const q = ara.toLocaleLowerCase('tr');
  const liste = deger.filter((o) => !q || `${o.baslik} ${o.kategori}`.toLocaleLowerCase('tr').includes(q));
  return (
    <>
      <div className="arac-cubugu">
        <button type="button" className="dugme" onClick={yeni}>+ Yeni yazı</button>
        <input type="search" value={ara} onChange={(e) => setAra(e.target.value)} placeholder={`${deger.length} yazıda ara…`} aria-label="Yazılarda ara" />
      </div>
      <ul className="yazi-liste">
        {liste.map((o) => (
          <li key={kimlik(o)}>
            <button type="button" onClick={() => setAcik(kimlik(o))}>
              <img src={o.kapak || '/img/foto/su-yuzeyi.webp'} alt="" loading="lazy" />
              <span><b>{o.baslik || 'Başlıksız yazı'}</b><small>{[o.kategori, tarihYaz(o.tarih), o.taslak ? 'Taslak' : !yayinda(o) ? 'Planlandı' : ''].filter(Boolean).join(' · ')}</small></span>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
