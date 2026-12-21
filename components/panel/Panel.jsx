'use client';
// Gökhun Hoca'nın paneli: sol menüden bölüm seçilir, değişiklikler bölüm bölüm kaydedilir.
import { useEffect, useMemo, useState } from 'react';
import { Alan, Sira, tasi, cikar, degistir } from './ortak';
import { FotoBolumu, VideoBolumu, GelisimBolumu } from './medya';
import { BlogBolumu } from './blog';

const MENU = [
  ['Medya', [['galeri', 'Fotoğraflar', '/galeri/'], ['videolar', 'Videolar', '/yuzme-videolari/'], ['gelisimler', 'Öğrenci gelişimleri', '/ogrenci-gelisimleri/']]],
  ['Yazılar', [['yazilar', 'Blog', '/blog/']]],
  ['Sayfalar', [['ana', 'Ana sayfa', '/'], ['hizmetler', 'Ders sayfaları', null], ['egitmenler', 'Eğitmenler', '/#egitmenler'], ['seviyeler', 'Seviyeler', '/#seviyeler'], ['sss', 'Sık sorulanlar', '/#sss'], ['kayitAdimlari', 'Kayıt adımları', '/'], ['dersAkisi', 'Ders akışı', '/'], ['havuzlar', 'Havuzlar', '/#havuzlar']]],
  ['Ayarlar', [['site', 'İletişim bilgileri', '/#iletisim']]],
];
const BILGI = Object.fromEntries(MENU.flatMap(([, l]) => l.map(([k, ad, yol]) => [k, { ad, yol }])));
const ACIKLAMA = {
  galeri: 'Sitedeki bütün fotoğraflar. Ana sayfada ilk 8’i, Galeri sayfasında hepsi görünür; Videolar sayfasında videoların arasına da karışır.',
  videolar: 'Kısa ders videoları. Ana sayfadaki şeritte, ders sayfalarında ve Videolar sayfasında görünür. İlki ana sayfadaki küçük video kartında oynar.',
  gelisimler: 'İlk ders ↔ bugün kartları. Ana sayfada ilk 3’ü, Öğrenci gelişimleri sayfasında hepsi görünür.',
  yazilar: 'Yüzme rehberi yazıları. Google’dan gelen ziyaretçilerin çoğu bu yazılardan gelir.',
};

const esit = (a, b) => JSON.stringify(a) === JSON.stringify(b);

function SemaBolumu({ sema, deger, degis, ortam }) {
  const [acik, setAcik] = useState(0);
  if (!sema.liste) {
    return <div className="form">{sema.alanlar.map((a) => <Alan key={a.ad} alan={a} deger={deger[a.ad]} degis={(x) => degis({ ...deger, [a.ad]: x })} ortam={ortam} />)}</div>;
  }
  const L = sema.liste;
  const ekle = () => { degis([...deger, Object.fromEntries(sema.alanlar.map((a) => [a.ad, a.tur === 'liste' || a.tur === 'etiketler' ? [] : '']))]); setAcik(deger.length); };
  return (
    <div className="akordeon">
      {deger.map((o, i) => (
        <section key={i} className={`akordeon__oge${acik === i ? ' acik' : ''}`}>
          <header>
            <button type="button" className="akordeon__bas" onClick={() => setAcik(acik === i ? -1 : i)} aria-expanded={acik === i}>
              <b>{o[L.etiketAlani] || `${L.oge} ${i + 1}`}</b><span aria-hidden="true">{acik === i ? '▲' : '▼'}</span>
            </button>
            {!L.sabit ? <Sira i={i} n={deger.length} tasiFn={(k, d) => { degis(tasi(deger, k, d)); setAcik(k + d); }} sil={(k) => degis(cikar(deger, k))} ad={`${L.oge.toLocaleLowerCase('tr')}yi`} /> : null}
          </header>
          {acik === i ? (
            <div className="form">
              {o.slug ? <p className="ipucu">Sayfa: <a href={`/${o.slug}/`} target="_blank" rel="noopener">/{o.slug}/ ↗</a></p> : null}
              {sema.alanlar.map((a) => <Alan key={a.ad} alan={a} deger={o[a.ad]} degis={(x) => degis(degistir(deger, i, { ...o, [a.ad]: x }))} ortam={ortam} />)}
            </div>
          ) : null}
        </section>
      ))}
      {!L.sabit && (!L.max || deger.length < L.max) ? <button type="button" className="dugme dugme--ikincil" onClick={ekle}>+ {L.oge} ekle</button> : null}
    </div>
  );
}

export default function Panel({ ilk, sema, gruplar }) {
  const [veri, setVeri] = useState(ilk);
  const [bolum, setBolum] = useState('galeri');
  const [taslak, setTaslak] = useState(ilk.galeri);
  const [durum, setDurum] = useState({ tur: '', metin: '' });
  const [kaydediliyor, setKaydediliyor] = useState(false);
  const [menu, setMenu] = useState(false);
  const kirli = useMemo(() => !esit(taslak, veri[bolum]), [taslak, veri, bolum]);

  useEffect(() => {
    const uyar = (e) => { if (kirli) { e.preventDefault(); e.returnValue = ''; } };
    addEventListener('beforeunload', uyar);
    return () => removeEventListener('beforeunload', uyar);
  }, [kirli]);

  const sec = (k) => {
    if (k === bolum) { setMenu(false); return; }
    if (kirli && !confirm('Kaydedilmemiş değişiklikler var. Kaydetmeden çıkılsın mı?')) return;
    setBolum(k); setTaslak(veri[k]); setDurum({ tur: '', metin: '' }); setMenu(false);
    scrollTo({ top: 0 });
  };
  // Bölümler hem değer hem güncelleyici işlev gönderebilir (yüklemeler bitince sıraya eklemek için)
  const degis = (x) => setTaslak((onceki) => (typeof x === 'function' ? x(onceki) : x));

  const kaydet = async () => {
    setKaydediliyor(true); setDurum({ tur: '', metin: '' });
    try {
      const r = await fetch('/api/panel/icerik/', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ bolum, veri: taslak }) });
      const v = await r.json().catch(() => ({}));
      if (r.status === 401) throw new Error('Oturum kapandı. Değişikliklerinizi kaybetmemek için yeni sekmede /panel/ adresinden giriş yapıp burada tekrar Kaydet’e basın.');
      if (!r.ok) throw new Error(v.hata || 'Kaydedilemedi.');
      setVeri((d) => ({ ...d, [bolum]: v.veri }));
      setTaslak(v.veri);
      setDurum({ tur: 'tamam', metin: 'Kaydedildi. Sitede hemen görünür.' });
    } catch (e) {
      setDurum({ tur: 'hata', metin: e.message });
    } finally { setKaydediliyor(false); }
  };

  const cikis = async () => {
    if (kirli && !confirm('Kaydedilmemiş değişiklikler var. Yine de çıkılsın mı?')) return;
    await fetch('/api/panel/cikis/', { method: 'POST' });
    location.reload();
  };

  const ortam = { galeri: veri.galeri, videolar: veri.videolar };
  const b = BILGI[bolum];
  let govde;
  if (bolum === 'galeri') govde = <FotoBolumu deger={taslak} degis={degis} />;
  else if (bolum === 'videolar') govde = <VideoBolumu deger={taslak} degis={degis} galeri={veri.galeri} />;
  else if (bolum === 'gelisimler') govde = <GelisimBolumu deger={taslak} degis={degis} seviyeler={veri.seviyeler} gruplar={gruplar} />;
  else if (bolum === 'yazilar') govde = <BlogBolumu deger={taslak} degis={degis} kategoriler={veri.kategoriler || []} ortam={ortam} />;
  else govde = <SemaBolumu key={bolum} sema={sema[bolum]} deger={taslak} degis={degis} ortam={ortam} />;

  return (
    <div className={`panel${menu ? ' panel--menu' : ''}`}>
      <header className="panel__ust">
        <button type="button" className="panel__menu-dugme" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Bölümler">☰</button>
        <img src="/img/logo-gokhun.jpg" alt="" width="36" height="36" />
        <div className="panel__baslik"><b>Gökhun Swimming</b><small>Site paneli</small></div>
        <a className="dugme dugme--metin" href="/" target="_blank" rel="noopener">Siteyi aç ↗</a>
        <button type="button" className="dugme dugme--metin" onClick={cikis}>Çıkış</button>
      </header>
      <nav className="panel__menu" aria-label="Bölümler">
        {MENU.map(([grup, l]) => (
          <div key={grup}>
            <p>{grup}</p>
            {l.map(([k, ad]) => (
              <button key={k} type="button" aria-current={bolum === k ? 'page' : undefined} onClick={() => sec(k)}>
                {ad}{Array.isArray(veri[k]) ? <small>{veri[k].length}</small> : null}
              </button>
            ))}
          </div>
        ))}
      </nav>
      <main className="panel__icerik">
        <div className="panel__bolum-bas">
          <h1>{sema[bolum]?.baslik || b.ad}</h1>
          <p>{sema[bolum]?.aciklama || ACIKLAMA[bolum]}</p>
          {b.yol ? <a href={b.yol} target="_blank" rel="noopener">Sitede gör ↗</a> : null}
        </div>
        {govde}
      </main>
      <div className={`kaydet-cubugu${kirli || durum.metin ? ' gorunur' : ''}${durum.tur ? ` kaydet-cubugu--${durum.tur}` : ''}`} role="status">
        <span>{durum.metin || (kirli ? 'Kaydedilmemiş değişiklikler var.' : '')}</span>
        {kirli ? (
          <>
            <button type="button" className="dugme dugme--metin" onClick={() => { if (confirm('Değişiklikler geri alınsın mı?')) setTaslak(veri[bolum]); }} disabled={kaydediliyor}>Vazgeç</button>
            <button type="button" className="dugme" onClick={kaydet} disabled={kaydediliyor}>{kaydediliyor ? 'Kaydediliyor…' : 'Kaydet'}</button>
          </>
        ) : durum.tur === 'tamam' && b.yol ? <a className="dugme dugme--ikincil" href={b.yol} target="_blank" rel="noopener">Sitede gör ↗</a> : null}
      </div>
    </div>
  );
}
