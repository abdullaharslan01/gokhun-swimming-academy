import { icerik } from '@/lib/depo';
import { notFound } from 'next/navigation';
import { akisSayfasi, ornekVar, yuklenmis } from '@/lib/akis';
import { sayfaNo } from '@/lib/yardimci';
import { meta, koleksiyon, kirintiSemasi, yayinciSemasi, tamUrl } from '@/lib/seo';
import { Sayfa, Ik, WaDugme } from '@/components/kabuk';
import { Profil, GaleriSekme, KesfetOgesi, Sonsuz } from '@/components/bolumler';

const oku = async (sp) => {
  const n = sayfaNo((await sp)?.sayfa);
  const akis = akisSayfasi('kesfet', n);
  if (n > 1 && !akis.ogeler.length) notFound();
  return { n, yolu: n > 1 ? `/yuzme-videolari/?sayfa=${n}` : '/yuzme-videolari/', ornek: ornekVar([...icerik().videolar, ...icerik().galeri]), ...akis };
};

export async function generateMetadata({ searchParams }) {
  const { n, yolu, ornek } = await oku(searchParams);
  return meta({
    yolu,
    baslik: `${ornek ? 'Yüzme Videoları' : 'Yüzme Dersi Videoları, Ankara'}${n > 1 ? ` (${n}. sayfa)` : ''} | Gökhun Swimming`,
    aciklama: ornek
      ? 'Kısa yüzme videoları: suya alışma, nefes çalışması, tahta ile ayak vuruşu, kulvarda antrenman. Bir kısmı örnek görüntüdür.'
      : 'Ankara Eryaman ve Batıkent’te Gökhun Swimming yüzme derslerinden kısa videolar: suya alışma, nefes çalışması, tahta ile ayak vuruşu, serbest stil.',
  });
}

export default async function VideoSayfasi({ searchParams }) {
  const { n, yolu, ornek, ogeler, devam, toplam } = await oku(searchParams);
  const v = icerik();
  // Google video verisi yalnız yüklenmiş ve tarihi belli videolar için (örnek dosyalar girmez)
  const videolar = v.videolar.filter((x) => yuklenmis(x.src) && x.tarih).slice(0, 20);
  const sema = [
    {
      ...koleksiyon('Yüzme videoları', yolu),
      hasPart: videolar.length ? videolar.map((x) => ({ '@type': 'VideoObject', name: x.not || 'Yüzme dersinden', description: `${x.not ? `${x.not}: ` : ''}Gökhun Swimming yüzme dersinden kısa video`, contentUrl: tamUrl(x.src), thumbnailUrl: x.poster ? tamUrl(x.poster) : tamUrl('/img/logo-gokhun.jpg'), uploadDate: `${x.tarih}T12:00:00+03:00` })) : undefined,
    },
    kirintiSemasi([['Ana sayfa', '/'], ['Galeri', '/galeri/'], ['Yüzme videoları', '/yuzme-videolari/']]),
    yayinciSemasi(),
  ];
  return (
    <Sayfa yolu="/yuzme-videolari/" sema={sema}>
      <section className="sayfa-bas sayfa-bas--ortali">
        <div className="kap kap--dar">
          <nav className="kirinti" aria-label="Konum"><a href="/">Ana sayfa</a><span>/</span><a href="/galeri/">Galeri</a><span>/</span><span aria-current="page">Videolar</span></nav>
          <h1>Havuzdan <em>videolar</em></h1>
          <p className="hero__lead">{ornek ? 'Kısa yüzme videoları' : 'Gökhun Hoca’nın derslerden paylaştığı kısa videolar'}: suya alışma, nefes, tahta ile ayak vuruşu, serbest stil. Birine dokunun, sağa sola kaydırarak gezin.</p>
          <div className="satir satir--orta">
            <a className="btn btn--koyu" href={v.site.instagram} target="_blank" rel="noopener"><Ik ad="ig" />Instagram’da takip et</a>
            <WaDugme mesaj="Merhaba, videolarınızı gördüm; yüzme dersleri hakkında bilgi almak istiyorum.">Ders için yaz</WaDugme>
          </div>
        </div>
      </section>
      <section className="bolum bolum--ust0"><div className="kap kap--kesfet">
        <Profil ornek={ornek} />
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
