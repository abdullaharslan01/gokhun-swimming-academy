import Script from 'next/script';
import { connection } from 'next/server';
import { SPRITE } from '@/lib/svg';
import { Sayfa, Ik, WaDugme } from '@/components/kabuk';
import './site.css';

export const metadata = { title: 'Sayfa bulunamadı | Gökhun Swimming', robots: { index: false } };

export default async function Bulunamadi() {
  await connection(); // iletişim bilgileri panelden değişebilir: her istekte üret
  const v = process.env.SURUM;
  return (
    <>
      <div aria-hidden="true" style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }} dangerouslySetInnerHTML={{ __html: SPRITE }} />
      <Sayfa yolu="">
        <section className="sayfa-bas sayfa-bas--ortali"><div className="kap kap--dar">
          <h1>Bu kulvar <em>boş</em></h1>
          <p className="hero__lead">Aradığınız sayfa bulunamadı. Ana sayfaya dönebilir ya da bize WhatsApp’tan yazabilirsiniz.</p>
          <div className="satir satir--orta">
            <a className="btn btn--koyu btn--b" href="/">Ana sayfa</a>
            <a className="btn btn--cizgi btn--b" href="/galeri/"><Ik ad="dalga" />Galeri</a>
            <WaDugme sinif="btn btn--wa btn--b">WhatsApp</WaDugme>
          </div>
        </div></section>
      </Sayfa>
      <Script src={`/js/whatsapp.js?v=${v}`} strategy="afterInteractive" />
      <Script src={`/js/site.js?v=${v}`} strategy="afterInteractive" />
    </>
  );
}
