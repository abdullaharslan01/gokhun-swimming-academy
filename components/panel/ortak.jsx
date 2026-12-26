'use client';
// Panelin ortak parçaları: yükleme, alan bileşenleri, sıralama düğmeleri, medya seçici.
import { useEffect, useRef, useState } from 'react';
import { PARCA_BOYU } from '@/lib/yardimci';

export const yeniId = () => Math.random().toString(36).slice(2, 10);
export const FOTO_KABUL = 'image/jpeg,image/png,image/webp'; // iPhone bu listeyle HEIC fotoğrafı kendisi JPG'ye çevirir
export const VIDEO_KABUL = 'video/mp4,video/quicktime,video/webm,video/*';
export const HEVC_UYARI = 'Yüklendi, ama bu video bazı telefon ve bilgisayarlarda açılmaz. iPhone’da Ayarlar → Kamera → Biçimler → En Uyumlu seçip çekerseniz herkeste açılır.';
// Alanlar hem değer hem (öncekiDeğer) => yeniDeğer işlevi gönderebilir: yükleme sürerken yazılanlar ezilmesin
export const uygula = (x, onceki) => (typeof x === 'function' ? x(onceki) : x);
export const tasi = (liste, i, d) => {
  const j = i + d;
  if (j < 0 || j >= liste.length) return liste;
  const y = [...liste]; [y[i], y[j]] = [y[j], y[i]]; return y;
};
export const cikar = (liste, i) => liste.filter((_, k) => k !== i);
export const degistir = (liste, i, deger) => liste.map((x, k) => (k === i ? deger : x));

let suren = 0;
export const yuklemeSuruyor = () => suren > 0;

const bekle = (ms) => new Promise((r) => { setTimeout(r, ms); });

// Tek parçayı gönderir; ilerleme için XHR. 2 dakika hiç kıpırdamayan bağlantı kopmuş sayılır.
function parcaGonder(adres, parca, ilerleme) {
  return new Promise((coz, reddet) => {
    const x = new XMLHttpRequest();
    let saat;
    const kur = () => { clearTimeout(saat); saat = setTimeout(() => x.abort(), 120000); };
    const kopuk = () => { clearTimeout(saat); reddet(Object.assign(new Error('Bağlantı koptu. İnternetinizi kontrol edip tekrar deneyin.'), { gecici: true })); };
    x.open('POST', adres);
    x.setRequestHeader('Content-Type', 'application/octet-stream');
    x.upload.onprogress = (e) => { kur(); ilerleme(e.loaded); };
    x.onload = () => {
      clearTimeout(saat);
      let v = {};
      try { v = JSON.parse(x.responseText); } catch { /* boş */ }
      if (x.status < 400) { coz(v); return; }
      const mesaj = x.status === 401 ? 'Oturum kapandı. Yeni sekmede /panel/ adresinden giriş yapın, sonra dosyayı burada tekrar yükleyin.' : v.hata || `Yüklenemedi (hata ${x.status}). Biraz sonra tekrar deneyin.`;
      reddet(Object.assign(new Error(mesaj), { gecici: x.status === 408 || (x.status >= 500 && x.status !== 507) }));
    };
    x.onerror = kopuk; x.onabort = kopuk;
    kur();
    x.send(parca);
  });
}

// Dosyayı parçalara bölüp sırayla yükler; kopan parça 3 kez yeniden denenir. ilerleme: dosyanın tamamı üzerinden yüzde
export async function yukle(dosya, tur, ilerleme = () => {}) {
  if (!dosya.size) throw new Error('Dosya boş.');
  const kimlik = [...crypto.getRandomValues(new Uint8Array(12))].map((b) => b.toString(16).padStart(2, '0')).join('');
  suren += 1;
  try {
    for (let n = 0; ; n += 1) {
      const bas = n * PARCA_BOYU;
      const parca = dosya.slice(bas, bas + PARCA_BOYU);
      for (let deneme = 0; ; deneme += 1) {
        try {
          const v = await parcaGonder(`/api/panel/yukle/?tur=${tur}&kimlik=${kimlik}&parca=${n}&boyut=${dosya.size}`, parca, (g) => ilerleme(Math.min(100, Math.round(((bas + g) / dosya.size) * 100))));
          if (v.src) return v;
          break;
        } catch (e) {
          if (!e.gecici || deneme === 3) throw e;
          await bekle(2000 * (deneme + 1));
        }
      }
    }
  } catch (e) {
    fetch(`/api/panel/yukle/?kimlik=${kimlik}`, { method: 'DELETE' }).catch(() => {}); // sunucudaki yarım dosya
    throw e;
  } finally { suren -= 1; }
}

// Videonun 0,5. saniyesinden kapak resmi çıkarır (tarayıcı videoyu açabiliyorsa)
export async function kapakCikar(dosya) {
  const url = URL.createObjectURL(dosya);
  try {
    const v = document.createElement('video');
    v.muted = true; v.playsInline = true; v.preload = 'auto'; v.src = url;
    await new Promise((r, j) => { v.onloadeddata = r; v.onerror = j; setTimeout(j, 15000); });
    v.currentTime = Math.min(0.5, (v.duration || 1) / 2);
    await new Promise((r) => { v.onseeked = r; setTimeout(r, 4000); });
    if (!v.videoWidth) return null;
    const c = document.createElement('canvas');
    const o = Math.min(1, 1080 / Math.max(v.videoWidth, v.videoHeight));
    c.width = Math.round(v.videoWidth * o); c.height = Math.round(v.videoHeight * o);
    c.getContext('2d').drawImage(v, 0, 0, c.width, c.height);
    const blob = await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.85));
    return blob ? new File([blob], 'kapak.jpg', { type: 'image/jpeg' }) : null;
  } catch { return null; } finally { URL.revokeObjectURL(url); }
}

export const videoMu = (f) => f.type.startsWith('video/') || /\.(mp4|mov|webm|m4v)$/i.test(f.name);

// Gizli dosya girişi + düğme
export function DosyaSec({ etiket, kabul = FOTO_KABUL, coklu = false, sec, sinif = 'dugme dugme--ikincil', devre }) {
  const r = useRef(null);
  return (
    <>
      <button type="button" className={sinif} onClick={() => r.current?.click()} disabled={devre}>{etiket}</button>
      <input ref={r} type="file" accept={kabul} multiple={coklu} hidden onChange={(e) => { const f = [...e.target.files]; e.target.value = ''; if (f.length) sec(f); }} />
    </>
  );
}

export const Sira = ({ i, n, tasiFn, sil, ad = 'öğeyi' }) => (
  <span className="sira">
    <button type="button" aria-label="Yukarı / öne" title="Öne al" onClick={() => tasiFn(i, -1)} disabled={i === 0}>↑</button>
    <button type="button" aria-label="Aşağı / geriye" title="Geriye al" onClick={() => tasiFn(i, 1)} disabled={i === n - 1}>↓</button>
    {sil ? <button type="button" className="sil" title="Sil" onClick={() => { if (confirm(`Bu ${ad} silmek istiyor musunuz?`)) sil(i); }}>Sil</button> : null}
  </span>
);

// Galeriden ya da hazır görsellerden seçme penceresi
export function MedyaSecici({ acik, kapat, sec, ogeler, baslik = 'Galeriden seç', video = false }) {
  const r = useRef(null);
  useEffect(() => { if (acik) r.current?.showModal(); else r.current?.close(); }, [acik]);
  return (
    <dialog ref={r} className="secici" onClose={kapat} onClick={(e) => { if (e.target === r.current) kapat(); }}>
      <header><b>{baslik}</b><button type="button" className="dugme dugme--ikincil" onClick={kapat}>Kapat</button></header>
      {ogeler.length ? (
        <div className="secici__izgara">
          {ogeler.map((o, i) => (
            <button type="button" key={i} onClick={() => { sec(o); kapat(); }} title={o.alt || o.not || ''}>
              {video ? <video src={`${o.src}#t=0.5`} poster={o.poster || undefined} muted playsInline preload="metadata" /> : <img src={o.kucuk || o.src} alt={o.alt || ''} loading="lazy" />}
            </button>
          ))}
        </div>
      ) : <p className="ipucu">Burada henüz bir şey yok.</p>}
    </dialog>
  );
}

function GorselAlani({ deger, degis, video, galeri, videolar, bos, zorunlu }) {
  const [durum, setDurum] = useState('');
  const [secici, setSecici] = useState(false);
  const yukleVe = async ([f]) => {
    setDurum('Yükleniyor… %0');
    try {
      const v = await yukle(f, video ? 'video' : 'gorsel', (p) => setDurum(`Yükleniyor… %${p}`));
      degis(v.src); setDurum(v.hevc ? HEVC_UYARI : '');
    } catch (e) { setDurum(e.message); }
  };
  return (
    <div className="medya-alani">
      <div className="medya-alani__onizleme">
        {deger
          ? (video ? <video src={deger} muted playsInline preload="metadata" controls /> : <img src={deger} alt="" />)
          : <span>{bos || (video ? 'Video yok' : 'Görsel yok')}</span>}
      </div>
      <div className="medya-alani__dugmeler">
        <DosyaSec etiket={video ? 'Video yükle' : 'Fotoğraf yükle'} kabul={video ? VIDEO_KABUL : FOTO_KABUL} sec={yukleVe} sinif="dugme" devre={durum.startsWith('Yükleniyor')} />
        <button type="button" className="dugme dugme--ikincil" onClick={() => setSecici(true)}>{video ? 'Videolardan seç' : 'Galeriden seç'}</button>
        {deger && !zorunlu ? <button type="button" className="dugme dugme--metin" onClick={() => degis('')}>Kaldır</button> : null}
        {durum ? <small className={durum.startsWith('Yükleniyor') ? 'ipucu' : 'hata'}>{durum}</small> : null}
      </div>
      <MedyaSecici acik={secici} kapat={() => setSecici(false)} video={video} ogeler={video ? videolar : galeri} sec={(o) => degis(o.src)} baslik={video ? 'Videolardan seç' : 'Galeriden seç'} />
    </div>
  );
}

function EtiketAlani({ deger = [], degis }) {
  const [metin, setMetin] = useState(deger.join(', '));
  return (
    <input value={metin} onChange={(e) => { setMetin(e.target.value); degis(e.target.value.split(',').map((t) => t.trim()).filter(Boolean)); }} placeholder="Virgülle ayırın: Birebir, Grup, Çocuk" />
  );
}

// "Bu … silmek istiyor musunuz?" için
export const NEYI = { Soru: 'soruyu', Madde: 'maddeyi', Adım: 'adımı', Havuz: 'havuzu' };

function ListeAlani({ alan, deger = [], degis, ortam }) {
  const yeni = () => Object.fromEntries(alan.alanlar.map((a) => [a.ad, '']));
  const max = alan.max || 30;
  return (
    <div className="alt-liste">
      {deger.map((o, i) => (
        <div className="alt-liste__oge" key={i}>
          <div className="alt-liste__bas"><b>{alan.oge || 'Öğe'} {i + 1}</b><Sira i={i} n={deger.length} tasiFn={(k, d) => degis((l) => tasi(l, k, d))} sil={alan.ekle ? (k) => degis((l) => cikar(l, k)) : null} ad={NEYI[alan.oge]} /></div>
          {alan.alanlar.map((a) => <Alan key={a.ad} alan={a} deger={o[a.ad]} degis={(x) => degis((l) => degistir(l, i, { ...l[i], [a.ad]: uygula(x, l[i][a.ad]) }))} ortam={ortam} />)}
        </div>
      ))}
      {alan.ekle && deger.length < max ? <button type="button" className="dugme dugme--ikincil" onClick={() => degis((l = []) => [...l, yeni()])}>+ {alan.oge || 'Öğe'} ekle</button> : null}
    </div>
  );
}

// Şemadaki bir alanı türüne göre çizer
export function Alan({ alan, deger, degis, ortam = {} }) {
  const kimlik = useRef(`a-${yeniId()}`).current;
  let girdi;
  switch (alan.tur) {
    case 'uzun':
    case 'zengin':
      girdi = <textarea id={kimlik} value={deger || ''} maxLength={alan.max} rows={Math.min(8, Math.max(2, Math.ceil((deger || '').length / 70)))} onChange={(e) => degis(e.target.value)} />;
      break;
    case 'gorsel':
    case 'video':
      girdi = <GorselAlani bos={alan.bos} zorunlu={alan.zorunlu} deger={deger} degis={degis} video={alan.tur === 'video'} galeri={ortam.galeri || []} videolar={ortam.videolar || []} />;
      break;
    case 'etiketler':
      girdi = <EtiketAlani deger={deger || []} degis={degis} />;
      break;
    case 'liste':
      girdi = <ListeAlani alan={alan} deger={deger || []} degis={degis} ortam={ortam} />;
      break;
    case 'link':
    case 'instagram':
    case 'harita':
      girdi = <input id={kimlik} inputMode="url" autoCapitalize="none" autoCorrect="off" value={deger || ''} placeholder="https://…" onChange={(e) => degis(e.target.value.trim())} />;
      break;
    default:
      girdi = <input id={kimlik} value={deger || ''} maxLength={alan.max} onChange={(e) => degis(e.target.value)} />;
  }
  return (
    <div className={`alan alan--${alan.tur}`}>
      <label htmlFor={kimlik}>{alan.etiket}{alan.tur === 'zengin' ? <small> · **kelime** kalın olur</small> : null}</label>
      {girdi}
      {alan.ipucu ? <small className="ipucu">{alan.ipucu}</small> : null}
    </div>
  );
}
