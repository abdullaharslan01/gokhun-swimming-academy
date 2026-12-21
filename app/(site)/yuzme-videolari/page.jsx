import { icerik } from '@/lib/depo';
import { akisSayfasi } from '@/lib/akis';
import { meta, koleksiyon, kirintiSemasi, tamUrl } from '@/lib/seo';
import { Sayfa, Ik, WaDugme } from '@/components/kabuk';
import { Profil, GaleriSekme, KesfetOgesi, Sonsuz } from '@/components/bolumler';

const sayfaNo = async (sp) => Math.max(1, Number((await sp)?.sayfa) || 1);

export async function generateMetadata({ searchParams }) {
  const n = await sayfaNo(searchParams);
  return meta({
    yolu: n > 1 ? `/yuzme-videolari/?sayfa=${n}` : '/yuzme-videolari/',
    baslik: `Yüzme Dersi Videoları | Ankara’da Derslerden Kareler${n > 1 ? ` (${n}. sayfa)` : ''} – Gökhun Swimming`,
    aciklama: 'Ankara Eryaman ve Batıkent’te Gökhun Swimming yüzme derslerinden kısa videolar ve fotoğraflar: suya alışma, nefes çalışması, tahta ile ayak vuruşu, serbest stil.',
  });
}

export default async function VideoSayfasi({ searchParams }) {
  const n = await sayfaNo(searchParams);
  const { ogeler, devam, toplam } = akisSayfasi('kesfet', n);
  const v = icerik();
  const sema = [
    {
      ...koleksiyon('Yüzme dersi videoları', '/yuzme-videolari/'),
      hasPart: v.videolar.slice(0, 20).map((x) => ({ '@type': 'VideoObject', name: x.not || 'Yüzme dersinden', description: x.not || 'Gökhun Swimming yüzme dersinden kısa video', contentUrl: tamUrl(x.src), thumbnailUrl: x.poster ? tamUrl(x.poster) : tamUrl('/img/logo-gokhun.jpg'), uploadDate: (x.tarih || v.guncelleme || '2026-12-01').slice(0, 10) })),
    },
    kirintiSemasi([['Ana sayfa', '/'], ['Yüzme videoları', '/yuzme-videolari/']]),
  ];
  return (
    <Sayfa yolu="/yuzme-videolari/" sema={sema}>
      <section className="sayfa-bas sayfa-bas--ortali">
        <div className="kap kap--dar">
          <nav className="kirinti" aria-label="Konum"><a href="/">Ana sayfa</a><span>/</span><a href="/galeri/">Galeri</a><span>/</span><span aria-current="page">Videolar</span></nav>
          <h1>Havuzdan <em>videolar</em></h1>
          <p className="hero__lead">Gökhun Hoca’nın derslerden paylaştığı kısa videolar ve fotoğraflar: suya alışma, nefes, tahta ile ayak vuruşu, serbest stil. Birine dokunun, sağa sola kaydırarak gezin.</p>
          <div className="satir satir--orta">
            <a className="btn btn--koyu" href={v.site.instagram} target="_blank" rel="noopener"><Ik ad="ig" />Instagram’da takip et</a>
            <WaDugme mesaj="Merhaba, videolarınızı gördüm; yüzme dersleri hakkında bilgi almak istiyorum.">Ders için yaz</WaDugme>
          </div>
        </div>
      </section>
      <section className="bolum bolum--ust0"><div className="kap kap--kesfet">
        <Profil />
        <GaleriSekme aktif="video" />
        {toplam ? (
          <Sonsuz tur="kesfet" sayfa={n} devam={devam} sinif="kesfet" grup="data-kesfet">
            {ogeler.map((o, i) => <KesfetOgesi key={`${n}-${i}`} o={o} />)}
          </Sonsuz>
        ) : <p className="orta">Henüz video eklenmedi.</p>}
      </div></section>
    </Sayfa>
  );
}
