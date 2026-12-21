'use client';
// Fotoğraflar, videolar ve öğrenci gelişimleri.
import { useState } from 'react';
import { DosyaSec, Sira, MedyaSecici, yukle, kapakCikar, videoMu, tasi, cikar, degistir, yeniId, bugun } from './ortak';

const IG = /^https:\/\/(www\.)?instagram\.com\//;

// Birden çok dosyayı sırayla yükler, her biri bitince listeye ekler
function useYukleyici() {
  const [isler, setIsler] = useState([]);
  const calistir = async (dosyalar, tek) => {
    const kimlikler = dosyalar.map(() => yeniId());
    setIsler((x) => [...x, ...dosyalar.map((f, i) => ({ id: kimlikler[i], ad: f.name, yuzde: 0, hata: '' }))]);
    for (const [i, f] of dosyalar.entries()) {
      const guncelle = (o) => setIsler((x) => x.map((s) => (s.id === kimlikler[i] ? { ...s, ...o } : s)));
      try {
        await tek(f, (p) => guncelle({ yuzde: p }));
        setIsler((x) => x.filter((s) => s.id !== kimlikler[i]));
      } catch (e) { guncelle({ hata: e.message }); }
    }
  };
  const gorunum = isler.length ? (
    <ul className="isler">
      {isler.map((s) => (
        <li key={s.id} className={s.hata ? 'hatali' : ''}>
          <span>{s.ad}</span>
          {s.hata ? <><b>{s.hata}</b><button type="button" onClick={() => setIsler((x) => x.filter((y) => y.id !== s.id))}>Tamam</button></> : <progress max="100" value={s.yuzde} />}
        </li>
      ))}
    </ul>
  ) : null;
  return [calistir, gorunum, isler.some((s) => !s.hata)];
}

export function FotoBolumu({ deger, degis }) {
  const [calistir, isler] = useYukleyici();
  const [secili, setSecili] = useState(null);
  const [surukle, setSurukle] = useState(null);
  const ekle = (dosyalar) => calistir(dosyalar.filter((f) => !videoMu(f)), async (f, p) => {
    const v = await yukle(f, 'gorsel', p);
    degis((liste) => [{ id: yeniId(), src: v.src, kucuk: v.kucuk, gen: v.gen, yuk: v.yuk, alt: '' }, ...liste]);
  });
  const birak = (i) => {
    if (surukle === null || surukle === i) return;
    degis((liste) => { const y = [...liste]; const [o] = y.splice(surukle, 1); y.splice(i, 0, o); return y; });
    setSurukle(null);
  };
  const s = secili !== null ? deger[secili] : null;
  return (
    <>
      <div className="arac-cubugu">
        <DosyaSec etiket="+ Fotoğraf yükle" coklu sec={ekle} sinif="dugme" />
        <span className="ipucu">{deger.length} fotoğraf · Birden çok seçebilirsiniz. Yeni yüklenenler en başa eklenir. Sürükleyerek ya da oklarla sıralayın.</span>
      </div>
      {isler}
      <div className="foto-izgara">
        {deger.map((f, i) => (
          <figure key={f.id} className={`foto-kart${surukle === i ? ' foto-kart--tasiniyor' : ''}`} draggable onDragStart={() => setSurukle(i)} onDragOver={(e) => e.preventDefault()} onDrop={() => birak(i)} onDragEnd={() => setSurukle(null)}>
            <button type="button" className="foto-kart__resim" onClick={() => setSecili(i)} aria-label="Fotoğrafı düzenle"><img src={f.kucuk || f.src} alt={f.alt || ''} loading="lazy" /></button>
            {!f.alt ? <span className="foto-kart__uyari" title="Açıklama yok">Açıklama ekle</span> : null}
            <figcaption><Sira i={i} n={deger.length} tasiFn={(k, d) => degis((l) => tasi(l, k, d))} sil={(k) => degis((l) => cikar(l, k))} ad="fotoğrafı" /></figcaption>
          </figure>
        ))}
      </div>
      {s ? (
        <div className="yan-pencere" role="dialog" aria-label="Fotoğrafı düzenle">
          <div className="yan-pencere__ic">
            <img src={s.src} alt="" />
            <label className="alan">Açıklama (Google ve ekran okuyucular için)<textarea rows={2} maxLength={200} value={s.alt || ''} onChange={(e) => degis((l) => degistir(l, secili, { ...s, alt: e.target.value }))} placeholder="Ör. Eryaman havuzunda çocuk öğrenci tahta ile ayak vuruşu çalışıyor" /></label>
            <div className="satir">
              <button type="button" className="dugme" onClick={() => setSecili(null)}>Tamam</button>
              <button type="button" className="dugme dugme--ikincil" onClick={() => { degis((l) => [s, ...cikar(l, secili)]); setSecili(0); }} disabled={secili === 0}>En başa al</button>
              <button type="button" className="dugme dugme--tehlike" onClick={() => { if (confirm('Bu fotoğrafı silmek istiyor musunuz?')) { degis((l) => cikar(l, secili)); setSecili(null); } }}>Sil</button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

export function VideoBolumu({ deger, degis, galeri }) {
  const [calistir, isler] = useYukleyici();
  const [kapakIcin, setKapakIcin] = useState(null);
  const ekle = (dosyalar) => calistir(dosyalar.filter(videoMu), async (f, p) => {
    const kapak = await kapakCikar(f);
    const poster = kapak ? (await yukle(kapak, 'gorsel')).src : '';
    const v = await yukle(f, 'video', p);
    degis((liste) => [{ id: yeniId(), src: v.src, poster, not: '', link: '', tarih: bugun() }, ...liste]);
  });
  const alan = (i, ad, x) => degis((l) => degistir(l, i, { ...l[i], [ad]: x }));
  return (
    <>
      <div className="arac-cubugu">
        <DosyaSec etiket="+ Video yükle" kabul="video/mp4,video/quicktime,video/webm,video/*" coklu sec={ekle} sinif="dugme" />
        <span className="ipucu">{deger.length} video · Telefonla çekilmiş dikey (reels) videolar en iyi görünür. En çok 400 MB. Kapak resmi videodan otomatik alınır.</span>
      </div>
      {isler}
      <div className="video-liste">
        {deger.map((v, i) => (
          <article className="video-kart" key={v.id}>
            <div className="video-kart__oynatici"><video src={v.src} poster={v.poster || undefined} controls muted playsInline preload="metadata" /></div>
            <div className="video-kart__alanlar">
              <label className="alan">Başlık<input value={v.not} maxLength={120} placeholder="Ör. Nefes çalışması" onChange={(e) => alan(i, 'not', e.target.value)} /></label>
              <label className="alan">Instagram linki (isteğe bağlı)<input type="url" inputMode="url" value={v.link} placeholder="https://www.instagram.com/reel/…" onChange={(e) => alan(i, 'link', e.target.value.trim())} />
                {v.link && !IG.test(v.link) ? <small className="hata">Link https://www.instagram.com/ ile başlamalı.</small> : null}</label>
              <div className="satir">
                <DosyaSec etiket="Kapak resmini değiştir" sec={async ([f]) => { try { const r = await yukle(f, 'gorsel'); alan(i, 'poster', r.src); } catch (e) { alert(e.message); } }} />
                <button type="button" className="dugme dugme--ikincil" onClick={() => setKapakIcin(i)}>Galeriden kapak</button>
                <Sira i={i} n={deger.length} tasiFn={(k, d) => degis((l) => tasi(l, k, d))} sil={(k) => degis((l) => cikar(l, k))} ad="videoyu" />
              </div>
            </div>
          </article>
        ))}
      </div>
      <MedyaSecici acik={kapakIcin !== null} kapat={() => setKapakIcin(null)} ogeler={galeri} sec={(o) => alan(kapakIcin, 'poster', o.src)} baslik="Kapak için fotoğraf seç" />
    </>
  );
}

export function GelisimBolumu({ deger, degis, seviyeler, gruplar }) {
  const [acik, setAcik] = useState(null);
  const [calistir, isler] = useYukleyici();
  const alan = (i, ad, x) => degis((l) => degistir(l, i, { ...l[i], [ad]: x, ornek: undefined }));
  const medyaEkle = (i, dosyalar) => calistir(dosyalar, async (f, p) => {
    const video = videoMu(f);
    let poster;
    if (video) { const k = await kapakCikar(f); if (k) poster = (await yukle(k, 'gorsel')).src; }
    const v = await yukle(f, video ? 'video' : 'gorsel', p);
    degis((l) => degistir(l, i, { ...l[i], ornek: undefined, medya: [...l[i].medya, { tip: video ? 'video' : 'foto', src: v.src, poster, an: '' }] }));
  });
  const yeni = () => {
    degis((l) => [{ id: yeniId(), ad: '', grup: gruplar[0], seviye: 1, tarih: '', not: '', medya: [] }, ...l]);
    setAcik(0);
  };
  return (
    <>
      <div className="arac-cubugu">
        <button type="button" className="dugme" onClick={yeni}>+ Yeni öğrenci gelişimi</button>
        <span className="ipucu">Her kartta en az bir fotoğraf ya da video olmalı. Öğrencinin (çocuklarda velinin) iznini almayı unutmayın; yüzü görünmesin isterseniz arkadan çekim kullanın.</span>
      </div>
      {deger.some((g) => g.ornek) ? <p className="bilgi">“Örnek” yazan kartlar sitede örnek olarak görünüyor. Gerçek öğrencilerinizi ekleyince bunları silebilirsiniz.</p> : null}
      {isler}
      <div className="gelisim-liste">
        {deger.map((g, i) => (
          <article className={`gelisim-kart${acik === i ? ' gelisim-kart--acik' : ''}`} key={g.id}>
            <header onClick={() => setAcik(acik === i ? null : i)}>
              <span className="gelisim-kart__kucuk">{g.medya[0] ? (g.medya[0].tip === 'video' ? <video src={`${g.medya[0].src}#t=0.5`} poster={g.medya[0].poster} muted preload="metadata" /> : <img src={g.medya[0].src} alt="" />) : null}</span>
              <span><b>{g.ad || 'Adsız öğrenci'}</b><small>{[g.grup, seviyeler[g.seviye - 1]?.ad, `${g.medya.length} kare`, g.ornek ? 'Örnek' : ''].filter(Boolean).join(' · ')}</small></span>
              <span className="gelisim-kart__ok" aria-hidden="true">{acik === i ? '▲' : '▼'}</span>
            </header>
            {acik === i ? (
              <div className="gelisim-kart__govde">
                <div className="iki-sutun">
                  <label className="alan">Ad (ör. “Ayşe H.” ya da “Kadın öğrenci”)<input value={g.ad} maxLength={60} onChange={(e) => alan(i, 'ad', e.target.value)} /></label>
                  <label className="alan">Grup<select value={g.grup} onChange={(e) => alan(i, 'grup', e.target.value)}>{gruplar.map((x) => <option key={x}>{x}</option>)}</select></label>
                  <label className="alan">Şu anki seviye<select value={g.seviye} onChange={(e) => alan(i, 'seviye', Number(e.target.value))}><option value={0}>Belirtme</option>{seviyeler.map((s, k) => <option key={k} value={k + 1}>{k + 1}. {s.ad}</option>)}</select></label>
                  <label className="alan">Zaman (isteğe bağlı)<input value={g.tarih} maxLength={40} placeholder="Ör. 3 ayda" onChange={(e) => alan(i, 'tarih', e.target.value)} /></label>
                </div>
                <label className="alan">Kısa hikâye<textarea rows={3} maxLength={600} value={g.not} onChange={(e) => alan(i, 'not', e.target.value)} placeholder="Ör. Su korkusuyla başladı; şimdi havuzun bir ucundan öbür ucuna yüzüyor." /></label>
                <p className="alan-baslik">Kareler (sırayla: ilk ders → bugün)</p>
                <div className="kare-liste">
                  {g.medya.map((m, k) => (
                    <div className="kare" key={k}>
                      {m.tip === 'video' ? <video src={`${m.src}#t=0.5`} poster={m.poster} muted playsInline preload="metadata" controls /> : <img src={m.src} alt="" />}
                      <input value={m.an} maxLength={30} placeholder={k === 0 ? 'İlk ders' : k === g.medya.length - 1 ? 'Bugün' : `${k + 1}. kare`} onChange={(e) => alan(i, 'medya', degistir(g.medya, k, { ...m, an: e.target.value }))} aria-label="Kare etiketi" />
                      <Sira i={k} n={g.medya.length} tasiFn={(a, d) => alan(i, 'medya', tasi(g.medya, a, d))} sil={(a) => alan(i, 'medya', cikar(g.medya, a))} ad="kareyi" />
                    </div>
                  ))}
                  <div className="kare kare--ekle"><DosyaSec etiket="+ Fotoğraf / video ekle" kabul="image/*,video/*" coklu sec={(f) => medyaEkle(i, f)} /></div>
                </div>
                <div className="satir">
                  <Sira i={i} n={deger.length} tasiFn={(a, d) => { degis((l) => tasi(l, a, d)); setAcik(i + d); }} />
                  <button type="button" className="dugme dugme--tehlike" onClick={() => { if (confirm('Bu öğrenci kartını silmek istiyor musunuz?')) { degis((l) => cikar(l, i)); setAcik(null); } }}>Kartı sil</button>
                </div>
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </>
  );
}
