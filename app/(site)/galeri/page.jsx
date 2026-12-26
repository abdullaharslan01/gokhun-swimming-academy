import { icerik } from '@/lib/depo';
import { notFound } from 'next/navigation';
import { akisSayfasi, ornekVar, yuklenmis } from '@/lib/akis';
import { sayfaNo } from '@/lib/yardimci';
import { meta, koleksiyon, kirintiSemasi, yayinciSemasi, tamUrl } from '@/lib/seo';
import { Sayfa, Ik, WaDugme } from '@/components/kabuk';
import { Profil, GaleriSekme, IzgaraOgesi, Sonsuz } from '@/components/bolumler';

const oku = async (sp) => {
  const n = sayfaNo((await sp)?.sayfa);
  const akis = akisSayfasi('galeri', n);
  if (n > 1 && !akis.ogeler.length) notFound();
  return { n, yolu: n > 1 ? `/galeri/?sayfa=${n}` : '/galeri/', ornek: ornekVar(icerik().galeri), ...akis };
};

export async function generateMetadata({ searchParams }) {
  const { n, yolu, ornek } = await oku(searchParams);
  return meta({
    yolu,
    baslik: `${ornek ? 'Yüzme Fotoğrafları' : 'Yüzme Dersi Fotoğrafları, Ankara'}${n > 1 ? ` (${n}. sayfa)` : ''} | Gökhun Swimming`,
    aciklama: ornek
      ? 'Yüzme fotoğrafları: suya alışma, tahta ile ayak vuruşu, serbest stil, kelebek ve su altı. Bir kısmı örnek görseldir.'
      : 'Gökhun Swimming yüzme derslerinden fotoğraflar: Eryaman ve Batıkent havuzlarında yetişkin, kadın ve çocuk öğrencilerle derslerden kareler.',
    gorsel: icerik().galeri.find((f) => yuklenmis(f.src))?.src,
  });
}

export default async function GaleriSayfasi({ searchParams }) {
  const { n, yolu, ornek, ogeler, devam, toplam } = await oku(searchParams);
  const v = icerik();
  const fotolar = ogeler.filter((f) => yuklenmis(f.src)).slice(0, 12);
  const sema = [
    { ...koleksiyon('Yüzme fotoğrafları', yolu), image: fotolar.length ? fotolar.map((f) => ({ '@type': 'ImageObject', contentUrl: tamUrl(f.src), caption: f.alt || undefined })) : undefined },
    kirintiSemasi([['Ana sayfa', '/'], ['Galeri', '/galeri/']]),
    yayinciSemasi(),
  ];
  return (
    <Sayfa yolu="/galeri/" sema={sema}>
      <section className="sayfa-bas sayfa-bas--ortali">
        <div className="kap kap--dar">
          <nav className="kirinti" aria-label="Konum"><a href="/">Ana sayfa</a><span>/</span><span aria-current="page">Galeri</span></nav>
          <h1>Havuzdan <em>fotoğraflar</em></h1>
          <p className="hero__lead">{ornek ? 'Havuzdan kareler' : 'Derslerden kareler'}: suya alışma, tahta ile ayak vuruşu, serbest stil ve daha fazlası. Birine dokunun, sağa sola kaydırarak gezin.</p>
          <div className="satir satir--orta">
            <a className="btn btn--koyu" href={v.site.instagram} target="_blank" rel="noopener"><Ik ad="ig" />Instagram’da takip et</a>
            <WaDugme mesaj="Merhaba, fotoğraflarınızı gördüm; yüzme dersleri hakkında bilgi almak istiyorum.">Ders için yaz</WaDugme>
          </div>
        </div>
      </section>
      <section className="bolum bolum--ust0"><div className="kap kap--kesfet">
        <Profil ornek={ornek} />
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
