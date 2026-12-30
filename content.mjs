// Sitedeki tüm hizmet metinleri. Düzenledikten sonra: node build.mjs
export const groups = [
  { id: 'belgelendirme', title: 'Belgelendirme', photo: 'celik',
    lead: 'Yönetim sisteminizin, ürününüzün ve personelinizin ilgili standarda uygunluğunu değerlendirip belgeye bağlıyoruz.',
    pages: ['sistem-belgelendirme', 'urun-belgelendirme', 'personel-belgelendirme'] },
  { id: 'muayene', title: 'Muayene', photo: 'muayene',
    lead: 'Kaynaklı birleşimleri ve metal malzemeleri, parçaya zarar vererek ya da vermeden test ediyor, sonucu raporluyoruz.',
    pages: ['tahribatsiz-muayene', 'tahribatli-muayene'] },
  { id: 'egitim', title: 'Eğitim', photo: 'egitim',
    lead: 'Atölyedeki kaynakçıdan kalite yöneticisine kadar, işin gerektirdiği bilgiyi uygulamayla birlikte veriyoruz.',
    pages: ['kaynak-teknolojileri-egitimleri', 'endustri-egitimleri'] },
];

export const pages = {
  'sistem-belgelendirme': {
    nav: 'Sistem belgelendirme', photo: 'ofis',
    h1: 'Yönetim sistemi belgelendirme',
    desc: 'ISO 9001, ISO 14001, ISO 45001, ISO 27001, ISO 22000 ve ISO 50001 yönetim sistemi belgelendirme: kapsam, süreç ve başvuru.',
    lead: 'İhaleler, ihracat ve büyük müşterilerin tedarikçi onayı çoğu zaman aynı soruyla başlar: ISO belgeniz var mı? Kuruluşunuzu denetliyor, standarda uygunluğunu belgeye bağlıyoruz.',
    frame: ['ISO/IEC 17021-1', 'Yönetim sistemi denetimi ve belgelendirmesi yapan kuruluşların şartlarını belirler: denetçi yetkinliği, tarafsızlık ve denetim süreci.'],
    listTitle: 'Hangi standart ne için?',
    rows: [
      ['ISO 9001', 'Kalite yönetimi', 'Her sektörden kuruluş için temel belge. İhale ve tedarikçi onaylarında en sık istenen standart.'],
      ['ISO 14001', 'Çevre yönetimi', 'Atık, emisyon ve kaynak kullanımını kontrol altına almak isteyen üretici ve hizmet kuruluşları.'],
      ['ISO 45001', 'İş sağlığı ve güvenliği', 'Şantiye, atölye, fabrika gibi risk düzeyi yüksek çalışma alanları.'],
      ['ISO/IEC 27001', 'Bilgi güvenliği', 'Yazılım, finans, sağlık ve müşteri verisi işleyen tüm kuruluşlar.'],
      ['ISO 22000', 'Gıda güvenliği', 'Üretimden depolamaya ve servise kadar gıda zincirindeki işletmeler.'],
      ['ISO 50001', 'Enerji yönetimi', 'Enerji tüketimi yüksek tesisler ve enerji verimliliğini ölçmek isteyen kuruluşlar.'],
    ],
    widget: 'cycle',
    faq: [
      ['Belge ne kadar süre geçerli?', 'Yönetim sistemi belgeleri üç yıllık bir döngüyle yürür. Bu süre içinde yıllık gözetim denetimleri yapılır, süre dolmadan yeniden belgelendirme denetimi planlanır.'],
      ['Birden fazla standart aynı anda alınabilir mi?', 'Evet. ISO 9001, 14001 ve 45001 ortak bir çatı yapıyı paylaşır. Birlikte denetlenmeleri tekrar eden işi azaltır.'],
      ['Sistemi bizim için siz kurar mısınız?', 'Hayır. Belgelendirme yapan bir kuruluşun aynı müşteriye yönetim sistemi danışmanlığı vermesi tarafsızlık ilkesine aykırıdır. Biz yalnızca değerlendiririz.'],
    ] },

  'urun-belgelendirme': {
    nav: 'Ürün belgelendirme', photo: 'tesis',
    h1: 'Ürün ve imalat belgelendirme',
    desc: 'EN 1090-1, ISO 3834, EN 15085-2, basınçlı ekipman ve kaynak prosedürü (WPQR) belgelendirme hizmetleri.',
    lead: 'Çelik konstrüksiyondan basınçlı kaba, ürününüzün hedef pazarın teknik şartlarını karşıladığını ve kaynaklı imalatınızın kontrol altında olduğunu gösterin.',
    frame: ['ISO/IEC 17065', 'Ürün, süreç ve hizmet belgelendirmesi yapan kuruluşların şartlarını belirler.'],
    listTitle: 'Çalıştığımız konular',
    rows: [
      ['EN 1090-1', 'Çelik ve alüminyum taşıyıcı yapılar', 'Avrupa pazarına sunulan taşıyıcı çelik ve alüminyum elemanlarda CE işaretinin dayanağıdır. Fabrika üretim kontrolü değerlendirilir.'],
      ['ISO 3834', 'Kaynaklı imalat kalitesi', 'Kaynaklı imalat yapan firmanın kalite şartları. Kapsamlı, standart ve temel düzey olarak 2, 3 ve 4. bölümlere ayrılır.'],
      ['EN 15085-2', 'Raylı araç kaynağı', 'Raylı araç ve parçalarının kaynağını yapan imalatçılar için.'],
      ['2014/68/AB', 'Basınçlı ekipman', '0,5 barın üzerinde basınçla çalışan kap, boru ve donanımlar için Avrupa yönetmeliği.'],
      ['ISO 15614-1', 'Kaynak prosedürü onayı (WPQR)', 'Kaynak yönteminizin istenen dayanımı verdiği test parçasıyla kanıtlanır, sonuç WPQR belgesine işlenir.'],
      ['ASME IX', 'ASME kaynak prosedürü (PQR)', 'Aynı onayın ASME karşılığı. Test sonucu PQR kaydına işlenir, WPS buna dayanır.'],
    ],
    faq: [
      ['CE işareti her ürün için gerekli mi?', 'Hayır. Yalnızca ilgili Avrupa mevzuatının kapsadığı ürün gruplarında zorunludur. Ürününüzü yazın, hangi mevzuata girdiğini birlikte belirleyelim.'],
      ['Onaylanmış kuruluş ne zaman gerekir?', 'Bazı ürün ve risk sınıflarında değerlendirmeyi yalnızca onaylanmış kuruluş yapabilir. Teklif aşamasında hangi adımların bu kapsama girdiğini açıkça belirtiriz.'],
      ['WPS ile WPQR arasındaki fark nedir?', 'WPS, kaynakçının uygulayacağı talimattır. WPQR ise bu talimatın dayandığı yöntemin test edilip onaylandığını gösteren kayıttır.'],
    ] },

  'personel-belgelendirme': {
    nav: 'Personel belgelendirme', photo: 'kaynakci',
    h1: 'Kaynakçı ve personel belgelendirme',
    desc: 'ISO 9606-1 kaynakçı belgesi, ISO 14732 kaynak operatörü, ISO 13585 sert lehimci ve ISO 9712 tahribatsız muayene personeli belgelendirme.',
    lead: 'Belge, kaynakçının hangi yöntemle, hangi malzemede ve hangi pozisyonda yetkin olduğunu gösterir. Sınavı uyguluyor, numuneyi test ediyor, sonucu belgelendiriyoruz.',
    frame: ['ISO/IEC 17024', 'Personel belgelendirmesi yapan kuruluşların şartlarını belirler: sınavın tarafsızlığı, sınav yapanların yetkinliği ve belge kararının bağımsız verilmesi.'],
    cmpText: 'Kaynakçılarınızı EN ISO ya da ASME kurallarına göre belgelendiriyoruz. Avrupa projelerinde genellikle EN ISO, basınçlı kap ve petrokimya projelerinde çoğunlukla ASME istenir.',
    cmp: [['Çelik kaynakçısı', 'EN ISO 9606-1', 'ASME Section IX (WPQ)'], ['Alüminyum kaynakçısı', 'EN ISO 9606-2', 'ASME Section IX (WPQ)'], ['Kaynak operatörü', 'EN ISO 14732', 'ASME Section IX (WOPQ)'], ['Sert lehimci', 'EN ISO 13585', 'ASME Section IX, Part QB'], ['Süreklilik', '6 ayda bir teyit', '6 ay içinde aynı yöntemle kaynak yapma şartı']],
    listTitle: 'Belge türleri',
    rows: [
      ['EN ISO 9606-1', 'Çelik kaynakçısı', 'Elle ve yarı otomatik ergitme kaynağı yapan kaynakçılar.'],
      ['EN ISO 9606-2', 'Alüminyum kaynakçısı', 'Alüminyum ve alaşımlarında çalışan kaynakçılar.'],
      ['EN ISO 14732', 'Kaynak operatörü ve ayarcısı', 'Mekanize, otomatik ve robotik kaynak sistemlerini kullanan personel.'],
      ['EN ISO 13585', 'Sert lehimci', 'Sert lehimleme yapan personel ve operatörler.'],
      ['ASME IX', 'ASME kaynakçı ve operatör yeterliliği', 'Basınçlı kap, kazan ve proses borulama işlerinde çalışan kaynakçı ve operatörler.'],
      ['ISO 9712', 'Tahribatsız muayene personeli', 'Muayene yöntemi bazında seviye 1, 2 ve 3.'],
    ],
    widget: 'decoder',
    faq: [
      ['Kaynakçı belgesi ne kadar geçerli?', 'ISO 9606-1 belgesinin 6 ayda bir teyit edilmesi gerekir, teyit edilmeyen belge geçersiz olur. Toplam geçerlilik, seçilen yenileme yöntemine göre değişir.'],
      ['ISO 9606 belgesi MYK belgesinin yerine geçer mi?', 'Hayır, ikisi farklı belgelerdir. MYK mesleki yeterlilik belgesi, tebliğlerle belirlenen mesleklerde yasal çalışma şartıdır. ISO 9606 ise projelerin ve müşterilerin istediği teknik yeterlilik belgesidir.'],
      ['Sınav bizim atölyemizde yapılabilir mi?', 'Uygun ekipman ve güvenlik koşulları varsa yerinde sınav planlanabilir. Kaynakçı sayısını, yöntemi ve malzemeyi yazmanız yeterli.'],
    ] },

  'tahribatsiz-muayene': {
    nav: 'Tahribatsız muayene', photo: 'tarama',
    h1: 'Tahribatsız muayene (NDT)',
    desc: 'Görsel, sıvı penetrant, manyetik parçacık, ultrasonik, radyografik ve girdap akımı muayenesi. İlgili ISO standartları ve hangi yöntemin hangi hatayı bulduğu.',
    lead: 'Parçayı kesmeden, kullanım ömründen eksiltmeden içindeki ve yüzeyindeki hatayı buluyoruz. Doğru yöntem, aranan hatanın yerine ve malzemeye göre seçilir.',
    frame: ['ISO/IEC 17020', 'Muayene kuruluşlarının şartlarını belirler: tarafsızlık, muayene personelinin yetkinliği, ekipmanın kontrolü ve raporlama.'],
    cmpText: 'Muayene, projenizin şartnamesine göre EN ISO ya da ASME kurallarıyla yapılır ve raporda uygulanan standart yazar.',
    cmp: [['VT, görsel', 'EN ISO 17637', 'ASME Section V, Article 9'], ['PT, sıvı penetrant', 'EN ISO 3452-1', 'ASME Section V, Article 6'], ['MT, manyetik parçacık', 'EN ISO 17638', 'ASME Section V, Article 7'], ['UT, ultrasonik', 'EN ISO 17640', 'ASME Section V, Article 4'], ['RT, radyografik', 'EN ISO 17636-1 ve 17636-2', 'ASME Section V, Article 2'], ['ET, girdap akımı', 'EN ISO 17643', 'ASME Section V, Article 8']],
    listTitle: 'Yöntemler ve standartlar',
    rows: [
      ['VT', 'Görsel muayene', 'Her muayenenin ilk adımı. Yanma oluğu, taşma, çökme ve yüzeye açık çatlaklar aranır.', 'ISO 17637'],
      ['PT', 'Sıvı penetrant', 'Yüzeye açık ince çatlak ve gözenekleri renkli ya da floresan sıvıyla görünür kılar. Manyetik olmayan metallerde de çalışır.', 'ISO 3452-1'],
      ['MT', 'Manyetik parçacık', 'Çelik gibi manyetik malzemelerde yüzeydeki ve yüzeye yakın çatlakları hızla gösterir.', 'ISO 17638'],
      ['UT', 'Ultrasonik muayene', 'Ses dalgasıyla iç hatanın yerini ve derinliğini belirler. Kalın kesitlerde güçlüdür. Faz dizili (PAUT) ve TOFD teknikleri de vardır.', 'ISO 17640'],
      ['RT', 'Radyografik muayene', 'X ya da gama ışınıyla kaynağın iç görüntüsünü kaydeder. Gözenek ve cüruf gibi hacimsel hatalarda etkilidir.', 'ISO 17636-1, 17636-2'],
      ['ET', 'Girdap akımı', 'İletken malzemelerde yüzey ve yüzeye yakın hataları bulur. Boya ya da kaplama üzerinden uygulanabilir.', 'ISO 17643'],
    ],
    widget: 'ndt',
    faq: [
      ['Hangi yöntemi seçmeliyim?', 'Çoğu zaman proje şartnamesi ya da ürün standardı belirler. Belirlenmemişse malzemeyi, kalınlığı ve parçanın nerede çalışacağını yazın, uygun yöntemi önerelim.'],
      ['Kabul sınırı neye göre belirlenir?', 'Çelik kaynaklarında kalite seviyeleri genellikle ISO 5817 ile tanımlanır (B, C, D). Her muayene yönteminin buna karşılık gelen ayrı bir kabul standardı vardır.'],
      ['Sahada muayene yapılır mı?', 'Taşınabilir ekipmanla yapılan yöntemler şantiyede ve tesiste uygulanabilir. Radyografide radyasyon güvenliği için ayrıca alan planlaması gerekir.'],
      ['Akredite rapor alabilir miyim?', 'Evet, teklif isterken belirtmeniz yeterli. Akredite raporlar, ilgili kapsamda akredite ayrı bir kuruluş tarafından ve o kuruluş adına düzenlenir. Kuruluşu ve kapsamını teklifte yazılı olarak bildiririz.'],
    ] },

  'tahribatli-muayene': {
    nav: 'Tahribatlı muayene', photo: 'numune',
    h1: 'Tahribatlı muayene',
    desc: 'Kaynaklı numunelerde çekme, eğme, çentik darbe, sertlik, kırma ve makro-mikro inceleme testleri ile ilgili ISO standartları.',
    lead: 'Kaynağın ne kadar yük taşıdığını öğrenmenin kesin yolu, numuneyi kopana kadar zorlamaktır. Kaynak prosedürü onayında ve kaynakçı sınavlarında bu testler kullanılır.',
    frame: ['ISO/IEC 17025', 'Deney ve kalibrasyon laboratuvarlarının şartlarını belirler: kalibrasyonlu cihaz, geçerli yöntem, ölçüm belirsizliği ve izlenebilir sonuç.'],
    cmpText: 'Kaynak prosedürü ve kaynakçı sınavı numuneleri iki kural setine göre de test edilebilir.',
    cmp: [['Prosedür onayı', 'EN ISO 15614-1 (WPQR)', 'ASME Section IX (PQR)'], ['Çekme testi', 'EN ISO 4136', 'ASME Section IX, QW-150'], ['Eğme testi', 'EN ISO 5173', 'ASME Section IX, QW-160'], ['Çentik darbe', 'EN ISO 9016', 'ASME Section IX, QW-170']],
    listTitle: 'Testler ve standartlar',
    rows: [
      ['Çekme', 'Dayanım', 'Numune kopana kadar çekilir. Kaynağın ana malzeme kadar güçlü olup olmadığı görülür.', 'ISO 4136'],
      ['Eğme', 'Süneklik', 'Kaynak dikişi bükülür, yüzeyde çatlak açılıp açılmadığına bakılır.', 'ISO 5173'],
      ['Çentik darbe', 'Tokluk', 'Çentikli numuneye sarkaçla vurulur. Özellikle düşük sıcaklıkta kırılganlığı ortaya çıkarır.', 'ISO 9016'],
      ['Sertlik', 'Isı etkisi', 'Kaynak metalinden ana malzemeye doğru sertlik ölçülür, aşırı sertleşen bölge bulunur.', 'ISO 9015-1'],
      ['Makro ve mikro', 'İç yapı', 'Kesit parlatılıp dağlanır. Nüfuziyet, birleşme ve içyapı doğrudan görülür.', 'ISO 17639'],
      ['Kırma', 'Kesit hatası', 'Dikiş kırılır, kırık yüzeyinde gözenek ve birleşme hatası aranır.', 'ISO 9017'],
    ],
    widget: 'tensile',
    faq: [
      ['Hangi testlerin yapılacağına kim karar verir?', 'Kaynak prosedürü onayında ISO 15614-1, kaynakçı sınavında ISO 9606-1 hangi testlerin gerektiğini belirler. Müşteri şartnamesi ek test isteyebilir.'],
      ['Numuneyi nasıl hazırlamalıyım?', 'Test parçasının ölçüsü standarda, malzemeye ve kalınlığa göre değişir. Kaynağı yapmadan önce bize yazın, gereken ölçüleri iletelim.'],
      ['Raporda neler olur?', 'Numune bilgileri, uygulanan standart, ölçülen değerler ve kabul şartına göre sonuç yer alır.'],
      ['Akredite rapor alabilir miyim?', 'Evet, teklif isterken belirtmeniz yeterli. Akredite raporlar, ilgili kapsamda akredite ayrı bir kuruluş tarafından ve o kuruluş adına düzenlenir. Kuruluşu ve kapsamını teklifte yazılı olarak bildiririz.'],
    ] },

  'kaynak-teknolojileri-egitimleri': {
    nav: 'Kaynak teknolojileri eğitimleri', photo: 'atolye',
    h1: 'Kaynak teknolojileri eğitimleri',
    desc: 'MIG/MAG, TIG ve elektrod kaynakçı eğitimi, kaynak koordinasyonu, WPS hazırlama, kaynak muayenesi ve robotik kaynak eğitimleri.',
    lead: 'İlk dikişini çekecek adaydan kaynak koordinatörüne kadar. Uygulama ağırlıklı, firmanızın malzemesine ve yöntemine göre uyarlanabilen eğitimler.',
    listTitle: 'Eğitim başlıkları',
    rows: [
      ['MIG/MAG', 'Gazaltı kaynakçı eğitimi', 'Makine ayarı, tel ve gaz seçimi, pozisyon kaynağı.'],
      ['TIG', 'Argon kaynakçı eğitimi', 'Paslanmaz, alüminyum ve ince kesitlerde temiz dikiş.'],
      ['Elektrod', 'Örtülü elektrod kaynakçı eğitimi', 'Saha ve şantiye koşullarında kaynak, elektrod seçimi ve kurutma.'],
      ['Sınav hazırlık', 'ISO 9606-1 sınavına hazırlık', 'Sınav pozisyonunda uygulama ve sık yapılan hataların düzeltilmesi.'],
      ['ISO 14731', 'Kaynak koordinasyonu', 'Kaynak koordinasyon personelinin görev ve sorumlulukları.'],
      ['WPS ve WPQR', 'Kaynak dokümantasyonu', 'Kaynak talimatı hazırlama, okuma ve prosedür onay süreci.'],
      ['Robotik', 'Robotik kaynak ve operatörlük', 'Program mantığı, parametre ayarı ve hata giderme.'],
    ],
    faq: [
      ['Eğitim sonunda hangi belge verilir?', 'Eğitimi tamamlayanlara katılım belgesi verilir. ISO 9606-1 gibi kaynakçı belgeleri ise ayrı bir sınavla alınır, eğitim tek başına yeterli değildir.'],
      ['Eğitimi sizden alan sınavda avantajlı olur mu?', 'Hayır. Sınav ve belgelendirme kararı eğitimden bağımsızdır. Eğitim almak belge alınacağı anlamına gelmez.'],
      ['Firmamıza özel program yapılır mı?', 'Evet. Katılımcı sayısını, mevcut seviyeyi ve kullandığınız yöntemi yazın, programı buna göre hazırlayalım.'],
    ] },

  'endustri-egitimleri': {
    nav: 'Endüstri eğitimleri', photo: 'fabrika',
    h1: 'Endüstri eğitimleri',
    desc: 'ISO 9001, ISO 14001, ISO 45001 bilgilendirme ve iç denetçi eğitimleri, tahribatsız muayene, teknik resim ve kalite araçları eğitimleri.',
    lead: 'Standardı okumak başka, sahada uygulamak başka. Kalite, üretim ve muayene ekipleri için kendi işlerinden örneklerle ilerleyen eğitimler.',
    listTitle: 'Eğitim başlıkları',
    rows: [
      ['Temel', 'ISO 9001, 14001 ve 45001 bilgilendirme', 'Standart maddelerinin günlük işteki karşılığı.'],
      ['İç denetçi', 'Yönetim sistemi iç denetçi eğitimi', 'Denetim planlama, soru sorma, bulgu yazma ve takip.'],
      ['2026 geçişi', 'ISO 9001:2026 ve ISO 14001:2026', 'Yeni sürümlerde değişenler ve geçiş için yapılacaklar.'],
      ['NDT', 'Tahribatsız muayene eğitimleri', 'VT, PT, MT, UT ve RT yöntemlerinde temel ilkeler ve uygulama.'],
      ['Teknik resim', 'Teknik resim ve kaynak sembolleri', 'İmalat resmini ve ISO 2553 kaynak sembollerini doğru okuma.'],
      ['Kalite araçları', 'Hata analizi ve sürekli iyileştirme', 'FMEA, kök neden analizi, 5S ve yalın üretim temelleri.'],
    ],
    faq: [
      ['Eğitimler nerede yapılıyor?', 'Teorik eğitimler firmanızda ya da çevrim içi planlanabilir. Uygulamalı olanlar için uygun atölye ve ekipman gerekir.'],
      ['Kaç kişiyle açılır?', 'Konuya ve uygulama oranına göre değişir. Kişi sayınızı yazın, uygun formatı önerelim.'],
      ['İç denetçi eğitimi alan kişi kendi firmasını denetleyebilir mi?', 'İç denetim yapabilir, ancak kendi yaptığı işi denetlememelidir. Belgelendirme denetimi ise bağımsız kuruluş tarafından yapılır.'],
    ] },
};

// Ana sayfadaki "Size ne lazım?" seçici
export const needs = [
  ['İhale için ISO belgesi istiyorlar', 'sistem-belgelendirme', 'Yönetim sistemi belgelendirme', 'Şartnamede yazan standardı kontrol edin: çoğunlukla ISO 9001 istenir, bazen 14001 ve 45001 birlikte aranır.', ['Çalışan sayınız', 'Faaliyet konunuz', 'Şartnamedeki standart']],
  ['Kaynakçılarım belge almalı', 'personel-belgelendirme', 'ISO 9606-1 kaynakçı belgelendirme', 'Belge; yöntem, malzeme, kalınlık ve pozisyona göre düzenlenir. Kapsamı işinize göre seçmek gereksiz sınavı önler.', ['Kaynakçı sayısı', 'Kaynak yöntemi', 'Malzeme ve kalınlık']],
  ['Kaynak dikişini kontrol ettireceğim', 'tahribatsiz-muayene', 'Tahribatsız muayene', 'Yüzey hatası için VT, PT ve MT; iç hata için UT ve RT kullanılır.', ['Malzeme ve kalınlık', 'Dikiş uzunluğu ya da parça adedi', 'Parçanın bulunduğu yer']],
  ['Çelik konstrüksiyon ihraç edeceğim', 'urun-belgelendirme', 'EN 1090-1 ve ISO 3834', 'Avrupa pazarına sunulan taşıyıcı çelik elemanlarda CE işareti EN 1090-1 üzerinden yürür. Kaynak kalitesi ISO 3834 ile desteklenir.', ['Ürün türü', 'Hedef ülke', 'Uygulama sınıfı (EXC)']],
  ['WPS ve WPQR hazırlatacağım', 'tahribatli-muayene', 'Kaynak prosedürü testleri', 'Test parçası kaynatılır, kesilir ve ISO 15614-1 uyarınca test edilir. Sonuçlar WPQR kaydına işlenir.', ['Kaynak yöntemi', 'Malzeme kalitesi', 'Kalınlık aralığı']],
  ['Ekibime eğitim aldıracağım', 'kaynak-teknolojileri-egitimleri', 'Kaynak ve endüstri eğitimleri', 'Kaynak uygulamasından iç denetçiliğe kadar, seviyeye göre program hazırlanır.', ['Katılımcı sayısı', 'Konu', 'Eğitim yeri']],
];
