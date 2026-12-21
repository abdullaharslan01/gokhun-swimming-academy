'use client';
// Blog yazıları: liste, yeni yazı, düzenleyici (kalın, başlık, liste, link, alıntı), kapak, sık sorulanlar.
import { useEffect, useRef, useState } from 'react';
import { Alan, bugun, cikar, degistir } from './ortak';

const ARACLAR = [
  ['Başlık', () => document.execCommand('formatBlock', false, 'h2')],
  ['Alt başlık', () => document.execCommand('formatBlock', false, 'h3')],
  ['Paragraf', () => document.execCommand('formatBlock', false, 'p')],
  ['K', () => document.execCommand('bold'), 'Kalın'],
  ['E', () => document.execCommand('italic'), 'Eğik'],
  ['• Liste', () => document.execCommand('insertUnorderedList')],
  ['1. Liste', () => document.execCommand('insertOrderedList')],
  ['Alıntı', () => document.execCommand('formatBlock', false, 'blockquote')],
  ['Link', () => {
    const u = prompt('Link adresi (site içi için /blog/… ya da https://…)');
    if (u && /^(https?:\/\/|\/)/.test(u.trim())) document.execCommand('createLink', false, u.trim());
  }],
  ['Linki kaldır', () => document.execCommand('unlink')],
];

function Duzenleyici({ html, degis }) {
  const r = useRef(null);
  const [kaynak, setKaynak] = useState(false);
  useEffect(() => {
    if (r.current && !kaynak) r.current.innerHTML = html || '<p></p>';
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
            onPaste={(e) => { e.preventDefault(); document.execCommand('insertText', false, e.clipboardData.getData('text/plain')); }}
          />
        )}
      <small className="ipucu">Word ya da başka yerden yapıştırdığınız metin düz yazı olarak gelir; biçimi yukarıdaki düğmelerle verin.</small>
    </div>
  );
}

const ALANLAR = {
  kapak: { ad: 'kapak', etiket: 'Kapak fotoğrafı', tur: 'gorsel' },
  sss: { ad: 'sss', etiket: 'Sık sorulanlar (isteğe bağlı; Google’da soru-cevap olarak görünebilir)', tur: 'liste', ekle: true, oge: 'Soru', max: 15, alanlar: [{ ad: 'soru', etiket: 'Soru', tur: 'metin', max: 200 }, { ad: 'cevap', etiket: 'Cevap', tur: 'uzun', max: 1200 }] },
};

function YaziFormu({ y, degis, kategoriler, ortam, kapat, sil }) {
  const a = (ad, x) => degis({ ...y, [ad]: x });
  return (
    <div className="yazi-formu">
      <div className="satir">
        <button type="button" className="dugme dugme--ikincil" onClick={kapat}>← Tüm yazılar</button>
        {y.slug && !y.yeni ? <a className="dugme dugme--metin" href={`/blog/${y.slug}/`} target="_blank" rel="noopener">Sitede gör ↗</a> : null}
      </div>
      <label className="alan">Başlık<input value={y.baslik} maxLength={160} onChange={(e) => a('baslik', e.target.value)} placeholder="Ör. Su korkusu nasıl yenilir?" /></label>
      <div className="iki-sutun">
        <label className="alan">Kategori<input list="kategoriler" value={y.kategori} maxLength={40} onChange={(e) => a('kategori', e.target.value)} /><datalist id="kategoriler">{kategoriler.map((k) => <option key={k} value={k} />)}</datalist></label>
        <label className="alan">Tarih<input type="date" value={y.tarih} onChange={(e) => a('tarih', e.target.value)} /></label>
        <label className="alan">Okuma süresi (dakika)<input type="number" min={1} max={60} value={y.dakika} onChange={(e) => a('dakika', Number(e.target.value))} /></label>
        <label className="alan alan--kutu"><input type="checkbox" checked={!!y.taslak} onChange={(e) => a('taslak', e.target.checked || undefined)} /> Taslak (sitede görünmesin)</label>
      </div>
      <label className="alan">Özet (listede ve Google’da görünen 1-2 cümle)<textarea rows={2} maxLength={400} value={y.ozet} onChange={(e) => a('ozet', e.target.value)} /></label>
      <label className="alan">Kısa cevap (isteğe bağlı; yazının başındaki kutu, yapay zekâ aramaları için)<textarea rows={3} maxLength={800} value={y.cevap} onChange={(e) => a('cevap', e.target.value)} /></label>
      <Alan alan={ALANLAR.kapak} deger={y.kapak} degis={(x) => a('kapak', x)} ortam={ortam} />
      <div className="alan"><span className="alan-baslik">Yazı</span><Duzenleyici key={y.slug || y.gecici} html={y.govde} degis={(x) => a('govde', x)} /></div>
      <Alan alan={ALANLAR.sss} deger={y.sss} degis={(x) => a('sss', x)} ortam={ortam} />
      {y.yeni ? null : (
        <p className="ipucu">Yazının adresi: /blog/{y.slug}/ (Google’da kayıtlı olduğu için değişmez)</p>
      )}
      <button type="button" className="dugme dugme--tehlike" onClick={() => { if (confirm('Bu yazıyı silmek istiyor musunuz? Bu işlem geri alınamaz (kaydettikten sonra).')) sil(); }}>Yazıyı sil</button>
    </div>
  );
}

export function BlogBolumu({ deger, degis, kategoriler, ortam }) {
  const [acik, setAcik] = useState(null);
  const [ara, setAra] = useState('');
  if (acik !== null && deger[acik]) {
    return (
      <YaziFormu
        y={deger[acik]}
        degis={(y) => degis((l) => degistir(l, acik, y))}
        kategoriler={kategoriler}
        ortam={ortam}
        kapat={() => setAcik(null)}
        sil={() => { degis((l) => cikar(l, acik)); setAcik(null); }}
      />
    );
  }
  const yeni = () => {
    degis((l) => [{ gecici: Math.random().toString(36).slice(2), yeni: true, slug: '', baslik: '', kategori: kategoriler[0] || 'Genel', tarih: bugun(), dakika: 5, ozet: '', cevap: '', kapak: '', govde: '<p></p>', sss: [], taslak: true }, ...l]);
    setAcik(0);
  };
  const q = ara.toLocaleLowerCase('tr');
  const liste = deger.map((y, i) => [y, i]).filter(([y]) => !q || `${y.baslik} ${y.kategori}`.toLocaleLowerCase('tr').includes(q));
  return (
    <>
      <div className="arac-cubugu">
        <button type="button" className="dugme" onClick={yeni}>+ Yeni yazı</button>
        <input type="search" value={ara} onChange={(e) => setAra(e.target.value)} placeholder={`${deger.length} yazıda ara…`} aria-label="Yazılarda ara" />
      </div>
      <ul className="yazi-liste">
        {liste.map(([y, i]) => (
          <li key={y.slug || y.gecici}>
            <button type="button" onClick={() => setAcik(i)}>
              <img src={y.kapak || '/img/foto/su-yuzeyi.webp'} alt="" loading="lazy" />
              <span><b>{y.baslik || 'Başlıksız yazı'}</b><small>{[y.kategori, y.tarih, y.taslak ? 'Taslak' : ''].filter(Boolean).join(' · ')}</small></span>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
