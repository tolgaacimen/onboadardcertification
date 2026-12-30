/**
 * OnBoard Certification belge sorgulama.
 * Belgelerin tutulduğu GİZLİ Google tablosunda Uzantılar > Apps Komut Dosyası içine yapıştırılır.
 * Yalnızca belge numarası VE soyad (firma için firma adının ilk kelimesi) birlikte tutarsa cevap verir.
 */
var SAYFA = 'Belgeler';
var DENEME_SINIRI = 10; // aynı belge numarası için 10 dakikada en çok hatalı deneme

function doPost(e) {
  var p = (e && e.parameter) || {};
  return ContentService.createTextOutput(JSON.stringify(sorgula(p.no, p.ad))).setMimeType(ContentService.MimeType.JSON);
}

function sade(s) {
  return String(s == null ? '' : s).trim().replace(/\s+/g, ' ').toLocaleUpperCase('tr-TR');
}

function sorgula(no, ad) {
  no = sade(no).replace(/ /g, ''); ad = sade(ad);
  if (!no || no.length > 40 || ad.length < 2 || ad.length > 80) return { sonuc: 'yok' };
  var cache = CacheService.getScriptCache(), key = 'd_' + no, hata = Number(cache.get(key) || 0);
  if (hata >= DENEME_SINIRI) return { sonuc: 'bekle' };

  var dosya = SpreadsheetApp.getActiveSpreadsheet(), alan = dosya.getSheetByName(SAYFA).getDataRange();
  var ham = alan.getValues(), yazi = alan.getDisplayValues(), bas = yazi[0].map(sade);
  var k = {}; ['Belge No', 'Tür', 'Ad Soyad veya Firma', 'Standart', 'Kapsam', 'Geçerlilik', 'Durum'].forEach(function (b) {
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
    return { sonuc: sonuc, no: r[k['Belge No']].trim(), sahip: firma ? r[k['Ad Soyad veya Firma']].trim() : gizle(sahip), standart: r[k['Standart']], kapsam: r[k['Kapsam']], gecerlilik: t };
  }
  cache.put(key, String(hata + 1), 600);
  return { sonuc: 'yok' };
}

// AYŞE YILMAZ > A*** Y***
function gizle(ad) { return ad.split(' ').map(function (x) { return x.charAt(0) + '***'; }).join(' '); }

function tarih(v, tz) {
  if (Object.prototype.toString.call(v) === '[object Date]') return Utilities.formatDate(v, tz, 'yyyy-MM-dd');
  var m = String(v).trim().match(/^(\d{1,2})[./](\d{1,2})[./](\d{4})$/);
  return m ? m[3] + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[1]).slice(-2) : '';
}
