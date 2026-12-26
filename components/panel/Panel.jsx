'use client';
// Gökhun Hoca'nın paneli: sol menüden bölüm seçilir, değişiklikler bölüm bölüm kaydedilir.
import { useEffect, useRef, useState } from 'react';
import { tarihYaz, yayinda } from '@/lib/yardimci';
import { Alan, Sira, tasi, cikar, degistir, uygula, yuklemeSuruyor, NEYI } from './ortak';
import { FotoBolumu, VideoBolumu, GelisimBolumu, useYukleyici } from './medya';
import { BlogBolumu } from './blog';

const MENU = [
  ['Medya', [['galeri', 'Fotoğraflar', '/galeri/'], ['videolar', 'Videolar', '/yuzme-videolari/'], ['gelisimler', 'Öğrenci gelişimleri', '/ogrenci-gelisimleri/']]],
  ['Yazılar', [['yazilar', 'Blog', '/blog/']]],
  ['Sayfalar', [['ana', 'Ana sayfa', '/'], ['hizmetler', 'Ders sayfaları', null], ['eryaman', 'Eryaman sayfası', '/eryaman-yuzme-kursu/'], ['egitmenler', 'Eğitmenler', '/#egitmenler'], ['seviyeler', 'Seviyeler', '/#seviyeler'], ['sss', 'Sık sorulanlar', '/#sss'], ['kayitAdimlari', 'Kayıt adımları', '/'], ['dersAkisi', 'Ders akışı', '/'], ['havuzlar', 'Havuzlar', '/#havuzlar']]],
  ['Ayarlar', [['site', 'İletişim bilgileri', '/#iletisim']]],
];
const BILGI = Object.fromEntries(MENU.flatMap(([, l]) => l.map(([k, ad, yol]) => [k, { ad, yol }])));
const ACIKLAMA = {
  galeri: 'Sitedeki bütün fotoğraflar. Ana sayfada ilk 8’i, Galeri sayfasında hepsi görünür; Videolar sayfasında videoların arasına da karışır. Kendi fotoğraflarınızı yükleyince örnek olanları silin.',
  videolar: 'Kısa ders videoları. Ana sayfadaki şeritte, ders sayfalarında ve Videolar sayfasında görünür. İlki ana sayfadaki küçük video kartında oynar. Kendi videolarınızı yükleyince örnek olanları silin.',
  gelisimler: 'İlk ders ↔ bugün kartları. Ana sayfada ilk 3’ü, Öğrenci gelişimleri sayfasında hepsi görünür.',
  yazilar: 'Yüzme rehberi yazıları. Google’dan gelen ziyaretçilerin çoğu bu yazılardan gelir.',
};

const esit = (a, b) => a === b || JSON.stringify(a) === JSON.stringify(b);

// Kayıttan sonra ne olduğunu doğru söyle: taslak ve ileri tarihli yazılar sitede hemen görünmez
function kayitNotu(k, eski, yeni) {
  if (k === 'yazilar') {
    const oz = (y) => JSON.stringify({ ...y, dakika: undefined });
    const eskiler = new Set(eski.map(oz));
    const degisen = yeni.filter((y) => !eskiler.has(oz(y)));
    if (degisen.length && degisen.every((y) => y.taslak)) return { metin: 'Taslak olarak kaydedildi, sitede görünmüyor.' };
    if (degisen.length && !degisen.some(yayinda)) {
      const p = degisen.find((y) => !y.taslak);
      return { metin: `Kaydedildi. ${tarihYaz(p.tarih)} tarihinde yayımlanacak.` };
    }
  }
  return { metin: 'Kaydedildi. Sitede hemen görünür.', yol: BILGI[k].yol };
}

function SemaBolumu({ sema, deger, degis, ortam }) {
  const [acik, setAcik] = useState(0);
  if (!sema.liste) {
    return <div className="form">{sema.alanlar.map((a) => <Alan key={a.ad} alan={a} deger={deger[a.ad]} degis={(x) => degis((d) => ({ ...d, [a.ad]: uygula(x, d[a.ad]) }))} ortam={ortam} />)}</div>;
  }
  const L = sema.liste;
  const ekle = () => { degis((l) => [...l, Object.fromEntries(sema.alanlar.map((a) => [a.ad, a.tur === 'liste' || a.tur === 'etiketler' ? [] : '']))]); setAcik(deger.length); };
  return (
    <div className="akordeon">
      {deger.map((o, i) => (
        <section key={i} className={`akordeon__oge${acik === i ? ' acik' : ''}`}>
          <header>
            <button type="button" className="akordeon__bas" onClick={() => setAcik(acik === i ? -1 : i)} aria-expanded={acik === i}>
              <b>{o[L.etiketAlani] || `${L.oge} ${i + 1}`}</b><span aria-hidden="true">{acik === i ? '▲' : '▼'}</span>
            </button>
            {!L.sabit ? <Sira i={i} n={deger.length} tasiFn={(k, d) => { degis((l) => tasi(l, k, d)); setAcik(k + d); }} sil={(k) => degis((l) => cikar(l, k))} ad={NEYI[L.oge]} /> : null}
          </header>
          {acik === i ? (
            <div className="form">
              {o.slug ? <p className="ipucu">Sayfa: <a href={`/${o.slug}/`} target="_blank" rel="noopener">/{o.slug}/ ↗</a></p> : null}
              {sema.alanlar.map((a) => <Alan key={a.ad} alan={a} deger={o[a.ad]} degis={(x) => degis((l) => degistir(l, i, { ...l[i], [a.ad]: uygula(x, l[i][a.ad]) }))} ortam={ortam} />)}
            </div>
          ) : null}
        </section>
      ))}
      {!L.sabit && (!L.max || deger.length < L.max) ? <button type="button" className="dugme dugme--ikincil" onClick={ekle}>+ {L.oge} ekle</button> : null}
    </div>
  );
}

export default function Panel({ ilk, sema, gruplar }) {
  const [veri, setVeri] = useState(ilk); // sunucudaki son hâl
  const [taslaklar, setTaslaklar] = useState(ilk); // bölüm bölüm düzenlenen hâl; bölüm değişince kaybolmaz
  const [bolum, setBolum] = useState('galeri');
  const [surum, setSurum] = useState(0); // Vazgeç'te artar, form baştan çizilir
  const [durum, setDurum] = useState({ tur: '', metin: '' });
  const [kaydediliyor, setKaydediliyor] = useState(false);
  const [menu, setMenu] = useState(false);
  const kimlikler = useRef({});
  const cikiliyor = useRef(false);
  const cevapsiz = useRef({}); // sunucuya varıp varmadığı bilinmeyen kayıtlar
  const yukleyici = useYukleyici();
  const taslak = taslaklar[bolum];
  const kirliler = Object.keys(BILGI).filter((k) => !esit(taslaklar[k], veri[k]));
  const kirli = kirliler.includes(bolum);
  const baskaKirli = kirliler.find((k) => k !== bolum);
  const acikIs = kirliler.length > 0 || yukleyici.suruyor;

  useEffect(() => {
    const uyar = (e) => { if (!cikiliyor.current && (acikIs || yuklemeSuruyor())) { e.preventDefault(); e.returnValue = ''; } };
    addEventListener('beforeunload', uyar);
    return () => removeEventListener('beforeunload', uyar);
  }, [acikIs]);

  const sec = (k) => {
    setMenu(false);
    if (k === bolum) return;
    setBolum(k); setDurum({ tur: '', metin: '' });
    scrollTo({ top: 0 });
  };
  // Bölüme bağlı: yükleme biterken başka bölüm açıksa da sonuç kendi bölümüne yazılır
  const degis = (x) => setTaslaklar((t) => ({ ...t, [bolum]: uygula(x, t[bolum]) }));
  const geriAl = (k, son) => { setTaslaklar((t) => ({ ...t, [k]: son })); setSurum((n) => n + 1); setDurum({ tur: '', metin: '' }); };

  const kaydet = async () => {
    const k = bolum;
    const gonderilen = taslak;
    setKaydediliyor(true); setDurum({ tur: '', metin: '' });
    try {
      const r = await fetch('/api/panel/icerik/', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ bolum: k, veri: gonderilen, temel: veri[k], cevapsiz: cevapsiz.current[k] }) })
        .catch(() => { cevapsiz.current[k] = gonderilen; throw new Error('Bağlantı kurulamadı. İnternetinizi kontrol edip tekrar Kaydet’e basın; yazdıklarınız duruyor.'); });
      const v = await r.json().catch(() => ({}));
      if (r.status === 401) throw new Error('Oturum kapandı. Değişikliklerinizi kaybetmemek için yeni sekmede /panel/ adresinden giriş yapıp burada tekrar Kaydet’e basın.');
      if (r.status === 409) throw Object.assign(new Error(`${v.hata} Güncel hâli getirince buradakiler silinir; gerekiyorsa önce yazdıklarınızı kopyalayın.`), { cakisma: k });
      if (!r.ok) throw new Error(v.hata || `Kaydedilemedi (hata ${r.status}). Biraz sonra tekrar deneyin.`);
      if (k === 'yazilar') {
        // Yeni yazıların aldığı adresleri eşle: açık düzenleyici kapanmasın, bu arada yazılanlar da aynı yazıya gitsin
        const vardi = new Set(gonderilen.map((y) => y.slug));
        const adresler = v.veri.filter((y) => !vardi.has(y.slug)).map((y) => y.slug);
        gonderilen.filter((y) => !y.slug && y.baslik.trim()).forEach((y, i) => { kimlikler.current[adresler[i]] = y.gecici; });
      }
      const adresli = (l) => (k !== 'yazilar' ? l : l.map((y) => {
        const slug = !y.slug && Object.keys(kimlikler.current).find((s) => kimlikler.current[s] === y.gecici);
        return slug ? { ...y, slug } : y;
      }));
      delete cevapsiz.current[k];
      setVeri((d) => ({ ...d, [k]: v.veri }));
      // Kaydedilirken yazmaya devam edildiyse taslak korunur, çubuk açık kalır
      setTaslaklar((t) => ({ ...t, [k]: t[k] === gonderilen ? v.veri : adresli(t[k]) }));
      setDurum({ tur: 'tamam', bolum: k, ...kayitNotu(k, veri[k], v.veri) });
    } catch (e) {
      setDurum({ tur: 'hata', bolum: k, metin: e.message, cakisma: e.cakisma });
    } finally { setKaydediliyor(false); }
  };

  const guncelGetir = async (k) => {
    try {
      const r = await fetch('/api/panel/icerik/');
      if (!r.ok) throw new Error();
      const v = await r.json();
      setVeri((d) => ({ ...d, [k]: v[k] }));
      geriAl(k, v[k]);
    } catch { alert('Güncel hâli alınamadı. Bağlantınızı kontrol edip tekrar deneyin.'); }
  };

  const cikis = async () => {
    if ((acikIs || yuklemeSuruyor()) && !confirm('Kaydedilmemiş değişiklikler ya da süren yükleme var. Yine de çıkılsın mı?')) return;
    try { await fetch('/api/panel/cikis/', { method: 'POST' }); } catch { alert('Çıkış yapılamadı. Bağlantınızı kontrol edip tekrar deneyin.'); return; }
    cikiliyor.current = true;
    location.reload();
  };

  const ortam = { galeri: veri.galeri, videolar: veri.videolar };
  const b = BILGI[bolum];
  const anahtar = `${bolum}-${surum}`;
  let govde;
  if (bolum === 'galeri') govde = <FotoBolumu key={anahtar} deger={taslak} degis={degis} yukleyici={yukleyici} />;
  else if (bolum === 'videolar') govde = <VideoBolumu key={anahtar} deger={taslak} degis={degis} galeri={veri.galeri} yukleyici={yukleyici} />;
  else if (bolum === 'gelisimler') govde = <GelisimBolumu key={anahtar} deger={taslak} degis={degis} seviyeler={veri.seviyeler} gruplar={gruplar} yukleyici={yukleyici} />;
  else if (bolum === 'yazilar') govde = <BlogBolumu key={anahtar} deger={taslak} kayitlilar={veri.yazilar} kimlikler={kimlikler.current} degis={degis} kategoriler={veri.kategoriler || []} ortam={ortam} />;
  else govde = <SemaBolumu key={anahtar} sema={sema[bolum]} deger={taslak} degis={degis} ortam={ortam} />;

  // Çubuk: son kaydın sonucu; ondan sonra yazılan varsa "kaydedilmemiş" uyarısı öne geçer
  const eskidi = durum.tur === 'tamam' && kirli;
  const tur = eskidi ? '' : durum.tur;
  const mesaj = (!eskidi && durum.metin && `${durum.bolum !== bolum ? `${BILGI[durum.bolum].ad}: ` : ''}${durum.metin}`)
    || (kirli ? 'Kaydedilmemiş değişiklikler var.' : baskaKirli ? `“${BILGI[baskaKirli].ad}” bölümünde kaydedilmemiş değişiklikler var.` : '');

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
                {ad}{kirliler.includes(k) ? <small className="kirli">Kaydedilmedi</small> : Array.isArray(veri[k]) ? <small>{veri[k].length}</small> : null}
              </button>
            ))}
          </div>
        ))}
      </nav>
      {menu ? <button type="button" className="panel__perde" aria-label="Menüyü kapat" onClick={() => setMenu(false)} /> : null}
      <main className="panel__icerik">
        <div className="panel__bolum-bas">
          <h1>{sema[bolum]?.baslik || b.ad}</h1>
          <p>{sema[bolum]?.aciklama || ACIKLAMA[bolum]}</p>
          {b.yol ? <a href={b.yol} target="_blank" rel="noopener">Sitede gör ↗</a> : null}
        </div>
        {govde}
      </main>
      <div className={`kaydet-cubugu${mesaj ? ' gorunur' : ''}${tur ? ` kaydet-cubugu--${tur}` : ''}`} role="status">
        <span>{mesaj}</span>
        {durum.cakisma === bolum ? <button type="button" className="dugme" onClick={() => guncelGetir(bolum)}>Güncel hâli getir</button>
          : kirli ? (
            <>
              <button type="button" className="dugme dugme--metin" onClick={() => { if (confirm('Değişiklikler geri alınsın mı?')) geriAl(bolum, veri[bolum]); }} disabled={kaydediliyor}>Vazgeç</button>
              <button type="button" className="dugme" onClick={kaydet} disabled={kaydediliyor}>{kaydediliyor ? 'Kaydediliyor…' : 'Kaydet'}</button>
            </>
          ) : tur === 'tamam' ? (durum.yol ? <a className="dugme dugme--ikincil" href={durum.yol} target="_blank" rel="noopener">Sitede gör ↗</a> : null)
            : baskaKirli ? <button type="button" className="dugme" onClick={() => sec(baskaKirli)}>Bölüme git</button> : null}
      </div>
    </div>
  );
}
