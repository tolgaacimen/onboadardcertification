/**
 * OnBoard Certification site betiği: eğitim takvimi, belge sorgulama ve belge PDF'leri.
 * Kurulum: boş bir Google E-Tablosu açın, Uzantılar > Apps Komut Dosyası içine bu dosyanın tamamını yapıştırın,
 * "kur" işlevini bir kez çalıştırın, sonra Web uygulaması olarak dağıtın. Tabloyu PAYLAŞMAYIN ve web'de YAYINLAMAYIN.
 */
var TAKVIM = 'Eğitim Takvimi', SAYFA = 'Belgeler', KLASOR = 'OnBoard Belge PDF';
var TAKVIM_BASLIK = ['Tarih', 'Eğitim', 'Eğitim (İngilizce)', 'Süre', 'Yer', 'Durum'];
var BELGE_BASLIK = ['Belge No', 'Tür', 'Ad Soyad veya Firma', 'Standart', 'Kapsam', 'Geçerlilik', 'Durum'];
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
  Logger.log('Kurulum tamam. PDF klasörü: ' + adres);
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

// Eğitim takvimini siteye verir. Yalnızca takvim sayfasını okur.
function doGet() {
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
