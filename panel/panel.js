// Gökhun Swimming paneli. Her değişiklik anında kaydedilir; ayrıca "kaydet" düğmesi yok.
(() => {
  const $ = (s, k = document) => k.querySelector(s);
  const $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const API = 'api.php?islem=';
  let csrf = '';
  let veri = { videolar: [], galeri: [], gelisimler: [], sabit: {} };
  let taslak = []; // düzenlenen gelişimin medyası

  const durumEl = $('[data-durum]');
  let durumZaman;
  const durum = (m, tur = '') => { durumEl.textContent = m; durumEl.className = `durum goster ${tur}`; clearTimeout(durumZaman); durumZaman = setTimeout(() => durumEl.classList.remove('goster'), tur === 'hata' ? 6000 : 2200); };

  const istek = async (islem, govde) => {
    const r = await fetch(API + islem, { method: govde === undefined ? 'GET' : 'POST', headers: { 'X-CSRF': csrf, 'Content-Type': 'application/json' }, body: govde === undefined ? undefined : JSON.stringify(govde), credentials: 'same-origin' });
    const j = await r.json().catch(() => ({ hata: 'Sunucu yanıt vermedi.' }));
    if (!r.ok) throw new Error(j.hata || 'Bir hata oluştu.');
    return j;
  };
  // Dosya yükleme: ilerleme yüzdesi gösterilir (telefonda büyük videolar uzun sürebilir)
  const yukle = (dosya, ilerleme) => new Promise((coz, red) => {
    const x = new XMLHttpRequest();
    x.open('POST', API + 'yukle');
    x.setRequestHeader('X-CSRF', csrf);
    x.upload.onprogress = (e) => e.lengthComputable && ilerleme(Math.round((e.loaded / e.total) * 100));
    x.onload = () => { let j = {}; try { j = JSON.parse(x.responseText); } catch { /* */ } x.status === 200 ? coz(j) : red(new Error(j.hata || (x.status === 413 ? 'Dosya çok büyük.' : 'Yüklenemedi.'))); };
    x.onerror = () => red(new Error('Bağlantı koptu, tekrar deneyin.'));
    const f = new FormData(); f.append('dosya', dosya); x.send(f);
  });

  const kaydet = async () => {
    try { const j = await istek('kaydet', veri); veri = j.veri; durum('Kaydedildi ✓', 'ok'); } catch (e) { durum(e.message, 'hata'); }
    ciz();
  };

  // Birden çok dosyayı sırayla yükler; her biri için bir ilerleme satırı gösterir
  const cokluYukle = async (dosyalar, kap) => {
    const sonuc = [];
    for (const d of dosyalar) {
      const satir = document.createElement('li');
      satir.className = 'yukleniyor';
      satir.innerHTML = `<span>${esc(d.name)}</span><progress max="100" value="0"></progress>`;
      kap.prepend(satir);
      try { sonuc.push(await yukle(d, (p) => { $('progress', satir).value = p; })); } catch (e) { durum(`${d.name}: ${e.message}`, 'hata'); }
      satir.remove();
    }
    return sonuc;
  };

  const onizleme = (m) => (m.tip === 'video'
    ? `<video src="${esc(m.src)}#t=0.5" muted playsinline preload="metadata"></video><i class="rozet">Video</i>`
    : `<img src="${esc(m.src)}" alt="" loading="lazy">`);

  // ── Videolar ve galeri: aynı liste düzeni (sırala, açıklama yaz, sil) ──
  const IG = /^https:\/\/(www\.)?instagram\.com\/[^\s"'<>]+$/;
  const listeKur = (ad, { bos, link = false, sadeceVideo = false }) => {
    const ul = $(`[data-${ad}-liste]`);
    const ciz = () => {
      const l = veri[ad];
      ul.innerHTML = l.length ? l.map((m, i) => `<li class="oge" data-i="${i}">
        <div class="oge__gorsel">${onizleme(m)}</div>
        <div class="oge__alanlar"><input class="oge__not" value="${esc(m.not || '')}" placeholder="Açıklama (isteğe bağlı)" maxlength="160" data-alan="not">${link ? `<input class="oge__not" type="url" inputmode="url" value="${esc(m.link || '')}" placeholder="Instagram linki (isteğe bağlı)" maxlength="200" data-alan="link">` : ''}</div>
        <div class="oge__dugmeler"><button type="button" data-yukari aria-label="Yukarı" ${i ? '' : 'disabled'}>↑</button><button type="button" data-asagi aria-label="Aşağı" ${i < l.length - 1 ? '' : 'disabled'}>↓</button><button type="button" class="sil" data-sil>Sil</button></div>
      </li>`).join('') : `<li class="bos">${bos}</li>`;
    };
    ul.addEventListener('click', (e) => {
      const li = e.target.closest('[data-i]'); if (!li) return;
      const i = +li.dataset.i; const g = veri[ad];
      if (e.target.closest('[data-sil]')) { if (!confirm('Bu öğe siteden kaldırılsın mı?')) return; g.splice(i, 1); kaydet(); }
      if (e.target.closest('[data-yukari]') && i) { [g[i - 1], g[i]] = [g[i], g[i - 1]]; kaydet(); }
      if (e.target.closest('[data-asagi]') && i < g.length - 1) { [g[i + 1], g[i]] = [g[i], g[i + 1]]; kaydet(); }
    });
    ul.addEventListener('change', (e) => {
      const li = e.target.closest('[data-i]'); const alan = e.target.dataset.alan; if (!li || !alan) return;
      const deger = e.target.value.trim();
      if (alan === 'link' && deger && !IG.test(deger)) { durum('Instagram linki https://www.instagram.com/… ile başlamalı.', 'hata'); return; }
      veri[ad][+li.dataset.i][alan] = deger; kaydet();
    });
    $(`[data-${ad}-dosya]`).addEventListener('change', async (e) => {
      let dosyalar = [...e.target.files]; e.target.value = '';
      if (sadeceVideo) dosyalar = dosyalar.filter((d) => d.type.startsWith('video/') || /\.(mp4|mov|webm)$/i.test(d.name));
      const yeni = await cokluYukle(dosyalar, ul);
      if (!yeni.length) return;
      veri[ad].unshift(...yeni.map((y) => ({ tip: y.tip, src: y.src })));
      kaydet();
    });
    return ciz;
  };
  const videolarCiz = listeKur('videolar', { link: true, sadeceVideo: true, bos: 'Henüz video eklenmedi. Eklenene kadar sitede örnek videolar görünür.' });
  const galeriCiz = listeKur('galeri', { bos: 'Henüz galeriye bir şey eklenmedi. Eklenene kadar sitede örnek fotoğraflar görünür.' });

  // ── Öğrenci gelişimleri ──
  const form = $('[data-gelisim-form]');
  const taslakCiz = () => {
    $('[data-gelisim-medya]').innerHTML = taslak.map((m, i) => `<li data-i="${i}"><div class="oge__gorsel">${onizleme(m)}</div>
      <input value="${esc(m.an || '')}" placeholder="${i ? 'Bugün' : 'İlk ders'}" maxlength="40" data-an>
      <div class="oge__dugmeler"><button type="button" data-sol aria-label="Öne al" ${i ? '' : 'disabled'}>←</button><button type="button" class="sil" data-sil aria-label="Kaldır">✕</button></div></li>`).join('');
  };
  $('[data-gelisim-medya]').addEventListener('click', (e) => {
    const li = e.target.closest('[data-i]'); if (!li) return; const i = +li.dataset.i;
    if (e.target.closest('[data-sil]')) taslak.splice(i, 1);
    if (e.target.closest('[data-sol]') && i) [taslak[i - 1], taslak[i]] = [taslak[i], taslak[i - 1]];
    taslakCiz();
  });
  $('[data-gelisim-medya]').addEventListener('input', (e) => { const li = e.target.closest('[data-i]'); if (li && e.target.matches('[data-an]')) taslak[+li.dataset.i].an = e.target.value; });
  $('[data-gelisim-dosya]').addEventListener('change', async (e) => {
    const dosyalar = [...e.target.files]; e.target.value = '';
    const yeni = await cokluYukle(dosyalar, $('[data-gelisim-medya]'));
    yeni.forEach((y, k) => taslak.push({ tip: y.tip, src: y.src, an: taslak.length === 0 && k === 0 ? 'İlk ders' : '' }));
    if (taslak.length > 1 && !taslak[taslak.length - 1].an) taslak[taslak.length - 1].an = 'Bugün';
    taslakCiz();
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!taslak.length) { durum('En az bir fotoğraf ya da video ekleyin.', 'hata'); return; }
    const v = Object.fromEntries(new FormData(form));
    const kayit = { id: v.id || '', ad: v.ad, grup: v.grup, seviye: +v.seviye, not: v.not, tarih: v.tarih, medya: taslak };
    const i = veri.gelisimler.findIndex((g) => g.id && g.id === v.id);
    if (i >= 0) veri.gelisimler[i] = kayit; else veri.gelisimler.unshift(kayit);
    form.reset(); taslak = []; taslakCiz();
    $('[data-gelisim-kaydet]').textContent = 'Gelişimi kaydet';
    kaydet();
  });
  form.addEventListener('reset', () => { taslak = []; setTimeout(taslakCiz); form.elements.id.value = ''; $('[data-gelisim-kaydet]').textContent = 'Gelişimi kaydet'; });
  const SEV = ['', 'Damla', 'Dalga', 'Yunus', 'Kulaç', 'Usta'];
  const gelisimCiz = () => {
    const ul = $('[data-gelisim-liste]');
    ul.innerHTML = veri.gelisimler.length ? veri.gelisimler.map((g, i) => `<li class="oge oge--gelisim" data-i="${i}">
      <div class="kucukler kucukler--sabit">${g.medya.map((m) => `<div class="oge__gorsel">${onizleme(m)}</div>`).join('')}</div>
      <div class="oge__ic"><b>${esc(g.ad)}</b><small>${esc([g.grup, g.seviye ? `${g.seviye} · ${SEV[g.seviye]}` : '', g.tarih].filter(Boolean).join(' · '))}</small>${g.not ? `<p>${esc(g.not)}</p>` : ''}</div>
      <div class="oge__dugmeler"><button type="button" data-duzenle>Düzenle</button><button type="button" data-yukari aria-label="Yukarı" ${i ? '' : 'disabled'}>↑</button><button type="button" class="sil" data-sil>Sil</button></div>
    </li>`).join('') : '<li class="bos">Henüz gelişim eklenmedi. Eklenene kadar sitede “örnek kart” yazan üç kart görünür.</li>';
  };
  $('[data-gelisim-liste]').addEventListener('click', (e) => {
    const li = e.target.closest('[data-i]'); if (!li) return; const i = +li.dataset.i; const l = veri.gelisimler;
    if (e.target.closest('[data-sil]')) { if (!confirm(`${l[i].ad} gelişimi silinsin mi?`)) return; l.splice(i, 1); kaydet(); }
    if (e.target.closest('[data-yukari]') && i) { [l[i - 1], l[i]] = [l[i], l[i - 1]]; kaydet(); }
    if (e.target.closest('[data-duzenle]')) {
      const g = l[i];
      ['id', 'ad', 'grup', 'seviye', 'not', 'tarih'].forEach((k) => { form.elements[k].value = g[k] ?? ''; });
      form.elements.izin.checked = true;
      taslak = g.medya.map((m) => ({ ...m })); taslakCiz();
      $('[data-gelisim-kaydet]').textContent = 'Değişiklikleri kaydet';
      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  // ── Sabit fotoğraflar ──
  const SABIT = [['hero', 'Ana sayfa büyük fotoğraf', 'Yatay, ders sırasında çekilmiş bir fotoğraf'], ['gokhun', 'Gökhun Hoca portresi', 'Dikey, yüzü net görünen'], ['nefise', 'Nefise Hoca portresi', 'Dikey, yüzü net görünen']];
  const sabitCiz = () => {
    $('[data-sabit-liste]').innerHTML = SABIT.map(([k, ad, ipucu]) => `<li class="kart sabit" data-k="${k}">
      <div class="oge__gorsel oge__gorsel--buyuk">${veri.sabit?.[k] ? `<img src="${esc(veri.sabit[k])}" alt="">` : '<span>Varsayılan görsel</span>'}</div>
      <div><b>${ad}</b><small>${ipucu}</small>
      <div class="satir"><label class="yukle yukle--kucuk"><input type="file" accept="image/*" data-sabit-dosya><span>${veri.sabit?.[k] ? 'Değiştir' : 'Fotoğraf seç'}</span></label>${veri.sabit?.[k] ? '<button type="button" class="dugme dugme--ikincil" data-sabit-kaldir>Varsayılana dön</button>' : ''}</div></div>
    </li>`).join('');
  };
  $('[data-sabit-liste]').addEventListener('change', async (e) => {
    const li = e.target.closest('[data-k]'); if (!li || !e.target.files[0]) return;
    const [y] = await cokluYukle([e.target.files[0]], $('[data-sabit-liste]'));
    if (y?.tip !== 'foto') { if (y) durum('Burada yalnız fotoğraf kullanılabilir.', 'hata'); return; }
    veri.sabit = { ...(veri.sabit || {}), [li.dataset.k]: y.src }; kaydet();
  });
  $('[data-sabit-liste]').addEventListener('click', (e) => {
    const li = e.target.closest('[data-k]'); if (!li || !e.target.closest('[data-sabit-kaldir]')) return;
    const s = { ...(veri.sabit || {}) }; delete s[li.dataset.k]; veri.sabit = s; kaydet();
  });

  const ciz = () => { videolarCiz(); galeriCiz(); gelisimCiz(); sabitCiz(); };

  // ── Sekmeler ──
  $$('[data-sekme]').forEach((b) => b.addEventListener('click', () => {
    $$('[data-sekme]').forEach((x) => x.setAttribute('aria-selected', x === b));
    $$('[data-bolum]').forEach((s) => { s.hidden = s.dataset.bolum !== b.dataset.sekme; });
  }));

  // ── Giriş ──
  const ac = async () => {
    $('[data-giris]').hidden = true; $('[data-uygulama]').hidden = false; $('[data-cikis]').hidden = false;
    try { veri = await istek('veri'); veri.videolar ||= []; veri.galeri ||= []; veri.gelisimler ||= []; veri.sabit ||= {}; } catch (e) { durum(e.message, 'hata'); }
    ciz();
  };
  $('[data-giris]').addEventListener('submit', async (e) => {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(e.target));
    try { const j = await istek('giris', v); csrf = j.csrf; ac(); } catch (err) { $('[data-giris-mesaj]').textContent = err.message; }
  });
  $('[data-cikis]').addEventListener('click', async () => { await istek('cikis', {}).catch(() => {}); location.reload(); });
  // Uygulama açılırken oturum durumu
  istek('durum').then((j) => {
    csrf = j.csrf;
    if (j.girisli) ac();
    else { $('[data-giris]').hidden = false; if (!j.kurulu) $('[data-giris-mesaj]').textContent = 'Panel şifresi henüz belirlenmedi. Sunucuda scripts/sifre-belirle.sh çalıştırılmalı.'; }
  }).catch(() => { $('[data-giris]').hidden = false; $('[data-giris-mesaj]').textContent = 'Sunucuya ulaşılamadı.'; });
})();
