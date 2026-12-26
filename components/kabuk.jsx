// Her sayfada ortak: üst şerit, menü, havuz altlığı, WhatsApp asistanı, ışık kutusu, yapılandırılmış veri.
import { icerik } from '@/lib/depo';
import { LOGO_SVG } from '@/lib/svg';
import { waLink } from '@/lib/yardimci';
import { FOTO_OLCU } from '@/icerik/site.mjs';

export const Ik = ({ ad, sinif = '' }) => (
  <svg className={`ik ${sinif}`.trim()} aria-hidden="true"><use href={`#i-${ad}`} /></svg>
);

export const Logo = () => <span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: LOGO_SVG }} />;

// Paketteki /img/foto/ görsellerinin 800 px kopyası var; telefonda o iner. Yüklenen fotoğraflar tek boy. (Pages demosu srcset adreslerini çeviremez.)
export const fotoSet = (src = '') => {
  const ad = /^\/img\/foto\/([\w-]+)\.webp$/.exec(src)?.[1]; const en = FOTO_OLCU[ad]?.[0];
  return en && process.env.TEK_SAYFA !== '1' ? `/img/foto/${ad}-800.webp 800w, ${src} ${en}w` : undefined;
};

export const Marka = ({ acik = false }) => {
  const [ilk, ...son] = icerik().site.ad.split(' ');
  return (
    <a className={`marka${acik ? ' marka--acik' : ''}`} href="/" aria-label={acik ? undefined : `${icerik().site.ad} ana sayfa`}>
      <Logo /><span><b>{ilk}</b>{' '}<small lang="en">{son.join(' ')}</small></span>
    </a>
  );
};

export const WaDugme = ({ mesaj, sinif = 'btn btn--wa', tur, children }) => (
  <a className={sinif} href={waLink(icerik().site.whatsapp, mesaj)} data-wa-open={tur || ''} target="_blank" rel="noopener">
    <Ik ad="wa" />{children}
  </a>
);

// **kalın** yazımını destekleyen düz metin
export function Zengin({ metin = '' }) {
  return String(metin).split(/\*\*(.+?)\*\*/g).map((p, i) => (i % 2 ? <strong key={i}>{p}</strong> : p));
}

// Başlıkta bir kelimeyi eğik (vurgulu) gösterir
export function Vurgulu({ metin = '', vurgu = '' }) {
  const i = vurgu ? metin.indexOf(vurgu) : -1;
  if (i < 0) return metin;
  return <>{metin.slice(0, i)}<em>{vurgu}</em>{metin.slice(i + vurgu.length)}</>;
}

export const LdJson = ({ grafik }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': grafik }).replace(/</g, '\\u003c') }} />
);

function Ust({ aktif }) {
  const { site, hizmetler } = icerik();
  const NAV = [
    ['Dersler', null, hizmetler.map((h) => [h.menu, `/${h.slug}/`])],
    ['Seviyeler', '/#seviyeler'],
    ['Gelişimler', '/ogrenci-gelisimleri/'],
    ['Galeri', '/galeri/', null, ['/galeri/', '/yuzme-videolari/']],
    ['Eğitmenler', '/#egitmenler'],
    ['Blog', '/blog/', null, ['/blog/']],
    ['İletişim', '#iletisim'],
  ];
  const suanki = (p, esler) => (aktif === p || esler?.some((e) => aktif?.startsWith(e)) ? 'page' : undefined);
  return (
    <>
      <a className="atla" href="#icerik">İçeriğe geç</a>
      <div className="seritust"><div className="kap">
        <span><Ik ad="pin" />{site.bolgeYazi}</span>
        <span className="seritust__sag">
          <a href={`tel:${site.telefon}`}><Ik ad="tel" />{site.telefonYazi}</a>
          <a href={site.instagram} target="_blank" rel="noopener"><Ik ad="ig" />{site.instagramKullanici}</a>
        </span>
      </div></div>
      <header className="ust" data-ust="">
        <div className="kap ust__ic">
          <Marka />
          <nav className="nav" aria-label="Ana menü" data-nav="">
            <ul>
              {NAV.map(([ad, p, alt, esler]) => (alt ? (
                <li className="nav__acilir" key={ad}>
                  <button type="button" className="nav__btn" aria-expanded="false">{ad}<svg className="ik" aria-hidden="true" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" /></svg></button>
                  <ul>{alt.map(([a, q]) => <li key={q}><a href={q} aria-current={suanki(q)}>{a}</a></li>)}</ul>
                </li>
              ) : <li key={ad}><a href={p} aria-current={suanki(p, esler)}>{ad}</a></li>))}
            </ul>
            <WaDugme sinif="btn btn--wa nav__wa">WhatsApp’tan yaz</WaDugme>
          </nav>
          <WaDugme sinif="btn btn--wa ust__wa"><span>Ders için yaz</span></WaDugme>
          <button className="burger" type="button" aria-label="Menüyü aç" aria-expanded="false" data-burger=""><span /><span /></button>
        </div>
      </header>
    </>
  );
}

const buyukBas = (s) => s.charAt(0).toLocaleUpperCase('tr') + s.slice(1);

function HavuzAlt() {
  const { site, ana, hizmetler, havuzlar } = icerik();
  return (
    <footer className="havuz" id="iletisim">
      <div className="havuz__dalga" aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none"><path className="d1" d="M0 60c120-30 240-30 360 0s240 30 360 0 240-30 360 0 240 30 360 0v60H0z" /><path className="d2" d="M0 70c120 25 240 25 360 0s240-25 360 0 240 25 360 0 240-25 360 0v50H0z" /><path className="d3" d="M0 82c120-18 240-18 360 0s240 18 360 0 240-18 360 0 240 18 360 0v38H0z" /></svg>
      </div>
      <div className="havuz__su" aria-hidden="true">
        <i className="kostik k1" /><i className="kostik k2" /><i className="karolar" />
        {Array.from({ length: 14 }, (_, i) => <i key={i} className="kabarcik" style={{ '--x': `${(i * 7.3 + 3) % 100}%`, '--g': `${(i % 5) + 4}s`, '--b': `${(i * 0.7) % 6}s`, '--s': `${6 + (i % 4) * 3}px` }} />)}
      </div>
      <div className="kap havuz__ic">
        <div className="havuz__cta">
          <p className="kicker kicker--acik"><Ik ad="dalga" />Suya birlikte girelim</p>
          <h2>{ana.kapanisBaslik} <em>{ana.kapanisVurgu}</em></h2>
          <p>{ana.kapanisMetin}</p>
          <div className="satir">
            <WaDugme sinif="btn btn--wa btn--b">WhatsApp’tan yazın</WaDugme>
            <a className="btn btn--cam btn--b" href={`tel:${site.telefon}`}><Ik ad="tel" />{site.telefonYazi}</a>
          </div>
        </div>
        <div className="kulvar-halati" aria-hidden="true" />
        <div className="havuz__kolonlar">
          <div className="havuz__marka">
            <Marka acik />
            <p>{site.altYazi}</p>
            <a className="ig-link" href={site.instagram} target="_blank" rel="noopener"><Ik ad="ig" />{site.instagramKullanici}</a>
          </div>
          <nav aria-label="Dersler"><h3>Dersler</h3><ul>{hizmetler.map((h) => <li key={h.slug}><a href={`/${h.slug}/`}>{buyukBas(h.baslik.split(':')[0].replace('Ankara’da ', ''))}</a></li>)}</ul></nav>
          <nav aria-label="Site"><h3>Keşfet</h3><ul>
            <li><a href="/eryaman-yuzme-kursu/">Eryaman yüzme kursu</a></li>
            <li><a href="/#ucretler">Ücret ve kayıt</a></li>
            <li><a href="/ogrenci-gelisimleri/">Öğrenci gelişimleri</a></li>
            <li><a href="/galeri/">Fotoğraf galerisi</a></li>
            <li><a href="/yuzme-videolari/">Yüzme videoları</a></li>
            <li><a href="/#seviyeler">Seviyeler</a></li>
            <li><a href="/#egitmenler">Eğitmenler</a></li>
            <li><a href="/blog/">Yüzme rehberi (blog)</a></li>
            <li><a href="/#sss">Sık sorulan sorular</a></li>
          </ul></nav>
          <div><h3>Havuzlar</h3>
            <ul className="havuz__adres">{havuzlar.map((h, i) => <li key={i}><a href={h.harita || '#'} target="_blank" rel="noopener"><Ik ad="pin" /><span><b>{h.ad}</b>{h.adres}</span></a></li>)}</ul>
            <p className="havuz__tel"><a href={`tel:${site.telefon}`}>{site.telefonYazi}</a>{site.eposta ? <><br /><a href={`mailto:${site.eposta}`}>{site.eposta}</a></> : null}</p>
          </div>
        </div>
        <div className="havuz__alt"><span>© {new Date().getFullYear()} {site.ad} · Ankara · <a href="/gizlilik/">Gizlilik</a></span>{site.fotoKredi ? <span>{site.fotoKredi}</span> : null}</div>
      </div>
    </footer>
  );
}

function WaPencere({ tur = '' }) {
  const { site } = icerik();
  return (
    <>
      <button className="wa-fab" type="button" aria-label="WhatsApp asistanını aç" data-wa-open="" data-wa-fab=""><Ik ad="wa" /><span className="wa-fab__rozet" aria-hidden="true" /><span className="wa-fab__ipucu" aria-hidden="true">Ders için bize yazın 👋</span></button>
      <section className="wa" role="dialog" aria-modal="false" aria-label="WhatsApp ders asistanı" tabIndex={-1} data-wa="" data-numara={site.whatsapp} data-tur={tur}>
        <header className="wa__bas">
          <span className="wa__avatar"><Logo /></span>
          <span className="wa__kim"><b>{site.ad}</b><small>WhatsApp’tan yanıt verir</small></span>
          <button className="wa__kapat" type="button" aria-label="Sohbeti kapat" data-wa-kapat="">×</button>
        </header>
        <div className="wa__govde" data-wa-govde="" aria-live="polite" />
        <form className="wa__alt" data-wa-form="" hidden>
          <label className="gizli" htmlFor="wa-girdi">Mesajınız</label>
          <input id="wa-girdi" name="mesaj" autoComplete="off" placeholder="Bir mesaj yazın…" data-wa-girdi="" />
          <button className="wa__gonder" type="submit" aria-label="Gönder"><Ik ad="send" /></button>
        </form>
        <a className="wa__dogrudan" href={waLink(site.whatsapp)} target="_blank" rel="noopener">Doğrudan WhatsApp’ı aç →</a>
        <p className="wa__gizlilik">Siz göndermeden yanıtlarınız bize ulaşmaz. <a href="/gizlilik/">Gizlilik</a></p>
      </section>
    </>
  );
}

const Isik = () => (
  <div className="isik" data-isik="" hidden role="dialog" aria-modal="true" aria-label="Görsel">
    <span className="isik__sayac" data-isik-sayac="" />
    <button className="isik__kapat" type="button" aria-label="Kapat" data-isik-kapat="">×</button>
    <button className="isik__ok isik__ok--sol" type="button" aria-label="Önceki" data-isik-onceki="">‹</button>
    <figure className="isik__sahne" data-isik-sahne="" />
    <button className="isik__ok isik__ok--sag" type="button" aria-label="Sonraki" data-isik-sonraki="">›</button>
  </div>
);

export function Sayfa({ yolu, tur = '', sema, children }) {
  return (
    <>
      <Ust aktif={yolu} />
      <main id="icerik">{children}</main>
      <HavuzAlt />
      <WaPencere tur={tur} />
      <Isik />
      {sema?.length ? <LdJson grafik={sema} /> : null}
    </>
  );
}
