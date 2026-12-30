/**
 * OnBoard Certification site betiği: eğitim takvimi, belge sorgulama, belge PDF'leri ve blog.
 * Kurulum: boş bir Google E-Tablosu açın, Uzantılar > Apps Komut Dosyası içine bu dosyanın tamamını yapıştırın,
 * "kur" işlevini bir kez çalıştırın, sonra Web uygulaması olarak dağıtın. Tabloyu PAYLAŞMAYIN ve web'de YAYINLAMAYIN.
 */
var TAKVIM = 'Eğitim Takvimi', SAYFA = 'Belgeler', KLASOR = 'OnBoard Belge PDF';
var TAKVIM_BASLIK = ['Tarih', 'Eğitim', 'Eğitim (İngilizce)', 'Süre', 'Yer', 'Durum'];
var BELGE_BASLIK = ['Belge No', 'Tür', 'Ad Soyad veya Firma', 'Standart', 'Kapsam', 'Geçerlilik', 'Durum'];
var BLOG = 'Blog', BLOG_KLASOR = 'OnBoard Blog';
var BLOG_BASLIK = ['Tarih', 'Başlık', 'Word dosyası', 'Durum', 'Başlık (İngilizce)', 'Word dosyası (İngilizce)', 'Sonuç'];
var DENEME_SINIRI = 10; // aynı belge numarası için 10 dakikada en çok hatalı deneme

// Bir kez çalıştırılır. Var olan sayfaların içine dokunmaz, yeniden çalıştırmak zarar vermez.
function kur() {
  var d = SpreadsheetApp.getActiveSpreadsheet(), g = function (n) { var t = new Date(); t.setHours(12, 0, 0, 0); t.setDate(t.getDate() + n); return t; };
  d.setSpreadsheetLocale('tr_TR'); d.setSpreadsheetTimeZone('Europe/Istanbul');
  sayfaKur(d, TAKVIM, TAKVIM_BASLIK, [[g(30), 'ÖRNEK: TIG kaynakçı eğitimi', 'SAMPLE: TIG welder training', '5 gün', 'Atölye', 'Açık']], 1, 6, ['Açık', 'Son yerler', 'Dolu']);
  var b = sayfaKur(d, SAYFA, BELGE_BASLIK, [
    ['OB-2026-0001-K7M', 'Kişi', 'Ayşe Örnek', 'EN ISO 9606-1', '135 P BW FM1 S s10 PE ss nb', g(700), 'Geçerli'],
    ['OB-2023-0002-P4R', 'Kişi', 'Mehmet Deneme', 'EN ISO 14732', 'Robotik MAG kaynağı', g(-300), 'Geçerli']], 6, 7, ['Geçerli', 'Askıda', 'İptal']);
  if (b) b.getRange('B2:B1000').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['Kişi', 'Firma'], true).build());
  var o = PropertiesService.getScriptProperties();
  if (!o.getProperty('klasor')) o.setProperty('klasor', DriveApp.createFolder(KLASOR).getId());
  var adres = DriveApp.getFolderById(o.getProperty('klasor')).getUrl();
  d.getSheetByName(SAYFA).getRange('A1').setNote('Belge PDF klasörü:\n' + adres + '\nDosya adı belge numarasıyla aynı olmalı, örneğin OB-2026-0001-K7M.pdf');
  blogKur(d, o, g);
  Logger.log('Kurulum tamam. PDF klasörü: ' + adres);
}

function blogKur(d, o, g) {
  sayfaKur(d, BLOG, BLOG_BASLIK, [[g(0), 'ÖRNEK: WPS, WPQR ve kaynakçı belgesi arasındaki fark', 'WPS WPQR ve kaynakci belgesi.docx', 'Taslak', '', '', '']], 1, 4, ['Yayında', 'Taslak']);
  if (!o.getProperty('blogKlasor')) o.setProperty('blogKlasor', DriveApp.createFolder(BLOG_KLASOR).getId());
  d.getSheetByName(BLOG).getRange('C1').setNote('Word klasörü:\n' + DriveApp.getFolderById(o.getProperty('blogKlasor')).getUrl() + '\nBuraya klasördeki dosyanın adını yazın. Boş bırakılırsa başlıkla aynı adlı dosya aranır.');
  if (!ScriptApp.getProjectTriggers().some(function (t) { return t.getHandlerFunction() === 'blogKontrol'; })) ScriptApp.newTrigger('blogKontrol').timeBased().everyHours(1).create();
}

// Tablo açılınca üst menüye "OnBoard Site" eklenir
function onOpen() {
  SpreadsheetApp.getUi().createMenu('OnBoard Site').addItem('Blogu şimdi yayınla', 'blogYayinla').addSeparator().addItem('Yayın bağlantısını ayarla (kurulum)', 'baglantiAyarla').addToUi();
}

// Cloudflare deploy hook adresi yalnızca burada, gizli ayarlarda durur. Repoya yazılmaz.
function baglantiAyarla() {
  var ui = SpreadsheetApp.getUi(), c = ui.prompt('Yayın bağlantısı', 'Cloudflare deploy hook adresini yapıştırın:', ui.ButtonSet.OK_CANCEL);
  if (c.getSelectedButton() !== ui.Button.OK) return;
  var u = c.getResponseText().trim();
  if (!/^https:\/\/api\.cloudflare\.com\/client\/v4\/workers\/builds\/deploy_hooks\/[\w-]+$/.test(u)) return ui.alert('Bu bir deploy hook adresi değil. Kaydedilmedi.');
  PropertiesService.getScriptProperties().setProperty('yayinAdresi', u); ui.alert('Kaydedildi.');
}

function blogYayinla() {
  var ui = SpreadsheetApp.getUi(), b = blogOku(true);
  var sorun = b.satirlar.filter(function (s) { return s.sorun; }).map(function (s) { return '• ' + (s.baslik || 'Başlıksız satır') + ': ' + s.sonuc; });
  var tamam = siteyiYenile(b);
  ui.alert((tamam ? b.yazilar.length + ' yazı siteye gönderildi. Birkaç dakika içinde görünür.' : 'Site yenilenemedi. Yayın bağlantısı ayarlanmamış ya da Cloudflare cevap vermedi.') + (sorun.length ? '\n\nDikkat:\n' + sorun.join('\n') : ''));
}

// Saatte bir çalışır. Tabloda ya da Word dosyalarında değişiklik varsa siteyi yeniler, günü gelen yazıyı yayınlar.
function blogKontrol() {
  var b = blogOku(true);
  if (b.iz !== PropertiesService.getScriptProperties().getProperty('blogIz')) siteyiYenile(b);
}

function siteyiYenile(b) {
  var o = PropertiesService.getScriptProperties(), u = o.getProperty('yayinAdresi'); if (!u) return false;
  try { if (UrlFetchApp.fetch(u, { method: 'post', muteHttpExceptions: true }).getResponseCode() >= 300) return false; } catch (h) { Logger.log(h); return false; }
  o.setProperty('blogIz', b.iz); return true;
}

// Blog sayfasını okur. yaz true ise her satırın durumunu Sonuç sütununa yazar.
function blogOku(yaz) {
  var d = SpreadsheetApp.getActiveSpreadsheet(), s = d.getSheetByName(BLOG), id = PropertiesService.getScriptProperties().getProperty('blogKlasor');
  if (!s || !id) return null;
  var tz = d.getSpreadsheetTimeZone(), a = s.getDataRange(), ham = a.getValues(), yazi = a.getDisplayValues(), bugun = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  var bas = yazi[0].map(sade), k = {}; BLOG_BASLIK.forEach(function (b) { k[b] = bas.indexOf(sade(b)); if (k[b] < 0) throw new Error('Blog sayfasında sütun eksik: ' + b); });
  var dosyalar = {}, l = DriveApp.getFolderById(id).getFiles();
  while (l.hasNext()) { var f = l.next(), t = f.getMimeType(); if (t === WORD || t === GDOC) dosyalar[dosyaAdi(f.getName())] = f; }
  var satirlar = [], yazilar = [], iz = [];
  for (var i = 1; i < yazi.length; i++) {
    var r = yazi[i], al = function (b) { return String(r[k[b]] || '').trim(); }, baslik = al('Başlık'), sonuc = '', sorun = true;
    if (!r.some(function (h, j) { return j !== k['Sonuç'] && String(h).trim(); })) { satirlar.push(null); continue; }
    var t2 = tarih(ham[i][k['Tarih']], tz), w = dosyalar[dosyaAdi(al('Word dosyası') || baslik)], en = al('Başlık (İngilizce)'), we = en && dosyalar[dosyaAdi(al('Word dosyası (İngilizce)') || en)];
    if (sade(al('Durum')) !== 'YAYINDA') { sonuc = 'Taslak, sitede görünmez'; sorun = false; }
    else if (!baslik) sonuc = 'Başlık yazın';
    else if (!t2) sonuc = 'Tarihi gün.ay.yıl olarak yazın';
    else if (!w) sonuc = 'Word dosyası klasörde bulunamadı';
    else if (w.getSize() > 25e6) sonuc = 'Word dosyası 25 MB’tan büyük';
    else if (t2 > bugun) { sonuc = 'Tarihi gelince yayınlanır'; sorun = false; }
    else {
      sorun = !!en && !we; sonuc = sorun ? 'Yayında, İngilizce Word bulunamadı' : 'Yayında';
      var y = { tarih: t2.split('-').reverse().join('.'), baslik: baslik, dosya: w.getId() }; if (we && we.getSize() <= 25e6) { y.baslikEn = en; y.dosyaEn = we.getId(); }
      yazilar.push(y); iz.push(JSON.stringify(y) + w.getLastUpdated().getTime() + (y.dosyaEn ? '/' + we.getLastUpdated().getTime() : ''));
    }
    satirlar.push({ baslik: baslik, sonuc: sonuc, sorun: sorun });
  }
  if (yaz && satirlar.length) s.getRange(2, k['Sonuç'] + 1, satirlar.length, 1).setValues(satirlar.map(function (x) { return [x ? x.sonuc : '']; }));
  return { yazilar: yazilar, satirlar: satirlar.filter(Boolean), iz: Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, iz.join('\n'), Utilities.Charset.UTF_8)) };
}

var WORD = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', GDOC = 'application/vnd.google-apps.document';
function dosyaAdi(a) { return sade(a).replace(/\.DOCX$/, '').trim(); }

// Yalnızca yayındaki yazıların Word dosyası verilir. Klasördeki diğer dosyalar dışarıdan istenemez.
function blogDosya(id) {
  var b = blogOku(false); if (!b || !b.yazilar.some(function (y) { return y.dosya === id || y.dosyaEn === id; })) return {};
  var f = DriveApp.getFileById(id), v = f.getMimeType() === GDOC ? UrlFetchApp.fetch('https://docs.google.com/document/d/' + id + '/export?format=docx', { headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() } }).getBlob() : f.getBlob();
  return { veri: Utilities.base64Encode(v.getBytes()) };
}

function sayfaKur(d, ad, baslik, ornek, tarihSutunu, durumSutunu, durumlar) {
  if (d.getSheetByName(ad)) return null;
  var s = d.insertSheet(ad);
  s.getRange(1, 1, 1000, baslik.length).setNumberFormat('@');
  s.getRange(2, tarihSutunu, 999, 1).setNumberFormat('dd.MM.yyyy');
  s.getRange(1, 1, 1, baslik.length).setValues([baslik]).setFontWeight('bold').setBackground('#1a35c8').setFontColor('#ffffff');
  s.getRange(2, 1, ornek.length, baslik.length).setValues(ornek);
  s.getRange(2, durumSutunu, 999, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(durumlar, true).build());
  s.setFrozenRows(1); for (var i = 1; i <= baslik.length; i++) s.setColumnWidth(i, 170);
  return s;
}

// Eğitim takvimini, blog=liste ile yayındaki yazıları, blog=<dosya> ile yazının Word dosyasını verir.
function doGet(e) {
  var q = e && e.parameter && e.parameter.blog;
  if (q) { var b = q === 'liste' ? blogOku(false) : null; return ContentService.createTextOutput(JSON.stringify(q === 'liste' ? { yazilar: b ? b.yazilar : [] } : blogDosya(q))).setMimeType(ContentService.MimeType.JSON); }
  var cache = CacheService.getScriptCache(), y = cache.get('takvim');
  if (!y) {
    var d = SpreadsheetApp.getActiveSpreadsheet(), a = d.getSheetByName(TAKVIM).getDataRange(), ham = a.getValues(), tz = d.getSpreadsheetTimeZone();
    y = a.getDisplayValues().map(function (r, i) {
      return r.slice(0, TAKVIM_BASLIK.length).map(function (h, j) {
        var v = ham[i][j]; if (Object.prototype.toString.call(v) === '[object Date]') h = Utilities.formatDate(v, tz, 'dd.MM.yyyy');
        return '"' + String(h).replace(/"/g, '""') + '"';
      }).join(',');
    }).filter(function (r) { return /[^",]/.test(r); }).join('\n');
    cache.put('takvim', y, 60);
  }
  return ContentService.createTextOutput(y).setMimeType(ContentService.MimeType.TEXT);
}

// Belge sorgulama. Yalnızca belge numarası VE soyad (firma için firma adının ilk kelimesi) birlikte tutarsa cevap verir.
function doPost(e) {
  var p = (e && e.parameter) || {};
  return ContentService.createTextOutput(JSON.stringify(sorgula(p.no, p.ad, p.pdf === '1'))).setMimeType(ContentService.MimeType.JSON);
}

function sade(s) {
  return String(s == null ? '' : s).trim().replace(/\s+/g, ' ').toLocaleUpperCase('tr-TR');
}

function sorgula(no, ad, pdfIste) {
  no = sade(no).replace(/ /g, ''); ad = sade(ad);
  if (!no || no.length > 40 || ad.length < 2 || ad.length > 80) return { sonuc: 'yok' };
  var cache = CacheService.getScriptCache(), key = 'd_' + no, hata = Number(cache.get(key) || 0);
  if (hata >= DENEME_SINIRI) return { sonuc: 'bekle' };

  var dosya = SpreadsheetApp.getActiveSpreadsheet(), alan = dosya.getSheetByName(SAYFA).getDataRange();
  var ham = alan.getValues(), yazi = alan.getDisplayValues(), bas = yazi[0].map(sade);
  var k = {}; BELGE_BASLIK.forEach(function (b) {
    k[b] = bas.indexOf(sade(b)); if (k[b] < 0) throw new Error('Tabloda sütun eksik: ' + b);
  });

  for (var i = 1; i < yazi.length; i++) {
    var r = yazi[i];
    if (sade(r[k['Belge No']]).replace(/ /g, '') !== no) continue;
    var sahip = sade(r[k['Ad Soyad veya Firma']]), firma = sade(r[k['Tür']]) === 'FİRMA';
    var tutar = firma ? (sahip === ad || sahip.split(' ')[0] === ad) : (' ' + sahip).slice(-(ad.length + 1)) === ' ' + ad;
    if (!tutar) continue;
    var t = tarih(ham[i][k['Geçerlilik']], dosya.getSpreadsheetTimeZone());
    var bugun = Utilities.formatDate(new Date(), dosya.getSpreadsheetTimeZone(), 'yyyy-MM-dd');
    var durum = sade(r[k['Durum']]), sonuc = durum === 'İPTAL' ? 'iptal' : durum === 'ASKIDA' ? 'askida' : (durum === 'GEÇERLİ' && t) ? (t < bugun ? 'doldu' : 'gecerli') : 'kontrol';
    var pdf = sonuc === 'gecerli' ? pdfBul(r[k['Belge No']].trim(), no) : null; // PDF yalnızca geçerli belgede verilir
    if (pdfIste) return pdf ? { sonuc: 'pdf', veri: Utilities.base64Encode(pdf.getBlob().getBytes()) } : { sonuc: 'yok' };
    return { sonuc: sonuc, pdf: !!pdf, no: r[k['Belge No']].trim(), sahip: firma ? r[k['Ad Soyad veya Firma']].trim() : gizle(sahip), standart: r[k['Standart']], kapsam: r[k['Kapsam']], gecerlilik: t };
  }
  cache.put(key, String(hata + 1), 600);
  return { sonuc: 'yok' };
}

// PDF klasöründe adı belge numarası olan dosyayı bulur
function pdfBul(yazilan, no) {
  var id = PropertiesService.getScriptProperties().getProperty('klasor'); if (!id) return null;
  try {
    var f = DriveApp.getFolderById(id), adlar = [yazilan + '.pdf', no + '.pdf', no + '.PDF'];
    for (var i = 0; i < adlar.length; i++) { var l = f.getFilesByName(adlar[i]); if (l.hasNext()) { var d = l.next(); if (d.getMimeType() === 'application/pdf' && d.getSize() < 8e6) return d; } }
  } catch (h) { Logger.log(h); }
  return null;
}

// AYŞE YILMAZ > A*** Y***
function gizle(ad) { return ad.split(' ').map(function (x) { return x.charAt(0) + '***'; }).join(' '); }

function tarih(v, tz) {
  if (Object.prototype.toString.call(v) === '[object Date]') return Utilities.formatDate(v, tz, 'yyyy-MM-dd');
  var m = String(v).trim().match(/^(\d{1,2})[./](\d{1,2})[./](\d{4})$/);
  return m ? m[3] + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[1]).slice(-2) : '';
}
