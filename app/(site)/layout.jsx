import Script from 'next/script';
import { SPRITE } from '@/lib/svg';
import '../site.css';

// İçerik panelden değiştiği için her istek o anki içerikle sunucuda üretilir
export const dynamic = 'force-dynamic';

export default function SiteYerlesimi({ children }) {
  const v = process.env.SURUM;
  return (
    <>
      <link rel="preload" href="/fonts/vurgu-italic.woff2" as="font" type="font/woff2" crossOrigin="" />
      <div aria-hidden="true" style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }} dangerouslySetInnerHTML={{ __html: SPRITE }} />
      {children}
      <Script src={`/js/whatsapp.js?v=${v}`} strategy="afterInteractive" />
      <Script src={`/js/site.js?v=${v}`} strategy="afterInteractive" />
    </>
  );
}
