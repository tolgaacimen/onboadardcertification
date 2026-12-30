# OnBoard Certification web sitesi

Günlük kullanım: `kilavuz/OnBoard-kullanim-kilavuzu.pdf`

## Siteyi değiştirmek (kaynak dosyalar, Node.js gerekir)
- `config.json`: `unvan` (resmî ticaret unvanı), `kvkkEposta` (KVKK başvuru adresi), telefon, WhatsApp, e-posta, adres, alan adı, Google betiği adresi (`googleUrl`)
- `content.mjs`: hizmet metinleri. `standards.mjs`: bilgi köşesi. `wizard.mjs`: teklif sihirbazı soruları. `kvkk.mjs`: KVKK aydınlatma metni
- `blog.mjs`: blog. Yazılar Google tablosundaki `Blog` sayfasından ve `OnBoard Blog` klasöründeki Word dosyalarından üretim sırasında alınır. Google tarafında blog kurulu değilse `blog/` klasöründeki örnekler kullanılır.
- `en.json`: İngilizce karşılıklar (Türkçe metin: İngilizce metin). Eksik kalanlar `en-eksik.json` dosyasına yazılır.
- `npm install`, sonra `node build.mjs`: siteyi `dist/` klasörüne üretir. Yayınlanacak klasör budur, İngilizce sayfalar `dist/en/` içindedir.
- `domain` alanı arama motorları için site haritası ve dil bağlantılarında kullanılır.
- `uzantisiz: true` Cloudflare içindir (adresler `.html` olmadan). Başka bir barındırmada ya da dosyaları bilgisayarda açarken `false` yapın.

## Yayın (Cloudflare Workers)
Repo Cloudflare'a bağlandığında `wrangler.jsonc` yeterlidir: build command boş, deploy command `npx wrangler deploy`. `main` dalına gelen her değişiklik siteyi kendiliğinden günceller.

E-posta, Google betiği adresi (`googleUrl`)ni `config.json` içinde değiştirin, `dist/assets/ayarlar.js` her üretimde buradan yazılır.
Takvim, belge sorgulama ve PDF'ler `google/onboard-google-betigi.gs` ile çalışır. Tablo ve PDF klasörü gizli kalır, web'de yayınlanmaz.
