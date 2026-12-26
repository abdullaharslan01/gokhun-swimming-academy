'use client';
// Fotoğraflar, videolar ve öğrenci gelişimleri. Öğeler hep id ile bulunur: yükleme sürerken liste değişse de doğru öğe güncellenir.
import { useState } from 'react';
import { bugunTR } from '@/lib/yardimci';
import { DosyaSec, Sira, MedyaSecici, yukle, kapakCikar, videoMu, tasi, cikar, degistir, yeniId, uygula, FOTO_KABUL, VIDEO_KABUL, HEVC_UYARI } from './ortak';

const IG = /^(@|(https?:\/\/)?(www\.)?instagram\.com\/)/i;
const EN_COK_KARE = 8;

const bul = (liste, id) => liste.find((o) => o.id === id);
const idDegistir = (liste, id, f) => liste.map((o) => (o.id === id ? f(o) : o));

// Birden çok dosyayı sırayla yükler. Panel'de durur: bölüm değişse de yükleme ve ilerleme çubuğu kaybolmaz
export function useYukleyici() {
  const [isler, setIsler] = useState([]);
  const kapat = (id) => setIsler((x) => x.filter((s) => s.id !== id));
  const calistir = async (bolum, dosyalar, tek) => {
    const yeniler = dosyalar.map((f) => ({ id: yeniId(), bolum, ad: f.name, yuzde: 0, not: '', hata: false }));
    setIsler((x) => [...x, ...yeniler]);
    for (const [i, f] of dosyalar.entries()) {
      const { id } = yeniler[i];
      const guncelle = (o) => setIsler((x) => x.map((s) => (s.id === id ? { ...s, ...o } : s)));
      try {
        const uyari = await tek(f, (p) => guncelle({ yuzde: p }));
        if (uyari) guncelle({ not: uyari }); else kapat(id);
      } catch (e) { guncelle({ not: e.message, hata: true }); }
    }
  };
  const gorunum = (bolum) => {
    const l = isler.filter((s) => s.bolum === bolum);
    return l.length ? (
      <ul className="isler">
        {l.map((s) => (
          <li key={s.id} className={s.not ? `notlu${s.hata ? ' hatali' : ''}` : ''}>
            <span>{s.ad}</span>
            {s.not ? <><b role="alert">{s.not}</b><button type="button" className="dugme dugme--ikincil" onClick={() => kapat(s.id)}>Tamam</button></> : <progress max="100" value={s.yuzde} aria-label={`${s.ad} yükleniyor`} />}
          </li>
        ))}
      </ul>
    ) : null;
  };
  return { calistir, gorunum, suruyor: isler.some((s) => !s.not) };
}

// Video + otomatik kapak; tarayıcı videoyu açamıyorsa (HEVC) uyarı da döner
async function videoYukle(f, p) {
  const kapak = await kapakCikar(f);
  const poster = kapak ? (await yukle(kapak, 'gorsel')).src : '';
  const v = await yukle(f, 'video', p);
  return { src: v.src, poster, uyari: v.hevc || !kapak ? HEVC_UYARI : '' };
}

export function FotoBolumu({ deger, degis, yukleyici }) {
  const [secili, setSecili] = useState(null);
  const [surukle, setSurukle] = useState(null);
  const ekle = (dosyalar) => yukleyici.calistir('galeri', dosyalar.filter((f) => !videoMu(f)), async (f, p) => {
    const v = await yukle(f, 'gorsel', p);
    const yeni = { id: yeniId(), src: v.src, kucuk: v.kucuk, gen: v.gen, yuk: v.yuk, alt: '' };
    degis((liste) => [yeni, ...liste]);
  });
  const birak = (id) => {
    if (surukle === null || surukle === id) return;
    degis((liste) => { const o = bul(liste, surukle); if (!o) return liste; const i = liste.findIndex((x) => x.id === id); const y = liste.filter((x) => x !== o); y.splice(i, 0, o); return y; });
    setSurukle(null);
  };
  const sil = (id) => degis((l) => l.filter((x) => x.id !== id));
  const s = bul(deger, secili);
  return (
    <>
      <div className="arac-cubugu">
        <DosyaSec etiket="+ Fotoğraf yükle" coklu sec={ekle} sinif="dugme" />
        <span className="ipucu">{deger.length} fotoğraf · Birden çok seçebilirsiniz. Yeni yüklenenler en başa eklenir. Sürükleyerek ya da oklarla sıralayın.</span>
      </div>
      {yukleyici.gorunum('galeri')}
      <div className="foto-izgara">
        {deger.map((f, i) => (
          <figure key={f.id} className={`foto-kart${surukle === f.id ? ' foto-kart--tasiniyor' : ''}`} draggable onDragStart={() => setSurukle(f.id)} onDragOver={(e) => e.preventDefault()} onDrop={() => birak(f.id)} onDragEnd={() => setSurukle(null)}>
            <button type="button" className="foto-kart__resim" onClick={() => setSecili(f.id)} aria-label="Fotoğrafı düzenle"><img src={f.kucuk || f.src} alt={f.alt || ''} loading="lazy" /></button>
            {!f.alt ? <span className="foto-kart__uyari" title="Açıklama yok">Açıklama ekle</span> : null}
            <figcaption><Sira i={i} n={deger.length} tasiFn={(k, d) => degis((l) => tasi(l, k, d))} sil={() => sil(f.id)} ad="fotoğrafı" /></figcaption>
          </figure>
        ))}
      </div>
      {s ? (
        <div className="yan-pencere" role="dialog" aria-label="Fotoğrafı düzenle">
          <div className="yan-pencere__ic">
            <img src={s.src} alt="" />
            <label className="alan">Açıklama (Google ve ekran okuyucular için)<textarea rows={2} maxLength={200} value={s.alt || ''} onChange={(e) => { const alt = e.target.value; degis((l) => idDegistir(l, s.id, (o) => ({ ...o, alt }))); }} placeholder="Ör. Eryaman havuzunda çocuk öğrenci tahta ile ayak vuruşu çalışıyor" /></label>
            <div className="satir">
              <button type="button" className="dugme" onClick={() => setSecili(null)}>Tamam</button>
              <button type="button" className="dugme dugme--ikincil" onClick={() => degis((l) => [bul(l, s.id), ...l.filter((x) => x.id !== s.id)])} disabled={deger[0].id === s.id}>En başa al</button>
              <button type="button" className="dugme dugme--tehlike" onClick={() => { if (confirm('Bu fotoğrafı silmek istiyor musunuz?')) { sil(s.id); setSecili(null); } }}>Sil</button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

export function VideoBolumu({ deger, degis, galeri, yukleyici }) {
  const [kapakIcin, setKapakIcin] = useState(null);
  const ekle = (dosyalar) => yukleyici.calistir('videolar', dosyalar.filter(videoMu), async (f, p) => {
    const { uyari, ...v } = await videoYukle(f, p);
    const yeni = { id: yeniId(), ...v, not: '', link: '', tarih: bugunTR() };
    degis((liste) => [yeni, ...liste]);
    return uyari;
  });
  const alan = (id, ad, x) => degis((l) => idDegistir(l, id, (o) => ({ ...o, [ad]: x })));
  return (
    <>
      <div className="arac-cubugu">
        <DosyaSec etiket="+ Video yükle" kabul={VIDEO_KABUL} coklu sec={ekle} sinif="dugme" />
        <span className="ipucu">{deger.length} video · Telefonla çekilmiş dikey (reels) videolar en iyi görünür. En çok 400 MB. Kapak resmi videodan otomatik alınır.</span>
      </div>
      {yukleyici.gorunum('videolar')}
      <div className="video-liste">
        {deger.map((v, i) => (
          <article className="video-kart" key={v.id}>
            <div className="video-kart__oynatici"><video src={v.src} poster={v.poster || undefined} controls muted playsInline preload="metadata" /></div>
            <div className="video-kart__alanlar">
              <label className="alan">Başlık<input value={v.not} maxLength={120} placeholder="Ör. Nefes çalışması" onChange={(e) => alan(v.id, 'not', e.target.value)} /></label>
              <label className="alan">Instagram linki (isteğe bağlı)<input inputMode="url" autoCapitalize="none" autoCorrect="off" value={v.link} placeholder="https://www.instagram.com/reel/…" onChange={(e) => alan(v.id, 'link', e.target.value.trim())} />
                {v.link && !IG.test(v.link) ? <small className="hata">Link instagram.com adresi olmalı.</small> : null}</label>
              <div className="satir">
                <DosyaSec etiket="Kapak resmini değiştir" sec={async ([f]) => { try { const r = await yukle(f, 'gorsel'); alan(v.id, 'poster', r.src); } catch (e) { alert(e.message); } }} />
                <button type="button" className="dugme dugme--ikincil" onClick={() => setKapakIcin(v.id)}>Galeriden kapak</button>
                <Sira i={i} n={deger.length} tasiFn={(k, d) => degis((l) => tasi(l, k, d))} sil={() => degis((l) => l.filter((x) => x.id !== v.id))} ad="videoyu" />
              </div>
            </div>
          </article>
        ))}
      </div>
      <MedyaSecici acik={kapakIcin !== null} kapat={() => setKapakIcin(null)} ogeler={galeri} sec={(o) => alan(kapakIcin, 'poster', o.src)} baslik="Kapak için fotoğraf seç" />
    </>
  );
}

export function GelisimBolumu({ deger, degis, seviyeler, gruplar, yukleyici }) {
  const [acik, setAcik] = useState(null);
  const kart = (id, o) => degis((l) => idDegistir(l, id, (g) => ({ ...g, ...uygula(o, g) })));
  const alan = (id, ad, x) => kart(id, (g) => ({ [ad]: uygula(x, g[ad]) }));
  // Kendi fotoğrafı/videosu eklenen örnek kart artık gerçek karttır (izin kutusu da o zaman istenir)
  const medyaEkle = (id, dosyalar) => yukleyici.calistir('gelisimler', dosyalar, async (f, p) => {
    const { uyari, ...m } = videoMu(f) ? { tip: 'video', ...await videoYukle(f, p) } : { tip: 'foto', src: (await yukle(f, 'gorsel', p)).src };
    kart(id, (g) => ({ ornek: undefined, medya: [...g.medya, { ...m, an: '' }] }));
    return uyari;
  });
  const yeni = () => {
    const id = yeniId();
    degis((l) => [{ id, ad: '', grup: gruplar[0], seviye: 1, tarih: '', not: '', medya: [] }, ...l]);
    setAcik(id);
  };
  return (
    <>
      <div className="arac-cubugu">
        <button type="button" className="dugme" onClick={yeni}>+ Yeni öğrenci gelişimi</button>
        <span className="ipucu">Her kartta en az bir fotoğraf ya da video olmalı. Öğrencinin (çocuklarda velinin) yazılı izni olmadan kart kaydedilmez; yüzü görünmesin isterseniz arkadan çekim kullanın.</span>
      </div>
      {deger.some((g) => g.ornek) ? <p className="bilgi">“Örnek” yazan kartlar sitede örnek olarak görünüyor. Gerçek öğrencilerinizi ekleyince bunları silebilirsiniz.</p> : null}
      {yukleyici.gorunum('gelisimler')}
      <div className="gelisim-liste">
        {deger.map((g, i) => (
          <article className={`gelisim-kart${acik === g.id ? ' gelisim-kart--acik' : ''}`} key={g.id}>
            <header onClick={() => setAcik(acik === g.id ? null : g.id)}>
              <span className="gelisim-kart__kucuk">{g.medya[0] ? (g.medya[0].tip === 'video' ? <video src={`${g.medya[0].src}#t=0.5`} poster={g.medya[0].poster || undefined} muted preload="metadata" /> : <img src={g.medya[0].src} alt="" />) : null}</span>
              <span><b>{g.ad || 'Adsız öğrenci'}</b><small>{[g.grup, seviyeler[g.seviye - 1]?.ad, `${g.medya.length} kare`, g.ornek ? 'Örnek' : g.izin ? '' : 'İzin işaretlenmedi'].filter(Boolean).join(' · ')}</small></span>
              <span className="gelisim-kart__ok" aria-hidden="true">{acik === g.id ? '▲' : '▼'}</span>
            </header>
            {acik === g.id ? (
              <div className="gelisim-kart__govde">
                <div className="iki-sutun">
                  <label className="alan">Ad (ör. “Ayşe H.” ya da “Kadın öğrenci”)<input value={g.ad} maxLength={60} onChange={(e) => alan(g.id, 'ad', e.target.value)} /></label>
                  <label className="alan">Grup<select value={g.grup} onChange={(e) => alan(g.id, 'grup', e.target.value)}>{gruplar.map((x) => <option key={x}>{x}</option>)}</select></label>
                  <label className="alan">Şu anki seviye<select value={g.seviye} onChange={(e) => alan(g.id, 'seviye', Number(e.target.value))}><option value={0}>Belirtme</option>{seviyeler.map((s, k) => <option key={k} value={k + 1}>{k + 1}. {s.ad}</option>)}</select></label>
                  <label className="alan">Zaman (isteğe bağlı)<input value={g.tarih} maxLength={40} placeholder="Ör. 3 ayda" onChange={(e) => alan(g.id, 'tarih', e.target.value)} /></label>
                </div>
                <label className="alan">Kısa hikâye<textarea rows={3} maxLength={600} value={g.not} onChange={(e) => alan(g.id, 'not', e.target.value)} placeholder="Ör. Su korkusuyla başladı; şimdi havuzun bir ucundan öbür ucuna yüzüyor." /></label>
                <p className="alan-baslik">Kareler (sırayla: ilk ders → bugün)</p>
                <div className="kare-liste">
                  {g.medya.map((m, k) => (
                    <div className="kare" key={k}>
                      {m.tip === 'video' ? <video src={`${m.src}#t=0.5`} poster={m.poster || undefined} muted playsInline preload="metadata" controls /> : <img src={m.src} alt="" />}
                      <input value={m.an} maxLength={30} placeholder={k === 0 ? 'İlk ders' : k === g.medya.length - 1 ? 'Bugün' : `${k + 1}. kare`} onChange={(e) => { const an = e.target.value; alan(g.id, 'medya', (l) => degistir(l, k, { ...l[k], an })); }} aria-label="Kare etiketi" />
                      <Sira i={k} n={g.medya.length} tasiFn={(a, d) => alan(g.id, 'medya', (l) => tasi(l, a, d))} sil={(a) => alan(g.id, 'medya', (l) => cikar(l, a))} ad="kareyi" />
                    </div>
                  ))}
                  {g.medya.length < EN_COK_KARE ? <div className="kare kare--ekle"><DosyaSec etiket="+ Fotoğraf / video ekle" kabul={`${FOTO_KABUL},${VIDEO_KABUL}`} coklu sec={(f) => medyaEkle(g.id, f)} /></div> : null}
                </div>
                {g.ornek ? null : (
                  <div className="izin">
                    <label className="alan alan--kutu"><input type="checkbox" checked={!!g.izin} onChange={(e) => kart(g.id, e.target.checked ? { izin: true, izinTarihi: bugunTR() } : { izin: undefined, izinTarihi: undefined })} /> Öğrencinin/velinin yazılı izni alındı</label>
                    {g.izin ? <label className="alan">İzin tarihi<input type="date" value={g.izinTarihi || ''} max={bugunTR()} onChange={(e) => alan(g.id, 'izinTarihi', e.target.value)} /></label> : null}
                    <small className="ipucu">Fotoğraf ve videonun sitede yayımlanması için; 18 yaşından küçüklerde veli verir. Bu bilgi sitede görünmez. İzin geri alınırsa kartı silin.</small>
                  </div>
                )}
                <div className="satir">
                  <Sira i={i} n={deger.length} tasiFn={(a, d) => degis((l) => tasi(l, a, d))} />
                  <button type="button" className="dugme dugme--tehlike" onClick={() => { if (confirm('Bu öğrenci kartını silmek istiyor musunuz?')) { degis((l) => l.filter((x) => x.id !== g.id)); setAcik(null); } }}>Kartı sil</button>
                </div>
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </>
  );
}
