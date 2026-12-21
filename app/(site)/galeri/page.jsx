import { icerik } from '@/lib/depo';
import { akisSayfasi } from '@/lib/akis';
import { meta, koleksiyon, kirintiSemasi, tamUrl } from '@/lib/seo';
import { Sayfa, Ik, WaDugme } from '@/components/kabuk';
import { Profil, GaleriSekme, IzgaraOgesi, Sonsuz } from '@/components/bolumler';

const sayfaNo = async (sp) => Math.max(1, Number((await sp)?.sayfa) || 1);

export async function generateMetadata({ searchParams }) {
  const n = await sayfaNo(searchParams);
  return meta({
    yolu: n > 1 ? `/galeri/?sayfa=${n}` : '/galeri/',
    baslik: `Yüzme Dersi Fotoğrafları | Ankara Havuzdan Kareler${n > 1 ? ` (${n}. sayfa)` : ''} – Gökhun Swimming`,
    aciklama: 'Gökhun Swimming yüzme derslerinden fotoğraflar: Eryaman ve Batıkent havuzlarında yetişkin, kadın ve çocuk öğrencilerle derslerden kareler.',
    gorsel: icerik().galeri[0]?.src,
  });
}

export default async function GaleriSayfasi({ searchParams }) {
  const n = await sayfaNo(searchParams);
  const { ogeler, devam, toplam } = akisSayfasi('galeri', n);
  const v = icerik();
  const sema = [
    { ...koleksiyon('Yüzme dersi fotoğrafları', '/galeri/'), image: ogeler.slice(0, 12).map((f) => ({ '@type': 'ImageObject', contentUrl: tamUrl(f.src), caption: f.alt || undefined })) },
    kirintiSemasi([['Ana sayfa', '/'], ['Galeri', '/galeri/']]),
  ];
  return (
    <Sayfa yolu="/galeri/" sema={sema}>
      <section className="sayfa-bas sayfa-bas--ortali">
        <div className="kap kap--dar">
          <nav className="kirinti" aria-label="Konum"><a href="/">Ana sayfa</a><span>/</span><span aria-current="page">Galeri</span></nav>
          <h1>Havuzdan <em>fotoğraflar</em></h1>
          <p className="hero__lead">Derslerden kareler: suya alışma, tahta ile ayak vuruşu, serbest stil ve daha fazlası. Birine dokunun, sağa sola kaydırarak gezin.</p>
          <div className="satir satir--orta">
            <a className="btn btn--koyu" href={v.site.instagram} target="_blank" rel="noopener"><Ik ad="ig" />Instagram’da takip et</a>
            <WaDugme mesaj="Merhaba, fotoğraflarınızı gördüm; yüzme dersleri hakkında bilgi almak istiyorum.">Ders için yaz</WaDugme>
          </div>
        </div>
      </section>
      <section className="bolum bolum--ust0"><div className="kap kap--kesfet">
        <Profil />
        <GaleriSekme aktif="foto" />
        {toplam ? (
          <Sonsuz tur="galeri" sayfa={n} devam={devam} sinif="izgara" grup="data-galeri">
            {ogeler.map((f, i) => <IzgaraOgesi key={`${n}-${i}`} f={f} />)}
          </Sonsuz>
        ) : <p className="orta">Henüz fotoğraf eklenmedi.</p>}
      </div></section>
    </Sayfa>
  );
}
