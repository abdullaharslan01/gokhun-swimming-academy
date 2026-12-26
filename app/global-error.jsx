'use client';
// Beklenmedik hata ekranı. İçerik okunamıyor olabilir: iletişim bilgileri burada sabit yazılı.
export default function Hata() {
  const dugme = { display: 'block', marginTop: 12, padding: '14px 20px', borderRadius: 12, background: '#fff', color: '#0d2b55', fontWeight: 700, textDecoration: 'none' };
  return (
    <html lang="tr">
      <body style={{ margin: 0, minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#0d2b55', color: '#fff', font: '18px/1.6 system-ui, sans-serif', textAlign: 'center' }}>
        <title>Bir sorun oluştu | Gökhun Swimming</title>
        <main style={{ padding: 24, maxWidth: 460 }}>
          <h1 style={{ fontSize: 28, lineHeight: 1.25, margin: '0 0 12px' }}>Bir sorun oluştu</h1>
          <p>Sayfa şu anda açılamadı. Yeniden deneyin ya da bize doğrudan ulaşın.</p>
          <a style={dugme} href="">Yeniden dene</a>
          <a style={dugme} href="https://wa.me/905428980601">WhatsApp’tan yazın</a>
          <a style={dugme} href="tel:+905428980601">0542 898 06 01</a>
        </main>
      </body>
    </html>
  );
}
