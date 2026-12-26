'use client';
import { useState } from 'react';

export default function Giris() {
  const [hata, setHata] = useState('');
  const [bekle, setBekle] = useState(false);
  const gonder = async (e) => {
    e.preventDefault();
    setBekle(true); setHata('');
    const f = new FormData(e.currentTarget);
    try {
      const r = await fetch('/api/panel/giris/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ kullanici: f.get('kullanici'), sifre: f.get('sifre') }) })
        .catch(() => { throw new Error('Bağlantı kurulamadı. İnternetinizi kontrol edip tekrar deneyin.'); });
      const v = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(v.hata || 'Giriş yapılamadı.');
      location.reload();
    } catch (er) { setHata(er.message); setBekle(false); }
  };
  return (
    <main className="giris-sayfa">
      <form className="giris" onSubmit={gonder}>
        <img src="/img/logo-gokhun.jpg" alt="" width="64" height="64" />
        <h1>Panele giriş</h1>
        <p className="ipucu">Fotoğraf, video, yazı ve site metinlerini buradan değiştirebilirsiniz.</p>
        <label className="alan">Kullanıcı adı<input name="kullanici" autoComplete="username" required autoCapitalize="none" /></label>
        <label className="alan">Şifre<input name="sifre" type="password" autoComplete="current-password" required /></label>
        <button className="dugme dugme--genis" type="submit" disabled={bekle}>{bekle ? 'Giriş yapılıyor…' : 'Giriş yap'}</button>
        {hata ? <p className="hata" role="alert">{hata}</p> : null}
      </form>
    </main>
  );
}
