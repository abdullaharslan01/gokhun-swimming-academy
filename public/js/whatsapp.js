// WhatsApp ders asistanı (Marehan'daki asistanın yüzme dersine uyarlanmış hâli).
// Birkaç hızlı soruyla mesajı hazırlar ve wa.me ile Gökhun Hoca'nın WhatsApp'ına hazır metinle gönderir. Sunucu gerektirmez.
(() => {
  const kok = document.querySelector('[data-wa]');
  if (!kok) return;
  const govde = kok.querySelector('[data-wa-govde]');
  const form = kok.querySelector('[data-wa-form]');
  const girdi = kok.querySelector('[data-wa-girdi]');
  const numara = kok.dataset.numara;
  const fab = document.querySelector('[data-wa-fab]');

  const KIM = ['Kendim için (yetişkin)', 'Kadın eğitmen istiyorum', 'Çocuğum için', 'Sadece bir sorum var'];
  const YAS = ['4–6 yaş', '7–10 yaş', '11–14 yaş', '15–17 yaş'];
  const SEVIYE = ['Hiç bilmiyorum', 'Sudan korkuyorum', 'Biraz yüzebiliyorum', 'Tekniğimi geliştirmek istiyorum'];
  const DERS = ['Birebir ders', 'Grup dersi', 'Henüz karar vermedim'];
  const EGITMEN = ['Kadın eğitmen (Nefise Hoca)', 'Gökhun Hoca', 'Fark etmez'];
  const HAVUZ = ['Eryaman (metro yanı)', 'Batıkent', 'Fark etmez'];
  const ZAMAN = ['Hafta içi gündüz', 'Hafta içi akşam', 'Hafta sonu', 'Esneğim'];
  // Sayfadan gelen ön seçim (hizmet sayfaları): "Kadın eğitmen", "Çocuk", "Yetişkin". Özel derste kimin için olduğu sorulur.
  const ON = { 'Kadın eğitmen': KIM[1], 'Çocuk': KIM[2], 'Yetişkin': KIM[0] };
  // Sayfadan gelen ders türü (grup dersi sayfası, özel ders sayfası)
  const ON_DERS = { 'Grup': DERS[1], 'Özel ders': DERS[0] };

  const t = {};
  let adim = 'kim';
  let basladi = false;
  let sonTur = '';
  let sohbet = 0; // baştan başlayınca artar; eski sohbetin yolda kalan mesajları durur

  const saat = () => new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
  const asagi = () => govde.scrollTo({ top: govde.scrollHeight, behavior: 'smooth' });
  const balon = (metin, yon = 'gelen') => {
    const b = document.createElement('div');
    b.className = `mesaj mesaj--${yon}`;
    b.textContent = metin;
    const z = document.createElement('time');
    z.textContent = saat();
    b.append(z);
    govde.append(b);
    asagi();
  };
  const yaziyor = (ms) => new Promise((r) => {
    const y = document.createElement('div');
    y.className = 'mesaj mesaj--gelen yaziyor';
    y.innerHTML = '<i></i><i></i><i></i>';
    govde.append(y); asagi();
    setTimeout(() => { y.remove(); r(); }, ms);
  });
  const bot = async (...metinler) => {
    const bu = sohbet;
    for (const m of metinler) {
      await yaziyor(450 + Math.min(m.length * 7, 650));
      if (bu !== sohbet) return new Promise(() => {});
      balon(m);
    }
  };
  const hizli = (secenekler, sec) => {
    const k = document.createElement('div');
    k.className = 'wa__hizli';
    secenekler.forEach((s) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = s;
      b.onclick = () => { k.remove(); kok.focus({ preventScroll: true }); balon(s, 'giden'); sec(s); }; // odak silinen düğmeyle kaybolmasın
      k.append(b);
    });
    govde.append(k); asagi();
  };

  // Yazma kutusu yalnız yazı beklenen adımda görünür (isim, soru, not); düğmeyle cevaplanan adımlarda kapalıdır
  const yaz = (ipucu) => {
    form.hidden = false;
    girdi.placeholder = ipucu;
    asagi();
    if (!matchMedia('(max-width: 640px)').matches) girdi.focus({ preventScroll: true });
  };
  const yazma = () => { girdi.value = ''; girdi.blur(); form.hidden = true; };

  const mesaj = () => {
    const s = ['Merhaba Gökhun Hoca, web sitenizden yazıyorum.'];
    if (t.kim) s.push(`• Ders: ${t.kim === KIM[1] ? 'Kendim için (kadın öğrenci)' : t.kim}`);
    if (t.yas) s.push(`• Çocuğun yaşı: ${t.yas}`);
    if (t.seviye) s.push(`• Seviye: ${t.seviye}`);
    if (t.ders) s.push(`• Ders türü: ${t.ders}`);
    if (t.egitmen) s.push(`• Eğitmen tercihi: ${t.egitmen}`);
    if (t.havuz) s.push(`• Havuz: ${t.havuz}`);
    if (t.zaman) s.push(`• Uygun zaman: ${t.zaman}`);
    if (t.isim) s.push(`• İsim: ${t.isim}`);
    if (t.not) s.push(`• Not: ${t.not}`);
    if (t.soru) s.push(`• Sorum: ${t.soru}`);
    else s.push('', 'Ders programı ve ücretler hakkında bilgi alabilir miyim?');
    return s.join('\n');
  };
  const waUrl = (m) => `https://wa.me/${numara}?text=${encodeURIComponent(m)}`;

  const sor = async () => {
    if (adim === 'kim') {
      await bot('Ders kimin için olacak?');
      hizli(KIM, (s) => {
        if (s === KIM[3]) { adim = 'soru'; return sor(); }
        t.kim = s;
        if (s === KIM[1]) t.egitmen = EGITMEN[0];
        adim = s === KIM[2] ? 'yas' : 'seviye'; sor();
      });
    } else if (adim === 'yas') {
      await bot('Çocuğunuz kaç yaşında?');
      hizli(YAS, (s) => { t.yas = s; adim = 'seviye'; sor(); });
    } else if (adim === 'seviye') {
      await bot(t.yas ? 'Çocuğunuz şu an suyla nasıl?' : 'Yüzmeyle aranız nasıl? Ne cevap verirseniz verin, başlangıcı ona göre planlıyoruz 🙂');
      hizli(SEVIYE, (s) => {
        t.seviye = s;
        adim = t.ders ? (t.egitmen ? 'havuz' : 'egitmen') : 'ders';
        if (s === SEVIYE[1]) bot('Çok normal, en çok çalıştığımız konu bu. Sığ bölümde, nefesle ve sizin temponuzda başlıyoruz.').then(sor);
        else sor();
      });
    } else if (adim === 'ders') {
      await bot(t.seviye === SEVIYE[1] ? 'Birebir mi, grup dersi mi? Su korkusu varsa başlangıçta birebiri öneriyoruz.' : 'Birebir mi, grup dersi mi düşünüyorsunuz?');
      hizli(DERS, (s) => { t.ders = s; adim = t.egitmen ? 'havuz' : 'egitmen'; sor(); });
    } else if (adim === 'egitmen') {
      await bot('Eğitmen tercihiniz var mı?');
      hizli(EGITMEN, (s) => { t.egitmen = s; adim = 'havuz'; sor(); });
    } else if (adim === 'havuz') {
      await bot('Hangi havuz size daha yakın? 📍');
      hizli(HAVUZ, (s) => { t.havuz = s; adim = 'zaman'; sor(); });
    } else if (adim === 'zaman') {
      await bot('Hangi zamanlar size uygun?');
      hizli(ZAMAN, (s) => { t.zaman = s; adim = 'isim'; sor(); });
    } else if (adim === 'soru') {
      await bot('Tabii, sorunuzu aşağıya yazın 👇');
      yaz('Sorunuz…');
    } else if (adim === 'isim') {
      await bot('Size nasıl hitap edelim? İsminizi aşağıya yazabilirsiniz (isteğe bağlı).');
      hizli(['Geç'], () => { yazma(); adim = 'ozet'; sor(); });
      yaz('İsminiz…');
    } else if (adim === 'ozet') {
      const m = mesaj();
      await bot('Teşekkürler! Mesajınız hazır 👇', m);
      const k = document.createElement('div');
      k.className = 'wa__hizli';
      const bas = document.createElement('button');
      bas.type = 'button'; bas.textContent = 'Baştan başla';
      bas.onclick = () => { k.remove(); kok.focus({ preventScroll: true }); yazma(); Object.keys(t).forEach((x) => delete t[x]); adim = 'kim'; sonTur = ''; sor(); };
      const git = document.createElement('a');
      git.className = 'btn btn--wa'; git.href = waUrl(m); git.target = '_blank'; git.rel = 'noopener';
      git.textContent = 'WhatsApp’ta gönder →';
      k.append(bas);
      if (!t.not && !t.soru) {
        const not = document.createElement('button');
        not.type = 'button'; not.textContent = 'Not ekle';
        not.onclick = () => { not.remove(); adim = 'not'; yaz('Eklemek istediğiniz not…'); };
        k.append(not);
      }
      k.append(git);
      govde.append(k); asagi();
    }
  };

  let onceki = null; // sohbet kapanınca odak onu açan düğmeye döner
  const ac = async (onSecim) => {
    if (!document.body.classList.contains('wa-acik')) onceki = document.activeElement;
    document.body.classList.add('wa-acik');
    kok.focus({ preventScroll: true });
    fab?.classList.remove('ipucu');
    const tur = onSecim || (basladi ? '' : kok.dataset.tur);
    if (basladi && (!tur || tur === sonTur)) return;
    if (basladi) { sohbet += 1; yazma(); govde.replaceChildren(); Object.keys(t).forEach((x) => delete t[x]); adim = 'kim'; }
    basladi = true; sonTur = tur;
    await bot('Merhaba 👋 Gökhun Swimming’e hoş geldiniz.', 'Birkaç kısa soruyla mesajınızı hazırlayalım; tek dokunuşla WhatsApp’tan gönderirsiniz.');
    if (ON_DERS[tur]) t.ders = ON_DERS[tur];
    const secim = ON[tur];
    if (secim) {
      t.kim = secim;
      if (secim === KIM[1]) t.egitmen = EGITMEN[0];
      balon(secim, 'giden');
      adim = secim === KIM[2] ? 'yas' : 'seviye';
    }
    sor();
  };
  const kapat = () => { document.body.classList.remove('wa-acik', 'wa-klavye'); girdi.blur(); onceki?.focus?.({ preventScroll: true }); if (document.activeElement !== onceki) fab?.focus({ preventScroll: true }); };

  // Telefonda tam ekran: pencere klavyenin üstündeki görünen alana oturur (iPhone Safari için visualViewport ölçülür)
  const vv = window.visualViewport;
  const telefon = matchMedia('(max-width: 640px)');
  const sigdir = () => {
    if (!vv || !telefon.matches || !document.body.classList.contains('wa-acik')) return;
    if (innerHeight - vv.height > 1 || vv.offsetTop > 0) {
      kok.style.setProperty('--wa-h', `${Math.round(vv.height)}px`);
      kok.style.setProperty('--wa-ust', `${Math.round(vv.offsetTop)}px`);
    } else { kok.style.removeProperty('--wa-h'); kok.style.removeProperty('--wa-ust'); }
    asagi();
  };
  let olcum = [];
  const tekrar = () => { olcum.forEach(clearTimeout); sigdir(); olcum = [80, 250, 500, 900].map((ms) => setTimeout(sigdir, ms)); };
  vv?.addEventListener('resize', sigdir);
  vv?.addEventListener('scroll', sigdir);
  girdi.addEventListener('focus', () => { if (telefon.matches) document.body.classList.add('wa-klavye'); tekrar(); });
  girdi.addEventListener('blur', () => { document.body.classList.remove('wa-klavye'); tekrar(); });

  // Sayfadaki bütün "WhatsApp'tan yaz" düğmeleri asistanı açar (JS yoksa doğrudan wa.me'ye gider)
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-wa-open]');
    if (!a || a.closest('[data-wa]')) return;
    e.preventDefault();
    ac(a.dataset.waOpen || undefined);
  });
  kok.querySelector('[data-wa-kapat]').addEventListener('click', kapat);
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('wa-acik')) kapat(); });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = girdi.value.trim();
    if (!v) return;
    yazma(); kok.focus({ preventScroll: true });
    balon(v, 'giden');
    govde.querySelectorAll('.wa__hizli').forEach((q) => q.remove());
    if (adim === 'soru') { t.soru = v.slice(0, 500); adim = 'isim'; }
    else if (adim === 'isim') { t.isim = v.slice(0, 60); adim = 'ozet'; }
    else { t.not = v.slice(0, 500); adim = 'ozet'; }
    sor();
  });

  try {
    if (!sessionStorage.getItem('wa-ipucu')) {
      setTimeout(() => { fab?.classList.add('ipucu'); sessionStorage.setItem('wa-ipucu', '1'); }, 6000);
      setTimeout(() => fab?.classList.remove('ipucu'), 13000);
    }
  } catch { /* depolama kapalı olabilir */ }
})();
