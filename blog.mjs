// Blog: yazılar firmanın Google tablosundaki "Blog" sayfasından, içerikleri Drive klasöründeki Word dosyalarından gelir.
// Google tarafında blog henüz kurulmadıysa blog/ klasöründeki örnek yazılar kullanılır.
import fs from 'node:fs';
import crypto from 'node:crypto';
import mammoth from 'mammoth';
import sharp from 'sharp';

const e = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const plain = h => h.replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const TRK = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u' };
export const slug = t => { const s = t.toLocaleLowerCase('tr').replace(/[çğıöşü]/g, c => TRK[c]).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); return (s.length > 80 ? s.slice(0, 80).replace(/-[^-]*$/, '') : s) || 'yazi'; };

async function ask(url) { // Google ara sıra geçici hata verir, üç kez denenir
  for (let i = 0; ; i++) try { const r = await fetch(url, { signal: AbortSignal.timeout(60000) }); if (!r.ok) throw new Error('HTTP ' + r.status); return await r.text(); }
  catch (h) { if (i === 2) throw new Error('Blog yazıları Google’dan alınamadı, site eski haliyle kalıyor. ' + h.message); await new Promise(s => setTimeout(s, 3000 * (i + 1))); }
}
async function source(cfg, local) {
  if (!local && cfg.googleUrl) { const t = await ask(cfg.googleUrl + '?blog=liste');
    if (t.trimStart()[0] === '{') return { list: JSON.parse(t).yazilar, get: async id => { const r = JSON.parse(await ask(`${cfg.googleUrl}?blog=${encodeURIComponent(id)}`)); if (!r.veri) throw new Error('Word dosyası okunamadı'); return Buffer.from(r.veri, 'base64'); } };
    if (!/^"?Tarih"?,/.test(t.trimStart())) throw new Error('Google betiği beklenmeyen bir cevap verdi, site eski haliyle kalıyor.'); }
  return { list: fs.existsSync('blog/yazilar.json') ? JSON.parse(fs.readFileSync('blog/yazilar.json', 'utf8')) : [], get: async f => fs.readFileSync('blog/' + f) };
}

// Word içeriğini site düzenine çevirir. Yazı tipi, renk ve boyut Word'den alınmaz, sitenin görünümü kullanılır.
export async function convert(buf, title) {
  const pics = [];
  const image = mammoth.images.imgElement(async im => { try {
      const { data, info } = await sharp(await im.readAsBuffer()).rotate().resize({ width: 1400, withoutEnlargement: true }).webp({ quality: 80 }).toBuffer({ resolveWithObject: true });
      const file = crypto.createHash('sha1').update(data).digest('hex').slice(0, 16) + '.webp';
      if (!pics.some(p => p.file === file)) pics.push({ file, w: info.width, h: info.height, data }); return { src: 'assets/blog/' + file, width: String(info.width), height: String(info.height), loading: 'lazy' };
    } catch { return { src: '' }; } }); // Word'ün eski çizim biçimleri (EMF, WMF) atlanır
  let h = (await mammoth.convertToHtml({ buffer: buf }, { convertImage: image, styleMap: ["p[style-name='Title'] => h1:fresh", "p[style-name='Subtitle'] => p:fresh", "p[style-name='Quote'] => blockquote:fresh", "p[style-name='Intense Quote'] => blockquote:fresh", 'u => u'] })).value;
  h = h.replace(/<img[^>]*src=""[^>]*>/g, '').replace(/<a id="[^"]*"><\/a>/g, '').replace(/<a href="(?!https?:|mailto:|tel:|#)[^"]*"[^>]*>([\s\S]*?)<\/a>/g, '$1').replace(/<a href="(https?:[^"]*)"[^>]*>/g, '<a href="$1" rel="noopener">')
    .replace(/<p>(?:(?!<\/p>)[\s\S])*?<a href="#_Toc[\s\S]*?<\/p>/g, '') // Word'ün içindekiler tablosu
    .replace(/<a href="#[^"]*"[^>]*>([\s\S]*?)<\/a>/g, '$1');
  const first = h.match(/^\s*<(h[1-6]|p)>([\s\S]*?)<\/\1>/); // Word'ün ilk satırı başlığın tekrarıysa bir daha yazılmaz
  if (first && slug(plain(first[2])) === slug(title)) h = h.slice(first[0].length);
  const styled = /<h[1-6]>/.test(h); // başlık stili yerine kalın yazılmış kısa satırlar da başlık sayılır
  h = h.replace(/<p><strong>((?:(?!<\/?p>|<\/?strong>|<img)[\s\S])*)<\/strong>:?<\/p>/g, (m, t) => plain(t).length < 110 && !/[.;,]$/.test(plain(t)) ? `<h${styled ? 6 : 2}>${t}</h${styled ? 6 : 2}>` : m);
  const lv = [...new Set([...h.matchAll(/<h([1-6])>/g)].map(m => m[1]))].sort();
  h = h.replace(/<(\/?)h([1-6])>/g, (m, s, n) => `<${s}h${Math.min(4, lv.indexOf(n) + 2)}>`).replace(/<h([2-4])>([\s\S]*?)<\/h\1>/g, (m, n, t) => plain(t) ? `<h${n}>${t.replace(/<\/?strong>/g, '')}</h${n}>` : t);
  h = h.replace(/<table>([\s\S]*?)<\/table>/g, (m, t) => { if (!t.includes('<thead>')) t = t.replace(/<tr>([\s\S]*?)<\/tr>/, (r, c) => `<thead><tr>${c.replace(/<(\/?)td/g, '<$1th')}</tr></thead><tbody>`) + '</tbody>'; return `<div class="tw" tabindex="0" role="region"><table>${t}</table></div>`; });
  h = h.replace(/<p>\s*(<img[^>]*>)\s*<\/p>/g, '<figure>$1</figure>');
  h = h.replace(/<img (?![^>]*alt=)/g, '<img alt="" ');
  const text = plain([...h.matchAll(/<p>([\s\S]*?)<\/p>/g)].map(m => m[1]).find(p => plain(p).length > 60) || h);
  return { html: h, pics, cover: pics[0], lead: text.length > 190 ? text.slice(0, 190).replace(/\s+\S*$/, '') + '…' : text };
}

export async function loadBlog(cfg, { local } = {}) {
  const { list, get } = await source(cfg, local), posts = [], used = new Set();
  const uniq = (l, s) => { let k = s, i = 2; while (used.has(l + k)) k = `${s}-${i++}`; used.add(l + k); return k; };
  for (const y of list) { const m = y.tarih.match(/^(\d{1,2})[./](\d{1,2})[./](\d{4})$/); if (!m || !y.baslik) continue;
    const p = { date: `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}` };
    for (const [l, t, f] of [['tr', y.baslik, y.dosya], ['en', y.baslikEn, y.dosyaEn]]) if (t && f) try { p[l] = { title: t.trim(), slug: uniq(l, slug(t)), ...await convert(await get(f), t) }; } catch (h) { if (/Google/.test(h.message)) throw h; console.warn(`UYARI: "${t}" yazısı atlandı. ${h.message}`); }
    if (p.tr) posts.push(p); }
  return posts.sort((a, b) => b.date.localeCompare(a.date));
}
export { e };
