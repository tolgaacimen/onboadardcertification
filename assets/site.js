const DEFECTS = [
  [.2, ['Gözenek', 'Porosity'], ['Dikişte hapsolan gaz kabarcıkları.', 'Gas bubbles trapped in the weld.']],
  [.42, ['Çatlak', 'Crack'], ['En tehlikeli kaynak hatası. Yük altında ilerleyebilir.', 'The most dangerous weld defect. It can grow under load.']],
  [.64, ['Cüruf kalıntısı', 'Slag inclusion'], ['Pasolar arasında temizlenmeden kalan cüruf.', 'Slag left between weld passes.']],
  [.86, ['Yetersiz nüfuziyet', 'Lack of penetration'], ['Kaynak kök bölgesine tam işlememiş.', 'The weld has not fully reached the root.']],
];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let stopScan = () => {};
const AYAR = window.AYAR || {};
const L = (tr, en) => document.documentElement.lang === 'en' ? en : tr;

function weldBase(c, W, H) {
  let s = 7; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#d3d9dd'); g.addColorStop(1, '#a4adb4');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < H * 3; i++) { c.fillStyle = rnd() > .5 ? 'rgba(255,255,255,.09)' : 'rgba(30,40,50,.05)'; c.fillRect(rnd() * W - W * .2, rnd() * H, W * (.1 + rnd() * .5), 1); }
  const cy = H / 2, b = H * .17, t = c.createLinearGradient(0, 0, 0, H); // ısı renkleri
  [[.06, 'rgba(236,190,90,0)'], [.14, 'rgba(236,190,90,.75)'], [.2, 'rgba(186,98,52,.8)'], [.25, 'rgba(112,58,140,.85)'], [.3, 'rgba(30,62,190,.85)'], [.35, 'rgba(70,84,104,.9)']].forEach(([p, k]) => { t.addColorStop(p, k); t.addColorStop(1 - p, k); });
  c.fillStyle = t; c.fillRect(0, 0, W, H);
  const m = c.createLinearGradient(0, cy - b, 0, cy + b); m.addColorStop(0, '#6d767e'); m.addColorStop(.3, '#f4f7f8'); m.addColorStop(.55, '#aab3b9'); m.addColorStop(1, '#3d454c');
  for (let x = -b; x < W + b; x += b * .3) { c.beginPath(); c.ellipse(x, cy + (rnd() - .5) * 2, b * .95, b * (.96 + rnd() * .08), 0, 0, 7); c.fillStyle = m; c.fill(); c.strokeStyle = 'rgba(18,24,32,.5)'; c.lineWidth = Math.max(1, H / 200); c.stroke(); }
}
function weldXray(c, W, H) {
  let s = 11; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
  const cy = H / 2, b = H * .17, g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#20262c'); g.addColorStop(.3, '#2b333a'); g.addColorStop(.36, '#8e999f'); g.addColorStop(.5, '#b9c2c6'); g.addColorStop(.64, '#8e999f'); g.addColorStop(.7, '#2b333a'); g.addColorStop(1, '#20262c');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < W * H / 60; i++) { c.fillStyle = `rgba(${rnd() > .5 ? '255,255,255' : '0,0,0'},.05)`; c.fillRect(rnd() * W, rnd() * H, 2, 2); }
  for (let x = 0; x < W; x += b * .3) { c.beginPath(); c.arc(x, cy, b, -1.1, 1.1); c.strokeStyle = 'rgba(20,28,34,.13)'; c.lineWidth = 2; c.stroke(); }
  c.fillStyle = c.strokeStyle = '#0d1115'; const X = i => DEFECTS[i][0] * W;
  for (let i = 0; i < 26; i++) { c.beginPath(); c.arc(X(0) + (rnd() - .5) * b * 3, cy + (rnd() - .5) * b * 1.2, b * (.04 + rnd() * .1), 0, 7); c.fill(); }
  c.lineWidth = Math.max(2, b * .06); c.beginPath(); c.moveTo(X(1) - b * 1.8, cy); for (let i = 1; i < 19; i++) c.lineTo(X(1) - b * 1.8 + i * b * .2, cy + (rnd() - .5) * b * .42); c.stroke();
  [[-1.1, .1, .7], [.2, -.12, .5], [1.2, .16, .35]].forEach(([dx, dy, l]) => { c.beginPath(); c.ellipse(X(2) + dx * b, cy + dy * b, l * b, b * .13, .06, 0, 7); c.fill(); });
  c.fillRect(X(3) - b * 1.8, cy - b * .07, b * 3.6, b * .14);
}
function scan() {
  stopScan(); const plate = document.getElementById('plate'); if (!plate) return;
  const pos = document.getElementById('pos'), found = document.getElementById('found'); let last = '', auto = !calm, raf = 0, w = 0;
  const paint = () => { const r = plate.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); if (!r.width) return; w = r.width;
    [['weld', weldBase], ['xray', weldXray]].forEach(([id, f]) => { const cv = document.getElementById(id); cv.width = r.width * d; cv.height = r.height * d; const c = cv.getContext('2d'); c.scale(d, d); f(c, r.width, r.height); }); set(pos.value / 100); };
  const set = p => { const G = Math.min(300, w * .44), x = Math.max(G / 2, Math.min(w - G / 2, p * w)); plate.style.setProperty('--l', x - G / 2 + 'px'); plate.style.setProperty('--r', x + G / 2 + 'px');
    const near = DEFECTS.reduce((a, f) => Math.abs(f[0] * w - x) < Math.abs(a[0] * w - x) ? f : a), hit = Math.abs(near[0] * w - x) < w * .085 && near, k = hit ? L(...hit[1]) : L('Belirti yok', 'No indication'); if (k !== last) { last = k; found.firstChild.textContent = k; found.lastChild.textContent = hit ? L(...hit[2]) : L('Bu bölgede hata görünmüyor.', 'No defect visible in this area.'); } };
  const drag = ev => { auto = false; const r = plate.getBoundingClientRect(), p = (ev.clientX - r.left) / r.width; pos.value = p * 100; set(p); };
  plate.onpointermove = drag; plate.onpointerdown = drag; pos.oninput = () => { auto = false; set(pos.value / 100); };
  const ro = new ResizeObserver(paint); ro.observe(plate);
  let on = false; const io = new IntersectionObserver(a => { on = a[0].isIntersecting; if (on && auto) { cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); } }); io.observe(plate);
  let t = 0, prev = 0; const tick = now => { if (!auto || !on) { prev = 0; return; } if (prev) t += Math.min(50, now - prev); prev = now; const p = .5 - .4 * Math.cos(t / 5200); pos.value = p * 100; set(p); raf = requestAnimationFrame(tick); };
  stopScan = () => { ro.disconnect(); io.disconnect(); cancelAnimationFrame(raf); };
}
function tensile() {
  const s = document.getElementById('tsvg'); if (!s) return; const r = document.getElementById('pull'), ph = document.getElementById('phase');
  const sig = p => p < .1 ? p / .1 * .62 : p < .2 ? .62 : p < .7 ? .62 + .38 * Math.sin((p - .2) / .5 * Math.PI / 2) : 1 - .3 * ((p - .7) / .25) ** 2;
  const X = p => 70 + p * 530, Y = v => 340 - v * 170;
  const draw = () => { const p = r.value / 100, br = p >= .95, q = Math.min(p, .95), len = 90 + q * 80, neck = q > .7 ? (q - .7) / .25 * 13 : 0, h = 22 - q * 3, cx = 320, gap = br ? 9 : 0, y = 62;
    const half = d => { const a = cx + d * gap; return `<path fill="#8f9aa2" d="M${a} ${y - h + neck}C${a + d * 14} ${y - h + neck} ${a + d * 20} ${y - h} ${a + d * 34} ${y - h}H${a + d * len}q${d * 10} 0 ${d * 14} -14h${d * 60}V${y + h + 14}h${-d * 60}q${-d * 4} -14 ${-d * 14} -14H${a + d * 34}C${a + d * 20} ${y + h} ${a + d * 14} ${y + h - neck} ${a} ${y + h - neck}Z"/>`; };
    let line = ''; for (let i = 0; i <= 95; i++) line += (i ? 'L' : 'M') + X(i / 100).toFixed(1) + ' ' + Y(sig(i / 100)).toFixed(1); let done = ''; for (let i = 0; i <= q * 100; i++) done += (i ? 'L' : 'M') + X(i / 100).toFixed(1) + ' ' + Y(sig(i / 100)).toFixed(1);
    s.innerHTML = `${half(-1)}${half(1)}${br ? '' : `<path fill="#1a35c8" opacity=".55" d="M${cx - 8} ${y - h + neck}h16V${y + h - neck}h-16Z"/>`}<path d="M70 150V340H620" fill="none" stroke="#101318" stroke-width="2"/><path d="${line}" fill="none" stroke="#c3cad0" stroke-width="4"/><path d="${done}" fill="none" stroke="#1a35c8" stroke-width="6" stroke-linejoin="round"/><circle cx="${X(q)}" cy="${Y(sig(q))}" r="10" fill="#f6c14b" stroke="#101318" stroke-width="2"/><g font-family="Inter,sans-serif" font-size="17" fill="#101318"><text x="70" y="140">${L('Gerilme', 'Stress')}</text><text x="620" y="366" text-anchor="end">${L('Uzama', 'Strain')}</text></g>`;
    const m = p < .1 ? [L('Esneme', 'Elastic'), L('Yük kalkarsa numune eski boyuna döner.', 'The specimen returns to its original length if the load is removed.')] : p < .2 ? [L('Akma', 'Yielding'), L('Kalıcı uzama başladı.', 'Permanent elongation has started.')] : p < .7 ? [L('Pekleşme', 'Strain hardening'), L('Malzeme uzadıkça daha fazla yük taşır.', 'The material carries more load as it stretches.')] : !br ? [L('Boyun verme', 'Necking'), L('En yüksek yük aşıldı, kesit inceliyor.', 'Maximum load has passed and the section is thinning.')] : [L('Kopma', 'Fracture'), L('Kopma yeri ve en yüksek yük rapora yazılır.', 'The fracture location and maximum load go into the report.')];
    if (ph.firstChild.textContent !== m[0]) { ph.firstChild.textContent = m[0]; ph.lastChild.textContent = m[1]; } };
  r.oninput = draw; draw();
}
const csv = t => { const R = []; let r = [], f = '', q = false; for (let i = 0; i < t.length; i++) { const c = t[i]; if (q) { if (c === '"') { if (t[i + 1] === '"') { f += c; i++; } else q = false; } else f += c; } else if (c === '"') q = true; else if (c === ',') { r.push(f); f = ''; } else if (c === '\n') { r.push(f); R.push(r); r = []; f = ''; } else if (c !== '\r') f += c; } r.push(f); R.push(r); return R; };
async function calendar() {
  const box = document.getElementById('cal'); if (!box) return;
  const say = t => { const p = document.createElement('p'); p.className = 'none'; p.textContent = t; box.replaceChildren(p); };
  const none = L('Şu an ilan edilmiş eğitim tarihi yok. Size uygun tarihi WhatsApp’tan sorabilirsiniz.', 'No training dates are announced at the moment. Ask us on WhatsApp for a date that suits you.'), fail = L('Takvim şu an yüklenemedi. Güncel tarihleri WhatsApp’tan sorabilirsiniz.', 'The calendar could not be loaded. Please ask for current dates on WhatsApp.');
  let text = box.dataset.demo; const demo = !!text;
  try { if (!text) { if (!AYAR.googleUrl) return say(none); const r = await fetch(AYAR.googleUrl); if (!r.ok) throw 0; text = await r.text(); } } catch { return say(fail); }
  const [h, ...rows] = csv(text.replace(/^\uFEFF/, '')), col = n => h.findIndex(x => x.trim().toLocaleLowerCase('tr') === n), ix = ['tarih', 'eğitim', 'süre', 'yer', 'durum', 'eğitim (ingilizce)'].map(col);
  if (ix[0] < 0 || ix[1] < 0) return say(fail);
  const day = s => { let m = s.match(/^(\d{1,2})[./](\d{1,2})[./](\d{4})$/); if (m) return new Date(+m[3], m[2] - 1, +m[1]); m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/); return m ? new Date(+m[1], m[2] - 1, +m[3]) : null; };
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const list = rows.map(r => ix.map(i => (r[i] || '').trim())).map(r => [day(r[0]), ...r.slice(1)]).filter(r => r[0] >= today && r[0] && r[1]).sort((a, b) => a[0] - b[0]);
  if (!list.length) return say(none);
  const el = (t, s, c) => { const x = document.createElement(t); x.textContent = s; if (c) x.className = c; return x; };
  box.replaceChildren(...list.map(([d, trAd, sure, yer, durum, enAd]) => { const ad = L(trAd, enAd || trAd), tl = s => L(s, { açık: 'Open', dolu: 'Full', 'son yerler': 'Last places', atölye: 'Workshop', 'çevrim içi': 'Online' }[s.toLocaleLowerCase('tr')] || s.replace(/(\d+)\s*gün/, (m, n) => n + (n === '1' ? ' day' : ' days'))), a = document.createElement('article'), when = d.toLocaleDateString(L('tr-TR', 'en-GB'), { day: 'numeric', month: 'long', year: 'numeric' }), full = durum.toLocaleLowerCase('tr') === 'dolu';
    a.append(el('b', when), el('h3', ad), el('p', [d.toLocaleDateString(L('tr-TR', 'en-GB'), { weekday: 'long' }), tl(sure), tl(yer), tl(durum)].filter(Boolean).join(', ')));
    const l = el('a', full ? L('Yeni tarih sorun', 'Ask for a new date') : L('Yer ayırtın', 'Reserve a place'), 'btn ' + (full ? 'dark' : 'wa')); l.href = `https://wa.me/${box.dataset.wa}?text=${encodeURIComponent(full ? L(`Merhaba, ${ad} için bir sonraki tarihi öğrenmek istiyorum.`, `Hello, I would like to know the next date for ${ad}.`) : L(`Merhaba, ${when} tarihli ${ad} için yer ayırtmak istiyorum.`, `Hello, I would like to reserve a place on ${ad}, ${when}.`))}`; a.append(l); return a; }));
  if (demo) box.append(el('p', L('Demo için örnek tarihlerdir.', 'Sample dates for the demo.'), 'none small'));
}
// Demoda kullanılan uydurma belgeler. Gerçek sitede cevap config.json > googleUrl adresinden gelir.
const DEMO_DOCS = [['OB-2026-0001-K7M', 'ÖRNEK', { sonuc: 'gecerli', pdf: true, no: 'OB-2026-0001-K7M', sahip: 'A*** Ö***', standart: 'EN ISO 9606-1', kapsam: '135 P BW FM1 S s10 PE ss nb', gecerlilik: '2028-05-12' }], ['OB-2023-0002-P4R', 'DENEME', { sonuc: 'doldu', no: 'OB-2023-0002-P4R', sahip: 'M*** D***', standart: 'EN ISO 14732', kapsam: 'Robotik MAG kaynağı', gecerlilik: '2026-03-01' }]];
const CHECK = () => ({ gecerli: [L('Belge geçerli', 'Certificate is valid'), 'ok'], doldu: [L('Belgenin süresi dolmuş', 'Certificate has expired'), 'bad'], iptal: [L('Belge iptal edilmiş', 'Certificate has been cancelled'), 'bad'], askida: [L('Belge askıda', 'Certificate is suspended'), 'warn'], kontrol: [L('Belgenin durumu doğrulanamadı', 'Certificate status could not be confirmed'), 'warn', L('Kaydı bizimle doğrulayın.', 'Please confirm the record with us.')], yok: [L('Eşleşen belge bulunamadı', 'No matching certificate found'), 'warn', L('Numarayı ve soyadı kontrol edin. Belge sizdeyse ve bulunamıyorsa bize yazın.', 'Check the number and surname. If you hold the certificate and it cannot be found, contact us.')], bekle: [L('Çok fazla deneme yapıldı', 'Too many attempts'), 'warn', L('10 dakika sonra tekrar deneyin.', 'Try again in 10 minutes.')], hata: [L('Sorgulama şu an yapılamıyor', 'The check is not available right now'), 'warn', L('Belgeyi WhatsApp’tan bize sorabilirsiniz.', 'You can ask us about the certificate on WhatsApp.')] });
function pdfBtn(no, ad, demo) { // PDF, bilgiler Google betiğinde yeniden doğrulanınca gelir
  const b = document.createElement('button'), ilk = L('Belgeyi PDF olarak indir', 'Download the certificate as PDF'); b.type = 'button'; b.className = 'btn pdf'; b.textContent = ilk;
  b.onclick = async () => { b.disabled = true; b.textContent = L('Hazırlanıyor', 'Preparing'); try { let v = demo && window.DEMO_PDF; if (!v) { const x = await fetch(AYAR.googleUrl, { method: 'POST', body: new URLSearchParams({ no, ad, pdf: '1' }) }), r = await x.json(); if (r.sonuc !== 'pdf') throw 0; v = r.veri; }
      const u = URL.createObjectURL(new Blob([Uint8Array.from(atob(v), c => c.charCodeAt(0))], { type: 'application/pdf' })), a = document.createElement('a'); a.href = u; a.download = no.toUpperCase().replace(/[^A-Z0-9-]+/g, '-') + '.pdf'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); b.textContent = ilk; } catch { b.textContent = L('PDF alınamadı, yeniden deneyin', 'The PDF could not be loaded, please try again'); } b.disabled = false; };
  return b;
}
function check() {
  const f = document.getElementById('q'); if (!f) return; const out = document.getElementById('qr'), btn = document.getElementById('qb'), demo = document.getElementById('dh');
  f.onsubmit = async ev => { ev.preventDefault(); const no = f.elements.no.value.trim(), ad = f.elements.ad.value.trim(); btn.disabled = true; btn.textContent = L('Sorgulanıyor', 'Checking'); out.replaceChildren(); let r;
    try { if (demo) r = DEMO_DOCS.find(d => d[0] === no.toUpperCase() && d[1] === ad.toLocaleUpperCase('tr'))?.[2] || { sonuc: 'yok' };
      else { if (!AYAR.googleUrl) throw 0; const x = await fetch(AYAR.googleUrl, { method: 'POST', body: new URLSearchParams({ no, ad }) }); if (!x.ok) throw 0; r = await x.json(); } } catch { r = { sonuc: 'hata' }; }
    const [title, cls, note] = CHECK()[r.sonuc] || CHECK().hata, el = (t, s) => { const x = document.createElement(t); x.textContent = s; return x; }, card = document.createElement('div'); card.className = 'res ' + cls; card.append(el('h2', title));
    if (note) card.append(el('p', note)); else { const dl = document.createElement('dl'), g = r.gecerlilik ? new Date(r.gecerlilik + 'T00:00').toLocaleDateString(L('tr-TR', 'en-GB'), { day: 'numeric', month: 'long', year: 'numeric' }) : ''; [[L('Belge no', 'Certificate no.'), r.no], [L('Belge sahibi', 'Holder'), r.sahip], [L('Standart', 'Standard'), r.standart], [L('Kapsam', 'Scope'), r.kapsam], [L('Geçerlilik tarihi', 'Valid until'), g]].forEach(([a, b]) => { if (b) dl.append(el('dt', a), el('dd', b)); }); card.append(dl); if (r.pdf) card.append(pdfBtn(no, ad, demo)); }
    out.append(card); btn.disabled = false; btn.textContent = L('Sorgula', 'Check'); };
}
function mail() { // ayarlar.js içindeki e-posta adresini sayfaya işler
  if (!AYAR.eposta) return;
  document.querySelectorAll('.em').forEach(d => { d.hidden = false; const a = d.querySelector('a'); a.href = 'mailto:' + AYAR.eposta; a.textContent = AYAR.eposta; });
}
function wizard() {
  const f = document.getElementById('wz'); if (!f) return;
  const $ = id => document.getElementById(id), st = [...f.querySelectorAll('.st')], pr = [...f.querySelectorAll('.prog li')], svc = () => f.querySelector('[name=svc]:checked').value; let n = 0;
  const text = () => { const g = f.querySelector(`[data-g=${svc()}]`), out = [L('Merhaba, teklif almak istiyorum.', 'Hello, I would like a quote.'), '', L('Hizmet: ', 'Service: ') + g.dataset.l];
    for (const el of g.children) { const v = el.tagName === 'FIELDSET' ? [...el.querySelectorAll(':checked')].map(x => x.value).join(', ') : el.querySelector('input').value.trim(); const k = (el.tagName === 'FIELDSET' ? el.querySelector('legend') : el).firstChild.textContent; if (v) out.push(k + (k.endsWith('?') ? ' ' : ': ') + v); }
    [['w-yer', L('Şehir', 'City')], ['w-ad', L('Ad', 'Name')], ['w-firma', L('Firma', 'Company')], ['w-tel', L('Telefon', 'Phone')], ['w-not', L('Not', 'Note')]].forEach(([i, k]) => { const v = $(i).value.trim(); if (v) out.push(k + ': ' + v); }); return out.join('\n'); };
  const show = (k, focus) => { n = k; st.forEach((s, i) => s.hidden = i !== n); pr.forEach((l, i) => i === n ? l.setAttribute('aria-current', 'step') : l.removeAttribute('aria-current')); f.querySelectorAll('.grp').forEach(g => g.hidden = g.dataset.g !== svc()); $('w-geri').hidden = !n; $('w-ileri').hidden = n === 2; $('w-wa').hidden = n !== 2; $('w-mail').hidden = n !== 2 || !AYAR.eposta; $('w-st').textContent = ''; $('w-ozet').textContent = text(); if (focus) { st[n].querySelector('h2').focus({ preventScroll: true }); f.scrollIntoView({ block: 'start' }); } };
  $('w-ileri').onclick = () => show(n + 1, true); $('w-geri').onclick = () => show(n - 1, true);
  f.oninput = () => { $('w-ozet').textContent = text(); };
  f.onsubmit = ev => { ev.preventDefault(); if (n < 2) return show(n + 1, true); const ad = $('w-ad'); if (!ad.value.trim()) { $('w-st').textContent = L('Adınızı yazın.', 'Please enter your name.'); return ad.focus(); }
    const m = ev.submitter?.value === 'mail' && AYAR.eposta, t = text(); if (!m && !f.dataset.wa) return; $('w-st').textContent = L('Mesajınız hazırlandı. Açılan pencereden göndermeyi unutmayın.', 'Your message is ready. Remember to send it from the window that opens.');
    location.href = m ? `mailto:${AYAR.eposta}?subject=${encodeURIComponent(L('Teklif talebi', 'Quote request'))}&body=${encodeURIComponent(t.replace(/\n/g, '\r\n'))}` : `https://wa.me/${f.dataset.wa}?text=${encodeURIComponent(t)}`; };
  // Hizmet sayfasından gelindiyse (teklif#ndt) o hizmet seçili olarak ikinci adımdan başlar
  const pick = document.getElementById('s-' + (location.hash.match(/[#/]([a-z]+)$/) || [])[1]); if (pick) pick.checked = true; show(pick ? 1 : 0);
}
function blog() {
  const box = document.getElementById('cards'); if (!box) return; const all = [...box.children], more = document.getElementById('bm'), s = document.getElementById('bs'), norm = t => t.toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, ''); let lim = 12;
  const draw = () => { const w = norm(s?.value || '').split(/\s+/).filter(Boolean), hit = all.filter(a => w.every(x => norm(a.textContent).includes(x))); all.forEach(a => a.hidden = true); hit.slice(0, lim).forEach(a => a.hidden = false); more.hidden = hit.length <= lim; document.getElementById('bn').hidden = !!hit.length; };
  more.onclick = () => { lim += 12; draw(); }; if (s) s.oninput = () => { lim = 12; draw(); }; draw();
}
function library() {
  const s = document.getElementById('ks'); if (!s) return; const norm = t => t.toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  s.oninput = () => { const w = norm(s.value).split(/\s+/).filter(Boolean); let any = false; document.querySelectorAll('.kg').forEach(g => { let hit = false; g.querySelectorAll('article').forEach(a => { const ok = w.every(x => norm(a.textContent).includes(x)); a.hidden = !ok; hit ||= ok; }); g.hidden = !hit; any ||= hit; }); document.getElementById('kn').hidden = any; };
}
function boot() {
  scan(); tensile(); calendar(); check();
  document.querySelectorAll('.bar i').forEach((el, i) => { const a = i ? new Date(2026, 3, 15) : new Date(2026, 8, 16), b = i ? new Date(2029, 3, 14) : new Date(2029, 8, 30); el.style.setProperty('--p', Math.max(2, Math.min(100, (Date.now() - a) / (b - a) * 100)) + '%'); });
mail(); wizard(); library(); blog();
}
document.addEventListener('click', ev => {
  const n = ev.target.closest('[data-n]'), c = ev.target.closest('.code button'), menu = document.getElementById('menu'), nav = document.getElementById('nav');
  if (n) { document.querySelectorAll('[data-n]').forEach(b => { const on = b === n; b.setAttribute('aria-pressed', on); document.getElementById('n' + b.dataset.n).hidden = !on; }); }
  if (c) { document.querySelectorAll('.code button').forEach(b => b.setAttribute('aria-pressed', b === c)); const m = document.getElementById('mean'); m.firstChild.textContent = c.dataset.t; m.lastChild.textContent = c.dataset.d; }
  const open = ev.target === menu ? !nav.classList.contains('open') : ev.target.closest('#nav a') ? false : null;
  if (open !== null) { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); }
  if (ev.target.closest('.sub a')) ev.target.blur();
});
boot();
