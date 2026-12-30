# OnBoard Certification web sitesi

Kurulum, yayına alma ve WhatsApp adımları: `kilavuz/OnBoard-kullanim-kilavuzu.pdf`

## Siteyi değiştirmek (kaynak dosyalar, Node.js gerekir)
- `config.json`: telefon, WhatsApp, e-posta, adres, alan adı, takvim ve sorgu adresleri
- `content.mjs`: hizmet metinleri. `standards.mjs`: bilgi köşesi. `wizard.mjs`: teklif sihirbazı soruları
- `en.json`: İngilizce karşılıklar (Türkçe metin: İngilizce metin). Eksik kalanlar `en-eksik.json` dosyasına yazılır.
- `node build.mjs`: siteyi `dist/` klasörüne üretir. Yayınlanacak klasör budur, İngilizce sayfalar `dist/en/` içindedir.
- `domain` alanı doldurulup yeniden üretilince arama motorları için site haritası ve dil bağlantıları eklenir.

Üretilmiş sitede e-posta, takvim ve sorgu adresleri `assets/ayarlar.js` dosyasından da değiştirilebilir.
Takvim ve belge tabloları AYRI Google dosyalarında tutulmalıdır: takvim herkese açık yayınlanır.
