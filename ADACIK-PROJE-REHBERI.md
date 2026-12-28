# Adacık · Proje rehberi ve geliştirme günlüğü

**0.23.0 · 28 Aralık 2026**
[Adacık'ı oyna](https://yasin-kr.github.io/adacik/) · [GitHub](https://github.com/yasin-kr/adacik) · [Benim Dünyam tasarımı](benim_dunyam.md) · [Bulutköy denemesi](https://yasin-kr.github.io/adacik/?deneme=1) · [0.23.0 kaynak arşivi](https://yasin-kr.github.io/adacik/ADACIK-v0.23.0.zip)

Adacık tek elle oynanan kısa bir ada bulmacası. Her turda yolları birbirine bağlayarak küçük bir dünya kurarsın. Bulmacalar ve kişisel adan hesap açmadan çalışır. İlerleme aynı tarayıcıda saklanır. Keşfet, oyuncu yayınları ve beğeniler için ayrı bir çevrimiçi hizmet kullanır.

## 0.23.0 · 28 Aralık 2026

**Benim Dünyam · Büyük yapılar ve mimari**

[Saatköy gündüz](https://yasin-kr.github.io/adacik/?deneme=mimari) · [Saatköy gece](https://yasin-kr.github.io/adacik/?deneme=mimari-gece) · [Yapıları incele](https://yasin-kr.github.io/adacik/mimari-0.23.0.webp) · [Gece ışıkları](https://yasin-kr.github.io/adacik/mimari-gece-0.23.0.webp)

- Yel değirmeninin kanatları ve su değirmeninin çarkı dönüyor. Saat kulesi cihazın yerel saatini gösteriyor. Akrep, yelkovan ve saniye kolu ayrı hareket ediyor.
- Şatonun burçları ve sarayın altın işlemeli kubbeleri farklı silüetler oluşturuyor. Kulelerdeki bayraklar rüzgârla dalgalanıyor.
- Kır evi, dağ evi, ağaç evi, kamelya ve pergola çeşitlerinin çatıları, ahşap işleri, pencereleri ve fenerleri yenilendi. Gün batımında ve gece ışıklar yanıyor.
- On dünyada dokuz yapı türüne ait 136 katalog çeşidi ve Torii kapısı güncellendi. Bu sayıya eski kayıtlarda bulunan çeşitler de dahil. Efsanevi ödüller kendi modellerini koruyor.
- Gündüz ve gece denemeleri ayrı kayıt kullanıyor. Mevcut adaların yerleşimleri, dekorların kapladığı alan ve açılma koşulları aynı kaldı.

### Mimari çizimi

Gövde, gece ışıkları ve hareketli bölümler yapı başına en çok üç çizim grubunda toplanıyor. Aynı modelin kopyaları ortak geometri kullanıyor. WebGL görünümünde rüzgâr ve saat bilgisi çizim sırasında paylaşılıyor. Yazılımsal görünüm sabit binaların derinliğini saklıyor ve hareketli parçaları yeniden çiziyor. Bu görünümde, hareketli yapı sayısı aynı anda onla sınırlı. Düzenleme ve azaltılmış hareket modunda animasyon duruyor.

[Denetimler ve tekrar çalıştırma adımları](TEST-SURUMU.md#0230--28-aralık-2026)

## 0.22.0 · 28 Aralık 2026

**Evcil dostlar, 19 köprü ve su bahçeleri**

[Evcil dostlar](https://yasin-kr.github.io/adacik/dostlar-0.22.0.webp) · [19 köprü gündüz](https://yasin-kr.github.io/adacik/kopruler-day-0.22.0.webp) · [19 köprü gece](https://yasin-kr.github.io/adacik/kopruler-night-0.22.0.webp) · [Şelaleler ve çiçekler](https://yasin-kr.github.io/adacik/bahce-0.22.0.webp)

[Bal ve Pamuk’la tanış](https://yasin-kr.github.io/adacik/?deneme=dostlar&ekran=pets) · [Bulutköy’ü gez](https://yasin-kr.github.io/adacik/?deneme=1)

- Evcil dostların gözleri, tüyleri, kanatları ve aksesuarları yenilendi. Gökçe’nin efsanevi görünümü 30.000 yıldızda açılıyor. Önceden Gece’yi edinmiş oyuncular onu adalarında görmeye devam ediyor.
- Bulmacalardaki ve yan adalardaki 19 köprünün her biri kendi korkuluk, zemin ve fener tasarımına sahip. Gün batımında ve gece fenerler yanıyor.
- On dünyanın şelaleleri, çeşmeleri, kaynakları, göletleri ve çiçekleri yenilendi. Kıyıya yerleştirilen bir gölet ya da dere dışarı bakıyorsa su adanın kenarından aşağı akıyor.
- Mevcut ada, ilerleme, köprü seçimi ve edinilen içerikler aynı kayıtlarla çalışıyor. Deneme bağlantıları kendi kayıtlarını kullanıyor.

### Çizim ve kayıt

Yan ada köprüleri her iki görünümde aynı geometrik tarifi kullanır. Gövde ve ışıklar iki çizim çağrısında toplanır. Gündüz ve gece ışıklarında 180 dekorlu Bulutköy denemesinde sırasıyla 75 ve 79 çizim çağrısı ölçüldü. Bu ölçüm fiziksel telefondaki kare hızını göstermez.

Evcil dostun büyük portresi mevcut ada çizicisini kullanır. WebGL kullanılamıyorsa portre ve manzara 2B olarak çizilir. Ana ekran önizlemesi yeni sürümle bir kez yenilenir. Deneme kayıtları oyuncunun ada kaydından ayrıdır.

312 otomatik test geçti. Çevrimdışı açılış paketi 100 dosya ve 3.416.705 bayt içeriyor. Kaynak arşivi ile bu sayfadaki karşılaştırma görselleri oyun önbelleğinin dışında kalıyor. [Kontrolleri tekrarla](TEST-SURUMU.md#0220--28-aralık-2026)

## 0.21.0 · Benim Dünyam ve Masalsı sakinler

[Altı oyun modelini gör](https://yasin-kr.github.io/adacik/masalsi-0.21.0.webp) · [Sakinleri dene](https://yasin-kr.github.io/adacik/?deneme=dostlar) · [Filiz’le oyna](https://yasin-kr.github.io/adacik/?deneme=yoldas) · [Dokuz adayı gez](https://yasin-kr.github.io/adacik/?deneme=1)

- Ada için Canlı görünüm seçildi. Dördüncü seçenekteki sıcak güneş ve serin gölgeler günün dört farklı saatine uyarlandı. Zemin, sarmaşık, çimen, kaya ve gölge ayrıntıları ada başına tek yüzeyde kalıyor. On tema için yakın ve uzak düzeylerin her biri kendi 512 × 512 dokusunu paylaşıyor.
- Altı sakinde dördüncü tasarım kullanıldı. Gözler, saç şekilleri, örgüler, işlemeler ve küçük kişisel eşyalar farklı. Her sakin bir çizim çağrısı kullanıyor. Yakın ve uzak görünüm aynı iskeletle çalışıyor. Uzakta üçgen sayısı yarıdan fazla azalıyor. Giydir ekranı, etkin adanın 3B çizicisini kullanarak seçilen kıyafeti tek karede gösteriyor.
- Bulmacada kamera yönleri, yürüyüş, el sallama ve kalp için her karakterin kendi 25 karelik WebP dosyası var. Yalnız seçili yol arkadaşının dosyası çözülüyor. Özel giysilerde ve çevrimdışı görsel eksikse hareketli Canvas çizimi devreye giriyor. Portre, ev ve yürüyüş görselleri ertelenen çevrimdışı pakette.
- 12 ağaç ve 8 bitkinin yakın görünümleri, uzak görünümleri ve envanter çizimleri yenilendi. 11 evde gövde ve aydınlık camlar iki yüzeyde birleşiyor. Bacalar model konumunu izliyor. Ev seçim kartlarını gerçek modellerden üretiyoruz.
- Ana ekran görselinin sürümü değişti. Eski görsel ilk uygun anda yeniden oluşturuluyor. Kullanıcının ada kaydına, envanterine, bulmaca hedefine ve açılma koşullarına dokunulmadı.

### Sürüm doğrulaması

301 test, üretim ve geliştirici derlemeleri, çevrimdışı önbellek ve tarayıcı kontrolleri geçti. 390 × 844 ekranlı Bulutköy testinde 180 dekor, ana ada ve sekiz yan ada vardı. Gündüz çizilen üçgen sayısı 222.311’den 181.689’a indi. Gece 224.647’den 184.025’e indi. Çizim çağrısı sayısı gündüz 77, gece 81 olarak kaldı. Çevrimdışı çekirdek 100 dosya ve 3.309.146 bayt. Karşılaştırma görseli ve kaynak arşivi oyun önbelleğine alınmıyor.

[Kontrolleri tekrarla](TEST-SURUMU.md#masalsı-sakinler). Fiziksel iPhone Safari ve giriş düzeyi Android cihazlarda kare süresi, bellek ve ısınma ölçümü bekliyor. Tarayıcı ölçümleri telefon hızını göstermiyor.

## 0.20.0 · On dünyada Canlı bulmaca adaları

[10 bulmaca adasını karşılaştır](https://yasin-kr.github.io/adacik/canli-0.20.0.webp) · [Dünyaların görsel ayrıntıları ve kuralları](ZORLUK.md) · [Mobil test adımları](TEST-SURUMU.md#canlı-bulmaca-adaları)

- On temada adanın yüzeyi, kaya yüzleri, kenarları, bitkileri ve taş yolları aynı açıdan çiziliyor. Ahşap köprünün yatay ve dikey görselleri yenilendi. Satın alınan ve kazanılan köprü görünümleri kullanılmaya devam ediyor.
- Bahar için başlangıç ve canlanma görselleri ayrı tutuluyor. Büyük nesnelerin yerleşimi yolları, taçları, kaynakları ve özel bağlantı uçlarını hesaba katıyor. Kamera, köprülerin hizasını ve dokunma alanlarını koruyor. Kişisel ada ve ana menü kendi görsellerini kullanıyor.
- 3B modellerin 12 açısı bilgisayarda hazırlanıyor. Oyun, aktif temanın açılarını tek bir WebP dosyasından okuyor. Dönüş sırasında zemin, taşlar ve bitkiler aynı açıya göre konumlanıyor. Ada yerleşimi ve ipucu çizgisi önbelleğe alınıyor. Çizim alanı en fazla 2× piksel yoğunluğu ve 1,25 milyon piksel ile sınırlı.
- 27 yeni WebP toplam 554.830 bayt. Bir temanın varsayılan bulmaca görselleri 56–81 kB, iki hâliyle Bahar 146 kB. Çevrimdışı çekirdek 98 dosya ve 3.220.863 bayt. Karşılaştırma görseli ve kaynak arşivi bu pakete dahil değil.

### Doğrulama

290 otomatik test geçti. Tüm 10.000 bölümde tema ve özel mekaniklerin yerleşimleri denetlendi. 100 bölgeden 120 bulmaca için 960 kare, ek olarak 50 dünya kartı durumu kontrol edildi. Bahar geçişleri ve farklı dönüş açıları ayrı sınandı.

Chromium mobil benzetiminde her dünyanın ilk bölümünde tek hamleden sonra bağlantı kesildi. Oyun çevrimdışı yeniden açıldı ve on bölüm toplam 92 dokunuşla üçer yıldızla tamamlandı. Fiziksel iPhone ve Android cihazlarda uzun oturum, pil tüketimi ve kare süreleri ayrıca ölçülmeli.

## 0.19.2 · Üç yıldız serisi

- Bölüm sonunda ve ana menüde “Üç yıldız serini koru” penceresi açılmaz. Başarımlar ekranı da üç yıldız serisi için tanıtım izlemeyi teklif etmez.
- Bir veya iki yıldızlı bitişte mevcut seri sona erer. Önceki sürümde yanıt bekleyen teklifler aynı kuralla kapanır. Rekorlar, kalıcı ödüller, bölüm sonuçları ve günlük seri korunur.
- `src/honours.js` içindeki `RUN_RECOVERY_ENABLED` kapalıdır. App Store sürümü için teklifin nasıl çalışacağı daha sonra değerlendirilecek.
- 287 otomatik test ve çevrimdışı kontroller geçti. Mobil tarayıcı benzetiminde 35. bölüm 10 hamlede bitirildi. İki yıldız göründü ve teklif açılmadan 36. bölüme geçildi. Tek yıldız ve eski kayıtta açık kalan teklif de denendi.

## 0.19.1 · Ana ekranda net ada görüntüsü

- Kişisel ada görseli, düzenleyici kapanırken tek bir kareden 768–1.152 piksel olarak hazırlanır. Oynarken kullanılan çözünürlük sınırları değişmedi. WebP üretemeyen tarayıcılarda PNG de tam çözünürlüğünü korur.
- Önceki 188 veya 364 piksellik önizleme, ana menüdeki ilk boş anda kayıtlı adadan yeniden çizilir. Düzenleme ekranı açılmaz ve ziyaret ödülü tetiklenmez. Yeni resim ayrı önbelleğe alınır. Cihaz buna izin vermezse oturum belleğinde kalır.
- 285 otomatik test ve çevrimdışı kurulum kontrolleri geçti. 390 × 844 ve 3× piksel yoğunluğunda Chromium ile WebGL ve 2B yolları denendi. Eski önizlemenin kendiliğinden yükseltildiği, sayfa yenilenince önbellekten geldiği ve adadan çıkarken güncellendiği doğrulandı.

## 0.19.0 · Dünyaların kuralları, kişisel ana ekran ve Bulut Çarşısı

### Oynanış

- 10 dünya, 100 bölge ve 10.000 doğrulanmış bulmaca. Her dünyada 100 çok kolay, 250 kolay, 400 normal, 200 zor ve 50 çok zor bölüm var. [Kural ve dağılım tablosu](ZORLUK.md) her 100’lük bölgeyi ayrı gösteriyor.
- Bahar’da temel dönüş, Sonbahar’da taş halkalı sabit ada, Kış’ta buz bağı, Sakura’da tomurcuklar, Çöl’de kum geçitleri, Tropikal’de şelale ve lagün, Büyülü Orman’da ateşböcekleri, Volkan’da lav kanalları, Ay Işığı’nda aynalar ve Gökyüzü Krallığı’nda yörüngeler var. Yeni kural ilk ziyarette anlatılıyor. Arkadaşlar yürüyebildikleri köprüleri izliyor.
- Geri al son dokunuşun tüm etkilerini geri sarıyor ve sayacı bir azaltıyor. Her denemede bir ücretsiz geri alma, üç ücretsiz ipucu ve sınırsız ücretsiz yeniden başlatma var. Bir bölümün yıldız hesabına yalnızca en iyi sonuç giriyor. 10.000. bölümün ilk bitişindeki hikâye ile 30.000 yıldızın kalıcı ejderha görünümü ayrı.
- Biten bölümler ve daha önce açılmış ürünler korunuyor. Eski sürümden kalan ilk on taslak sürüyor. Daha ileri taslaklar düzen değişikliğinden dolayı aynı bölümün başına dönüyor. Yeni taslaklar yeni kurallardaki dönüşleri ve geri alma geçmişini taşıyor.

### Ana ekran, ada ve ses

- Beş farklı bölümden sonra pusula açılıyor. Günün görevleri tamamlanınca bildirim ışığı sönüyor. Son ödüller penceresi kaldırıldı. On bölümden sonra ana ekranın ortasındaki sabit ada resmi Benim Dünyam’a götürüyor. Dönüşte ev simgesi ana ekrana, evin üzerindeki fırça ise tasarıma ait.
- [Benim Dünyam](benim_dunyam.md) içinde çift dokunma veya kamera açısını sıfırlayan kare yok. Fotoğraf ayarlarında ana ekran açısı saklanabiliyor. Okunan postalar silinebiliyor. Ayarlar’dan seçilen müzik kişisel adada da çalıyor. Otomatik seçenek dünya müziklerini izliyor.
- Bulmacalar ve sekiz yan ada için köprü tercihleri bağımsız. On dokuz görünümün altısı klasik ve ilerlemeyle, biri sekiz yan adayla, ikisi etkinlikle, onu çarşıyla ilişkili. Ada köprüleri hem 3B hem 2B çizilir.

### Ürünler ve test sürümü

- [Bulut Çarşısı](BULUT-CARSISI.md) 15 farklı bölümden sonra açılıyor. Sahip olunan parçaların indirimi, sade karakterden sete 20 TL’ye yükseltme, ortak aksesuarlar, geçici deneme ve hakların geri yüklenmesi test edilebilir. İpucu ve dekor ışıltısı için ortak günlük beş isteğe bağlı izleme hakkı var. Web sürümünde oyun içi tanıtım kullanılır.
- Gerçek ödeme ve reklam ağı kapalıdır. Yayından önce mağaza ürünleri, doğrulanmış makbuzlar, geri yükleme ve reklam sağlayıcısı gerekir. Test alımları gerçek oyuna geçmez. Oyuncu yedekleri satın alma makbuzlarını, test kayıtlarını ve çevrimiçi kimlikleri taşımaz.
- [Geliştirici paneli](TEST-SURUMU.md) ayrı giriş noktası ve kayıt alanı kullanır. Derlenmiş paneli herkese açık oyun dizinine kopyalama. Özel test adresinde Kritik Noktalar → Filiz → Açılış → Son hamleden başla dizisiyle 100. bölümü kontrol et. Bir dünya kuralını denemek için o dünyanın ilk bölümünü seç. Otomatik Test Merkezi cihaz üzerinde ayrı çalışır.

### Doğrulama ve sıradaki işler

- Node.js testlerinin 279’u da geçti. Katalog testi 10.000 düzeni ve hedefi, baştan sona oynama testi 30.000 yıldızı denetledi. Kayıt geri yükleme, bağımsız köprüler, müzik, dekor efektleri ve test satın alımlarının ayrılığı da kontrol edildi.
- 390 × 844 dokunmatik Chromium benzetiminde her dünyanın ilk bölümü ve son dünya finali hedefte üç yıldızla tamamlandı. WebGL ve 2B ada akışları denendi. Çevrimdışı çekirdek 97 dosya ve 3.141.405 bayt. Müzikler istek üzerine yüklenir. Önbellek geçişi, bağlantısız açılış, yeniden deneme ve kota kontrolleri geçti.
- Fiziksel iPhone Safari ve düşük donanımlı Android’de dokunma, ses karışımı, sıcaklık ve kare süresi ölçümleri bekliyor. Profil, ayrıntılı dekor envanteri, ücretli sakinlerin bilgi baloncukları ve sunucu taraflı hesap koruması sonraki tasarım konuları.

## 0.18.0 · Ada sakinleri ve kişisel ada

[Gündüz adasını gez](https://yasin-kr.github.io/adacik/?deneme=gunduz) · [Sakinleri incele](https://yasin-kr.github.io/adacik/?deneme=dostlar) · [Yoldaşla oyna](https://yasin-kr.github.io/adacik/?deneme=yoldas) · [Çarşı](https://yasin-kr.github.io/adacik/?deneme=carsi)

Güncel oyuncu kuralları ve dokuz festivalin ödülleri [Benim Dünyam](benim_dunyam.md) rehberinde. [Başarımlar](BASARIMLAR.md) ve [365 günlük görev takvimi](GOREV-TAKVIMI.md) oyun verisinden oluşturulur.

### Uygulananlar

- **Erişim** aynı tablodan yönetilir. Yeni kayıtta ada 10, çarşı 15, Filiz ve ortak etkinlikler 100, evler 125, çarşıdaki karakter ve aksesuarlar 150, evcil dostlar 200 farklı ana bölümle açılır. Çınar Kış dünyasına, Kiraz Sakura Festivali’ne bağlıdır. Fındık, Atlas ve Ayaz çarşıda denenebilir.
- **Ada** her adada bir sakin, büyütülmüş ana adada iki sakin barındırır. Bir sakinin çevresinde dört kısayol var. İsim alanı düzenlemeye gider. Eski iç içe menü, hediye ve anılar kaldırıldı. Çift dokunarak kamera sıfırlama kaldırıldı. Ev, hayvan, posta ve fotoğraf doğrudan ada üzerinden açılır.
- **Arkadaşlık** her sakin için ayrı hesaplanır. Sadece etkin yol arkadaşının ilk selamı otomatik. Günün ilk selamı, üç farklı etkinliğin her biri ve o sakinle ilk defa bitirilen her farklı bölüm birer puan verir. 0, 25, 100, 250 ve 500 puanda etkinlik havuzu değişir. Başlanan günün seçenekleri seviye atlayınca değişmez. Beş giysi yuvası bağımsızdır. Yol arkadaşının tepkileri puan ve hamle kurallarına etki etmez.
- **Ortak ev** her ada için bir tane kaydedilir. On dünya modeli, yedi parça ve her parça için iki ücretsiz seçim bulunur. Açılan parçalar kalıcıdır. Kedi ve köpek arasındaki ilk seçim bir kez yapılır. Hayvanlar köprülerden geçebilir ve aynı aksesuarları kullanabilir. Efsanevi ejderha 30.000 yıldız gerektirir.
- **Haftalık festival** için ilk sürümde on farklı ana bölüm hedefi seçildi. Ödüller elle değiştirilmez. Her hafta erişilebilir ve eksik bir ödül seçilir. İlk geçerli bitirişte seçim sabitlenir. Sonraki hafta puanlar sıfırlanır. Aynı bölüm o haftada tek kez sayılır. Tüm ödüller açıksa kart gizlenir. Günlük üç görev ve haftanın 5/7, 7/7 dekorları bağımsızdır.
- **Posta** kişisel adadaki zarf üzerinden son 40 yerel bildirimi gösterir. Her gün otomatik hediye yoktur. Yeni yıl ve ada yıl dönümünde tarihe bağlı tek bir ipucu verilir. **Fotoğraf** kaydında ada adını kapatmak mümkündür. Yapraklı Adacık imzası 9:16, 1:1 ve 16:9 kadrajlarında sabittir.
- **Keşfet** örnekleri İlham Adaları’nda toplar. Örnek adaları gezmek ve ayrı denemede düzenlemek mümkündür. İstemci oy düğmesi göstermez. Sunucu da örneklere oy kabul etmez. Kişisel posta, envanter ve ilerleme açık düzenin dışında kalır.

### Geçiş ve mobil yük

- `adacik-routes-v1` içinde `release: 18` ve korunan erişimler, `adacik-island-v1` içinde `life.v: 18` saklanır. Önceden açılan sakinler, adları, kıyafetler, eski 200 puan kostümü, sahiplenilmiş hayvanlar ve uygun ev parçaları taşınır. Aynı adadaki birden fazla eski evden ilk geçerli olanı yerinde kalır. Fazla sakinler dinlenir. Hediye ve anı verileri yeni puana dönüştürülmez. Eski günlük hediye veya fotoğraf hedefi ada ziyaretine geçerken diğer görevler ve haftalık ilerleme korunur.
- Görünür karakterin kıyafeti gövdeyle birlikte çizilir. Gardıropta ikinci WebGL bağlamı açılmaz. Evler model ve parça seçimine göre yeniden kullanılır. Sahne WebGL yoksa Canvas 2D ile çalışır. Fotoğraf çıktısı yalnız çekim anında hazırlanır. Kalıcı görev kayıtları tüm yılı belleğe yüklemez.
- Bu üretim derlemesinde çevrimdışı çekirdek 89 dosya ve 3.034.905 bayt, arka plan önbelleği tamamlanınca 121 dosya ve 6.575.351 bayt. Müzikler istek üzerine yüklenir. Galeri için şema değişikliği yoktur.

### Kontroller

Kaynak arşivini açıp Node.js 24 ile proje dizininde çalıştır.

```sh
npm install
node scripts/honour-guide.mjs
node scripts/mission-guide.mjs
npm test
npm run build
node scripts/check-offline.mjs
```

Bu sürümde 255 test geçti. Playwright ve Chromium ile mobil kontroller için aşağıdaki dosyaları kullan. Yerel sunucu kullanan kontroller için `npm run preview` ile derlemeyi 4173 üzerinden aç. Canlı galeriye test yayını gönderme.

| Kontrol | Kapsam |
| --- | --- |
| `node art/sakinler-check.cjs` ve `GL=1 node art/sakinler-check.cjs` | 2D ve 3D ada, üç etkinlik, tekrar, yoldaş, gardırop, dört fotoğraf, ev, hayvan, kamera ve beş ekran boyutunda düğme aralığı |
| `node art/friends-check.cjs` | Kısayollar, giyim, etkinlikler, dar ve yatay ekranlar, bulmacaya geçiş |
| `node art/routes-check.cjs` | Kademeli erişim, çarşı, denemeden çıkış, ev kurma, değiştirme, kaldırma, tanıtım iptali |
| `node art/social-check.cjs` | İki yalıtılmış profil, bellek içi veritabanı, onay, taslak, oylama, hafta geçişi, podyum ve çevrimdışı örnekler |

### Yayın ve kalan işler

GitHub Pages köküne `dist/` dosyaları, bu beş rehber ve `ADACIK-v0.18.0.zip` gelir. Önceki istemciler için eski dosyalar tutulur. [Keşfet hizmeti](https://adacik-kesfet.theyasin522757.chatgpt.site) aynı oyun derlemesini ve galeri sunucusunu birlikte sunar. İki adresin tarayıcı kayıtları birbirinden ayrıdır. Kendi ilerlemen için kullandığın adresten devam et.

- Bulut Çarşısı web sürümünde ürün ve Plus denemeleri sunar. Satış, mağaza makbuzu doğrulaması, satın almayı geri yükleme ve reklam sağlayıcısı bağlantısı henüz kurulmadı. Oyun içi tanıtım gerçek reklam geliri sağlamaz.
- Mobil kontroller tarayıcı benzetimiyle yapıldı. Fiziksel iPhone Safari ve düşük bellekli Android’de ısınma, arka plandan dönüş, yerel paylaşım ve uzun oturum kare süreleri ayrıca ölçülmeli. Yük testi yapılmadı.
- Haftalık festival ve 125, 150, 200 erişim eşikleri ilk denge seçimi. Oyuncu deneyimine göre güncellenebilir.

<details>
<summary>0.17.0 ve önceki sürümlerin teknik günlüğü</summary>

Aşağıdaki kurallar ve yapılacak işler, kaydedildikleri sürüme aittir.

## 0.17.0 · İlerleme, çarşı ve Keşfet

Oyuncu rehberleri [Başarımlar](BASARIMLAR.md), [Günlük görevler](GOREV-TAKVIMI.md) ve [Benim Dünyam](benim_dunyam.md) sayfalarında günceldir. Bu sayfa sürümün teknik kararlarını, geçiş adımlarını ve test kapsamını açıklar. Önceki sürümlerin günlüğü en altta bulunur.

### Ekran akışı

- Ana menü başlangıçta Oyna, Bölümler ve Ayarlar’ı gösterir. İlk tamamlamada Devam et etkinleşir. 5 farklı bölümde Hedefler, 10’da Benim Dünyam, 15’te Bulut Çarşısı ve yol arkadaşı, 25’te Dost mağazası, 30’da Plus görünür. Açılış tanıtımlarını ana menüye döndüğünde topluca okuyabilirsin. Önceden kullanılan özelliklerin erişimi korunur.
- Bölüm sonunda sadece yeni yıldız farkı yazılır. Örneğin bir yıldızı üçe yükseltmek +2, aynı derece +0 gösterir. Ödüller yine kayda geçer ve Hedefler → Son ödüller’de görünür. Yeni bölge geçişi, dünya açılışı, isteğe bağlı seri kurtarma ve final ayrı akışlardır.
- Görevler her gün üç kısa eylem izler. Erişim varsa görevlerden biri kişisel adaya ayrılır. Türkiye saati esas alınır. 5/7 kalıcı model, 7/7 özel görünüm verir. Aynı kart iki görünümü de saklar. 52 model tamamlanınca eksik özel görünümler ve ek haklar devreye girer. Süreli ödül yoktur.
- Başarımlar → Ustalık’ta dünya seçimi Kusursuz Yüz, Adalar Ustası ve Dünya Ustası hedeflerini birlikte değiştirir. Bahar teması ilk günden açık olduğu için orada ayrı bir tema kartı bulunmaz. Diğer sekmesinde üç derece, Misafir, Sevilen Ada, Usta Mimar ve Takımadalar ayrı kartlardır.
- İlk Köprüm tahta köprüyle başlar. Köprü Ustası var olan köprü seçiciyi doğrudan açar. Kazanılan köprüyü oyuncu seçer. Sekiz yan adayı açmak ayrı bir köprü verir. Sakinlerin hepsi yol arkadaşı aksesuarlarını kullanabilir.
- Gezgine bağlı ek hedefler, bölgesel ustalık kopyaları, eski sıralama serileri, su ve tekrar ödülleri kaldırıldı. Ada Yolculuğum, Dost İstekleri, Keşif Haritası, 75 ek bulmaca ve her beş bölümdeki paket kaldırıldı. Ana oyundaki 10.000 bulmaca, su kanalları ve arkadaşlık ilerlemesi korunur.

### Ustalık ve seri kuralları

1. Her dünyanın 10, 20, …, 1.000 numaralı bölümlerinin en iyi dereceleri ayrı sayılır. Üç yıldız alan bölüm bir puan getirir. Geri alma, harcanan hamle sayısını azaltmaz. İpucu kullanımı puanı düşürmez.
2. Her on puan bir dekor verir. Örneğin Bahar’da 10, 20, 30 ve devamında 100’e kadarki her onuncu bölümü üç yıldızla bitirince ilk dekor açılır. Kaçırılan puanlar tekrar oynayarak alınır. Koşullar aynı bölüm için ikinci kez ödeme yapmaz.
3. Bir dünyanın 500 yıldızı sıradaki dünyayı ve o dünyanın yapısını açar. Adanın temasını seçme hakkı aynı dünyada 3.000 yıldız gerektirir. Bir yapıdan takımada başına en fazla bir kopya bulunur. Başka adalara taşınabilir. Yapıya dokununca kısa açıklaması görünür.
4. Üç yıldız serisi farklı bölümlerle büyür. Bir ya da iki yıldızlı sonuçta tamamlanan reklam seriyi korur. Günlük sınır yoktur. 30 günlük seri ise tekrar dahil her gün tek bölüm bitirmeyi izler. Bu iki seri ve haftalık görev birbirinden bağımsızdır.
5. Mutlak Ustalık, 10.000 tamamlama, 30.000 yıldız ve 1.000 bölümlük üç yıldız rekoru ister. Rozet, unvan, kupa ve görünümlerin tam tablosu [başarım rehberinde](BASARIMLAR.md) yer alır.

### Kayıt geçişi ve performans

- Ana kayıt anahtarları sabittir. `src/progress.js` ustalık puanlarını eski bölüm sonuçlarından hesaplar. `src/hub.js` önceki hedef kurallarını yalnızca ilk geçişte değerlendirerek alınmış parçaların kimliklerini, daha önce uygulanmış temaları ve yerleşimleri taşır. `src/missions.js` eski süreli ödülleri kalıcılaştırır. Eski yerinde boşluk kalmayan parçalar envanterde kalır.
- Geçişi izleyen her bölüm sonunda yalnızca değişen dünya ve varsa yeni açılan dünya okunur. Görev yılı tarayıcıya bir belge olarak indirilmez. Açılışta tüm ödül görselleri yüklenmez. Çarşı ayrı bir kod paketiyle gelir. Dekor kartı çizimleri en çok 48 küçük yüzeyi bellekte tutar. 3B ve hafif 2B çizimde aynı kupa ve yapı tarifi kullanılır.
- İlk çevrimdışı dosya grubu 87 dosya ve 3.013.175 bayttır. Cihaz hazır olduğunda önbellek 115 dosya ve 6.533.183 bayta ulaşır. Müzikler istek üzerine gelir. Yeni sürüm eski sekmelerin kullandığı dosyaları silmez.
- Olağan yedek akışı otomatik yayın izni ve anonim cihaz kimliğini taşımaz. Yedekten geri dönen ada kendiliğinden halka açılmaz. Yalnızca izinli adanın herkese açık alanları sunucuya gider. Değişiklikler toplu iletilir. Sürükleme sırasında her karede ağ isteği yapılmaz.

### Keşfet ve yayın

[Keşfet hizmeti](https://adacik-kesfet.theyasin522757.chatgpt.site/) oyunla aynı derlemeyi sunar. GitHub Pages ana sürümüdür. İki adresin tarayıcı kayıtları ayrıdır.

- Sunucuda `social/drizzle/0002_auto_gallery.sql` yeni sütunlar ve günlük oy tablolarını ekler. Eski oy tablosu kalır. İlk okuma geçmiş oyları tekrar çalıştırılabilir tek işlemle taşır. Yedekler ve podyum arşivi korunur.
- Eski elle paylaşılan ada, sahibi otomatik yayını açana kadar elle yönetilir. Açık izin sonrasında son kayıtlı düzen, sayfa kapanışı ulaşırsa hemen veya son değişiklikten bir saat sonra ilk istekte etkinleşir. İzin geri çekilince taslak ve yayın kaldırılır.
- Oylar sunucuda Türkiye gününe göre tekilleştirilir. Aynı adaya aynı haftada başka bir gün oy için yeni bir düzen gerekir. Oyuncu kendi adasına oy veremez. Podyum önceki haftanın kapanış düzenini saklar. Örnekler sıralamaya girmez. İlk üç ayrı ayrı 10, 5, 3 ipucu ve derecesine ait sayaçlı kupa kazanır.
- Sınır anonim tarayıcı kimliğiyle çalışır. Çoklu cihazları aynı kişi olarak doğrulamaz. Yük kapasitesi fiziksel cihazlarda ve yüksek eşzamanlı trafikte ayrıca ölçülmelidir.

### Tekrarlanabilir doğrulama

Arşivi çıkardıktan sonra Node.js 24 ortamında aşağıdaki komutları çalıştır.

```sh
npm install
npm test
npm run build
node scripts/check-offline.mjs
node scripts/honour-guide.mjs
node scripts/mission-guide.mjs
npm run preview
```

Mobil tarayıcı testlerinde Playwright ve Chromium gerekir. `scripts/serve.mjs` yerel üretim paketini sunar. Ayrı terminalde `node art/routes-check.cjs` ve `node art/social-check.cjs` çalıştırılabilir. Özel tarayıcı yolu için `CHROMIUM`, yazılımla çizim için `FLAT=1` kullanılır. Yerel sosyal test iki ayrı tarayıcı profili kullanır ve üretimde oy oluşturmaz.

| 22 Aralık 2026 kontrolü | Sonuç |
|---|---|
| Otomatik testler | 231 geçti, 0 hata, 0 atlanan |
| Çevrimdışı açılış, önbellek geçişi, kota ve müzik | Geçti |
| Ana menü, 10 ilerleme kaydı, çarşı, ipucu ve iptal | Geçti |
| Günlük görev, 5/7 ve 7/7, iki görünüm, tekil yapı ve kayıt geçişi | Geçti |
| Kupa, oy sınırı, düzen güncelleme, yayından kaldırma ve podyum | Geçti |
| Mobil ekran boyutları, simüle WebGL ve hafif 2B çizim | Chromium’da kontrol edildi |

### Dağıtım ve sonraki işler

- Üretim derlemesiyle `node scripts/social-build.mjs <hedef>` çalıştırılır. Hedefte `npm run build` ve `npm run validate` tamamlandıktan sonra mevcut veritabanını koruyarak Keşfet hizmeti yayımlanır. Ardından GitHub ana dalına derlenmiş dosyalar, beş rehber ve kaynak arşivi eklenir. Dizin ve dosyalar canlı adresle karşılaştırılır.
- Gerçek satış, abonelik ve reklam ağı henüz bağlı değildir. Mağaza ürünleri önizleme sunar. Reklam sağlayıcısı yoksa dokuz saniyelik oyun içi tanıtım kullanılır. Başarısız veya iptal edilmiş gösterim hak vermez.
- Fiziksel iPhone Safari ve düşük bellekli Android’de uzun oturum, ısınma, arka plana geçiş ve kapanış isteği denenmeli. Hesaplar arası kimlik doğrulama, profilin ayrıntılı tasarımı ve sakin ekranlarının sadeleştirilmesi sonraki çalışmalardır.

## 0.16.0 · Kayıt, ödüller, oynanış ve mobil arayüz

### Oyunu taşıma ve geri alma

1. Ana menüden Ayarlar → Oyun yedeği’ni aç. Dosyaya kaydet seçeneği çevrimdışı da çalışır. JSON dosyası şifresizdir. Güvenli bir yerde sakla.
2. Buluta kaydet ile cihazda 32 karakterlik bir kod üretilir. Bu kodu cihaz dışında sakla, istersen otomatik yedeklemeyi aç ve kaydı onayla. Son yedek zamanını kontrol et. Taşımadan hemen önce Şimdi yedekle’yi kullan. Kodunu başkalarıyla paylaşma. Sunucudan sıfırlanamaz.
3. Yeni cihazda Dosyadan yükle veya Kodla yükle’yi seç. Özeti kontrol ederek onayla. Bu işlem eski kaydın yerini alır. İki cihazın ilerlemesi birleştirilmez. Gerekirse aynı ekrandan Önceki kayda dön. Yeni cihazda otomatik yedeklemeyi ayrıca aç.
4. Cihaz bağlantısını kesmek yalnızca bu cihazda saklanan kodu kaldırır. Bulut yedeğini silmek sunucu kopyasını kaldırır. Bu işlemler oynanan bölümleri telefondan silmez. Keşfet’teki yayın anahtarı cihazlar arasında aktarılmaz.

### Uygulama ayrıntıları

- `src/backup.js` yalnızca oyunun izin verilen anahtarlarını taşır. Yarım bölüm, dünyalar, ada düzeni, görevler, ödüller, yolculuk, başarımlar ve ayarlar korunur. Boyut, biçim ve bütünlük denetlenir. Hata veya kesintide önceki kayıt geri yüklenir. Kayıt yazılamadıysa uyarı gösterilir.
- `src/cloud.js` içeriği cihazda AES-GCM ile şifreler. İsteğe bağlı otomatik kopya yalnızca değişiklik varsa ve oyun görünürken gönderilir. Sunucu, ayrı bir erişim belirtecinin özetini, şifreli içeriği, sürümü ve zamanı tutar. `social/cloud.js` eski sürümün üzerine yazmayı reddeder. Çakışmada otomatik gönderim durur. Yerel kopyayı dosyaya alıp uzaktaki kaydı kontrol et. Deneme modları özel kayda dokunmaz.
- 5/7 tamamlandığında, haftalık ödüle ek olarak seçilen süreli dekora tek yıldız gelir. 1/5’te başlayan dekor dört başarılı haftada kalıcı olabilir. Seçim yapılmadıysa en fazla bir yıldız bekler. Süre, ayrı ödül sırası ve 7/7 kalıcı ödülü korunur. [Takvim](GOREV-TAKVIMI.md) ve [başarımlar](BASARIMLAR.md) kaynak kurallardan üretilir.
- İpucu kalan dönüşü 3 → 2 → 1 olarak gösterir. Aynı yönlendirme ek hak tüketmez. Yeniden açılışta da korunur. Dört yönlü simetrik ada hamle veya geri alma geçmişi oluşturmaz. Seri ekranı aynı döngüdeki ödenmiş hakları ayırt eder. Galeri, favorileri eski yayınlar dahil 12’şer ister. Haftalık arşiv ihtiyaç olduğunda yüklenir.
- Hedefler içinde görevler, başarımlar, yolculuk ve son 24 farklı ödül var. Birden çok ödül aynı kartta toplanır. Oyuncu kişisel adasından dönerken küçük bir görünüm kaydedilir. Ana menüde 3B sahne kurulmaz. Tanıtım adası ve süresi dolan dekorlar için eski kapak kullanılmaz.

### Doğrulama ve bakım

- 229 otomatik test geçti. `npm test`, `npm run build` ve `node scripts/check-offline.mjs` çalıştırıldı. Mobil Chromium’da `art/upgrade-check.cjs` iki cihazı, kesintiyi, dosya yüklemeyi ve geri almayı yerel veritabanı ile sınar. Görev, başarım, giriş, müzik, yolculuk ve ödül senaryoları da geçti. Canlı hizmette yalnızca geçici test kaydı oluşturuldu, okundu, güncellendi ve silindi. Silme sonrası 404 doğrulandı.
- İlk çevrimdışı kurulum 109 dosya ve 7.279.464 bayttan 86 dosya ve 3.015.212 bayta indi. Bu, sıkıştırılmamış dosya boyutudur. Ek içerikler iki arka plan isteğiyle kademeli yüklenir. Veri tasarrufu açıkken isteğe bağlı indirilir. Tüm ek içerikler hazır olmadan çevrimdışına geçildiğinde bazı ekranlar bağlantı isteyebilir. Müzik parçaları ilk dinlemede indirilir.
- `art/island-budget.cjs` ile 390 × 844, DPR 3, Chromium yazılım çizimi, 180 dekor ve sekiz yan ada. Uzak planda gündüz üçgen sayısı 318.378’den 248.191’e, gece 320.714’ten 250.527’ye indi. Çizim çağrıları 89’dan 83’e ve 93’ten 87’ye indi. Fotoğraf ve seçili ada ayrıntıları korundu.
- Fiziksel iPhone ve Android’de uzun oturum, pil, sıcaklık ve çevrimdışı dönüş ölçümleri bekliyor. Mobil tarayıcı emülasyonu bu değerleri ölçmez.
- Yayın sırası önce [Keşfet ve yedek hizmeti](https://adacik-kesfet.theyasin522757.chatgpt.site), sonra Pages köküdür. Aynı derlemeden `node scripts/social-build.mjs <hedef>` çalıştır. Galeri tablolarını koru. `0001_private_saves.sql` iki yeni tablo ve bir indeks ekler. Kaynak arşivini, beş rehberi ve `dist/` içeriğini sürümle birlikte yayımla. Eski sekmeler için önceki sürümün numaralı dosyalarını koru.

## 0.15.0 · Başarımlar

[Ödüller ve koşullar](BASARIMLAR.md) · [Köprüleri incele](https://yasin-kr.github.io/adacik/?deneme=kopruler) · [Örnek dünyayı gez](https://yasin-kr.github.io/adacik/?deneme=efsane)

- Bulmaca, Ustalık ve İstikrar yenilendi. Diğer bölümünde dünya, ada ve topluluk hedefleri korunuyor. Profilim, Tamamlanan ve Gizli kısayolları var.
- `src/honourItems.js` eşik ve ödül kimliklerini tanımlar. `src/honours.js` sayaçları, serileri, geçmiş kayıt geçişini ve kalıcı seçimleri yönetir. `adacik-honours-v1` anahtarı mevcut kayıtları tamamlar. İlk okumada ana bölüm rekorlarından gerçek bağlantılar hesaplanır. İlerleme sırasında bir bölümün tekrar sayılması bit dizileriyle önlenir.
- `src/hub.js` yerleştirilebilir ödülleri ve profili ayırır. Eski oyuncuların kullanımdan kalkan ödülleri korunur. Ödül başına kimlik kaydı ek hakların yeniden yüklemede tekrar verilmesini önler.
- Köprüler tek bir küçük önizleme sayfasını paylaşır. Oyun sadece seçili modelin iki yönünü çözer. Model yüklenemezse klasik köprüye döner. Kişisel dünya, 3B oluşturucu ve final ayrı yüklenir. Hareket azaltma ayarı finali atlayıp oyuncunun kendi adasını gösterir.
- `src/Recovery.jsx` görünür sekmede dokuz saniye süren tanıtımı veya isteğe bağlı yerel reklam sağlayıcısını kullanır. `window.adacikRewarded.show({placement})` yalnızca tamamlanan gösterimde `{earned:true}` döndürmelidir. Kapanma, hata ve zaman aşımı hak vermez. Gerçek yayıncı bağlantısı ve gelir ölçümü bekliyor.
- Galeri hizmeti herkese açık görünümü izin verilen alanlarla sınırlar. İsim, çerçeve ve müze verileri paylaşım ekranında açıklanır. Ham başarım kayıtları ve günlük ilerleme gönderilmez.

### Kontrol ve sonraki işler

- `npm test`, `npm run build`, `node scripts/check-offline.mjs` ve `node scripts/honour-guide.mjs` çalıştır. Yerel sunucu açıkken Playwright ile `node art/honour-check.cjs`, `node art/prizes-check.cjs`, `node art/task-check.cjs` kullan. `FLAT=1` ile düşük donanım çizimini de dene.
- Sırada dünya ve bölge başarımlarının tekrarsız eşiklerini belirleme, ardından ada ve topluluk hedefleri var. Reklam sağlayıcısına geçmeden önce gerçek iPhone ve Android cihazlarda arka plana alma, kayıt geri yükleme ve pil kullanımını ölç.

## 1. Görsel yön

Ana ekranda mavi gökyüzü, iki yapraklı koyu yeşil başlık, tek bir havada asılı ada ve yeşil oyun düğmesi var. İlk çizimdeki açık renkli kayalıklar, çim kenarları, dallı ağaç, taş döşeme, açık renk direkler ve bal rengi köprü yeni modellerle oluşturuldu. Oyun ekranı taş yolu ve bağlantıları rahatça okuyacak biçimde sadeleştirildi. İlk hamlede ışıklı kenar ve kıvrımlı ok yön gösterir.

## 2. Oynanış ve ilerleme

Her dokunuş adanın tamamını saat yönünde 90° döndürür. Karşılıklı uçlar arasında köprü veya su kanalı kurulur. Bütün uçları kapatıp adaların hepsini tek bir ağda birleştir. Süre sınırı yok. Sonuç ekranı adaların üzerini örtmez.

**Bölümler** başlığının altında yalnızca bir yıldız simgesi ve kazanılan yıldız sayısı görünür. Açık kartlarda o dünyanın tamamlanan bölüm ve yıldız sayısı, kilitli kartlarda önceki dünyadaki ilerleme görünür.

| Dünya | Açılması için gereken |
| --- | --- |
| Bahar | Başlangıçtan itibaren açık |
| Sonbahar | Bahar'da 500 yıldız |
| Kış | Sonbahar'da 500 yıldız |
| Sakura | Kış'ta 500 yıldız |
| Çöl | Sakura'da 500 yıldız |
| Tropikal | Çöl'de 500 yıldız |
| Büyülü Orman | Tropikal'de 500 yıldız |
| Volkan | Büyülü Orman'da 500 yıldız |
| Ay Işığı | Volkan'da 500 yıldız |
| Gökyüzü Krallığı | Ay Işığı'nda 500 yıldız |

Yıldızlar harcanmaz. Eşikleri sırayla geçmek gerekir. Bahar'da 1.200 ve Sonbahar'da 499 yıldız kazanıldığında toplam 1.699'dur. Kış kartı 499 / 500 gösterir ve Sonbahar'daki bir ek yıldızla açılır. Her dünya en fazla 3.000, bütün oyun 30.000 yıldız verir.

**Bölge seçimi** yatay kaydırılan on görselli karttan oluşur. İlk kart 1–100, son kart 901–1.000 aralığıdır. Sisli bir kartın üzerine dokunulduğunda hangi bölümün tamamlanması gerektiği görünür. Seçili kartın altında beş sayfa bulunur. Ekranda her seferinde 20 bulmaca yer alır. Örneğin 347. bölümdeki oyuncu Çiçekli Tepeler'in üçüncü sayfasına döner. Oklar yalnızca açılmış bölgeler arasında geçiş yapar.

Her dünyada 100, 200, …, 900. bölümlerin ilk tamamlanışında son köprü ve canlanma animasyonundan sonra kamera uzaklaşır. Bulutların içinden sıradaki adanın görseli ve adı çıkar. Dokunarak, Geç ile veya Escape tuşuyla atlanabilen geçiş yaklaşık üç saniye sürer. Azaltılmış harekette kısa ve sabit bir görünüm kullanılır. Geçiş bittiğinde yeni bir ödül yoksa sıradaki bölüm başlar. Yeni bir dekor açılmışsa sonuç ekranında ödül tanıtılır. Aynı anda yeni dünya da açılmışsa oyuncu sonuç ekranında dünyayı ya da sıradaki bölümü seçer. 1.000. bölüm dünya finalidir.

### Yıldız hesabı

- Hedef, tek çözümün en az kaç saat yönü dokunuşuyla elde edildiğidir. Bu değer bölüm üretilirken doğrulanır.
- Hedef aşılmadığı sürece üç yıldız görünür. Hedef aşılınca iki yıldız için tanınan pay, hedefin dörtte birinin yukarı yuvarlanmış değeri ile ilk hatalı dönüşün tam çevrim uzunluğundan büyük olanıdır. Bu pay da aşılırsa tek yıldız kalır.
- Tek çıkış, köşe ve üçlü kavşak aynı yöne dört dokunuşta döner. Düz yol iki dokunuşta, dört yönlü kavşak bir dokunuşta aynı bağlantıya gelir. Örneğin hedef sekiz iken ilk kez düz yolu fazla çevirmek on hamleye kadar, köşeyi fazla çevirmek on iki hamleye kadar iki yıldız verir. Bu pay ilk kez hizayı geçen veya geri alınan ada ile sabitlenir.
- Her denemede üç ipucu kullanılabilir. İpuçları yıldız ve ustalık rozetini etkilemez. İlk bölümde ücretsiz yönlendirme vardır. İpucu görünürken aynı ipucu için ikinci hak harcanmaz.
- Üç geri alma hakkı vardır. Geri al, hamle sayısını değiştirmeden önceki ada konumunu geri yükler. Tekrar başlamak ücretsizdir, sayacı ve iki hakkın bakiyesini yeniler. Kişisel rekorlar korunur.
- Her onuncu bulmacada en az bir kapalı halka bulunur. Hedef hamlede geri almadan bitirerek ustalık rozeti kazanılır. Dünya başına 100 rozet bulunur. Bu isteğe bağlı görev sonraki bölümü engellemez.
- Aynı bölümün 1, 2, 3, 2 yıldızla bitirilmesi toplama sırasıyla 1, 1, 1, 0 ekler. En az hamle ve en çok yıldız ayrı tutulur.

### Bölgeler

- **Bahar** · İlk Filizler, Papatya Çayırları, Kelebek Vadisi, Çiçekli Tepeler, Saklı Dere, Kuşlar Ormanı, Şelaleler, Gökkuşağı Bahçeleri, Bulutların Üzerinde, Baharın Kalbi
- **Sonbahar** · Kızıl Yapraklar, Meşe Korusu, Çiyli Mantarlar, Böğürtlen Yolu, Altın Başaklar, Bal Kabağı Tarlası, Göç Vakti, Kehribar Kayaları, Fenerli Patika, Sonbahar Tacı
- **Kış** · İlk Kar, Çamlık, Kardan Dostlar, Buz Sütunları, Çobanpüskülü, Beyaz Tavşanlar, Kutup Yıldızı, Buz Fenerleri, Kuzey Işıkları, Kristal Saray
- **Sakura** · Kiraz Tomurcukları, Bambu Patikası, Kırmızı Fenerler, Bülbül Korusu, Nilüfer Göleti, İpek Kanatlar, Mor Salkımlar, Yeşim Taşları, Gün Batımı, Sakura Kapısı
- **Çöl** · Kum Çiçekleri, Kaktüs Vadisi, Bakır Kayalar, Gizli Pınar, Vaha Kuşları, Çöl Gülleri, Güneş Tapınağı, Yıldızlı Kumlar, Kervan Fenerleri, Kumların Tacı
- **Tropikal** · Deniz Yıldızları, Mercan Kıyısı, Turkuaz Koy, Amber Çiçekleri, Papağan Adası, İnci Sığlığı, Yengeç Kumsalı, Mor Mercanlar, Altın Sahil, Güneşin Kalbi
- **Büyülü Orman** · Ay Mantarları, Zümrüt Filizler, Peri Tozu, Işıltılı Kanatlar, Yaban Meyveleri, Yankı Mağarası, Fısıltı Çiçekleri, Ateşböcekleri, Gece Tavşanları, Büyülü Geçit
- **Volkan** · Kül Tepeleri, Kor Çiçekleri, Obsidyen Geçidi, Sıcak Kaynaklar, Alev Dili, Kızıl Kristaller, Kül Kanatları, Köz Fenerleri, Lav Gölü, Yanardağın Kalbi
- **Ay Işığı** · Gece Çiçekleri, Gümüş Hilal, Yıldız Tozu, Ay Tavşanı, Ametist Kayaları, Halkalı Gezegen, Kuyruklu Yıldız, Gölgeli Koru, Tutulma, Dolunay
- **Gökyüzü Krallığı** · Bulut Denizi, Altın Tüyler, Gök Yakutları, Şafak Bahçesi, Güneş Kuşları, Rüzgâr Çanları, Yıldız Bahçesi, Cennet Kapısı, Gök Sarayı, Gökyüzü Tacı

### Kayıt ve uyumluluk

Aynı tarayıcıda her hamle, geri alma ve ipucu kullanımında son durum kaydedilir. Her bölümün yarım denemesi ayrı tutulur. Adaların yönleri, sayaç, ipuçları, geri alma hakları, son üç konum ve yıldız payı geri yüklenir. Ana ekran en son oynanan dünyaya döner. Tamamlanmış bölümden sonra açık sıradaki bölüm, bitmiş dünyadan sonra sıradaki açık ve eksik dünya seçilir. Her dünya kendi devam noktasını da korur.

Kayıt anahtarı `adacik-save-v3`. Sonuçlar dünya başına, denemeler bölüm başına saklanır. İlk açılışta v2 veya v1 kayıtları sırayla kontrol edilir. Bahar ile geçerli biçimde açılmış dünyaların puanları ve yarım oyunları aktarılır. Erken açılmış bir dünyanın puanı, rozeti ve yarım oyunu etkin kayda girmez. Bu dünya daha sonra açıldığında ilk bölümden başlar. Eski anahtarlar cihazda yedek olarak kalır. Aktarım kesilirse sonraki açılışta yeniden denenir.

0.10.0’da `adacik-hub-v1` başarım ilerlemesini, görülmemiş dekorları ve geçici kopyaların konumlarını, `adacik-missions-v1` takvimi ve süreleri saklar. Önceki kayıtların bölüm rekorları ve yerleşimleri değerlendirilir. Eski kayıttan çıkarılamayan sıralı başarımlar, örneğin art arda üç yıldız alma serisi, bu sürümden itibaren izlenir. [Kişisel ada kayıtları](benim_dunyam.md#güncel-kayıtlar) ayrı tutulur.

Cihaz depolaması kullanılamıyorsa oyun uyarı gösterir ve o oturum boyunca bellekte çalışır. Tarayıcı verilerini silmek yerel kayıtları kaldırır. Cihazlar arasında eşitleme henüz yoktur.

## 3. Neler değişti?

### 0.14.0 · Görevler ve ödüller

[Görev ekranını dene](https://yasin-kr.github.io/adacik/?deneme=gorevler) · [365 günlük plan ve tüm ödüller](GOREV-TAKVIMI.md) · [Kusursuz hafta koleksiyonları](benim_dunyam.md#kusursuz)

- Oyuncu beş farklı bölüm bitirdikten sonra her gün üç görev alır. İki bulmaca hedefinin yanında erişilebilen ada etkileşimlerinden biri gelir. Ada henüz kapalıysa üçüncü görev de ana bulmacalardan gelir. Görev ve haftalık ödül satırları ek pencere açmaz. Günün ödülü, sahiplik yıldızları ve kısa yardım korunur.
- 100 görev şablonu üç kademeye dağıtılır. Kademe, bitirilmiş farklı bölüm sayısına göre 5, 500 ve 5.000’de değişir. 365 günün 1.095 hedefi, ilk günü 21 Aralık 2026 olan döngüden belirlenir. İlk iki hedefin birleşimi bir döngü içinde tekrarlanmaz. 365 gün dolunca görev sırası otomatik değişir. Her gün için yalnızca o günün seçimi üretilir. Başvuru tablosunu yeniden üretmek için `node scripts/mission-guide.mjs` çalıştır.
- Türkiye saatiyle gün 00.00’da ve hafta pazartesi başlar. Sürekli yoklama yapılmaz. Ana menü ve görev ekranı gün sınırında ve görünür olduğunda yenilenir. Olaylar da kendi işlem anında tarihlenir. Aynı bölüm her hedefe en iyi günlük katkısı kadar ilerleme verir. Genel yıldızlar, geçmiş başarımlar ve önceki günün etkinlikleri bugünkü sayaçlara aktarılmaz.
- Ödüller günün üç görevi, haftanın beş tam günü ve yedi tam gününün sonunda ayrı ayrı verilir. Üç grup için seçenek sayısı sırasıyla 100, 52 ve 52’dir. İlk iki grupta dekor beş sahiplik yıldızında, son grupta ilk kazanımda kalıcı olur. Eşitlikte katalog sırası geçerlidir. Tamamlanan gruplar ek ipucu ve geri alma hakları verir. Oyun önce ücretsiz hakları kullanır ve en fazla 64 ek dönüşün ada numarasını tutar.
- Aynı yerel kayıt anahtarı korunur. Sürüm 2’ye geçişte kazanılmış ödüller, süreler, haftanın gerçek tam günleri ve aynı güne ait eşleşen hedefler korunur. Eski telafi gününün ödülü kalır, o gün kusursuz haftaya eklenmez. Farklı bir göreve dönüşen yarım hedefler sıfırdan başlar.
- Son koleksiyon Efsanevi Ada Ustası unvanını açar. Ada yeniden yayımlanırsa Keşfet servisine yalnızca unvan işareti eklenir. Günlük geçmiş, sahiplik ve bonus bakiyesi galeriye gönderilmez. Sunucu çevrimdışı başarımı doğrulamaz. Unvan oylamayı ve sıralamayı değiştirmez.

### 0.13.0 · Bulmaca odaklı yolculuk

[Ada yolculuğum](https://yasin-kr.github.io/adacik/?deneme=yolculuk) · [Filiz’in isteği](https://yasin-kr.github.io/adacik/?deneme=filiz) · [Keşif haritası](https://yasin-kr.github.io/adacik/?deneme=kesif) · [Atlas döndü](https://yasin-kr.github.io/adacik/?deneme=atlas) · [Minik Gökyüzü Ejderhası](https://yasin-kr.github.io/adacik/?deneme=ejderha) · [Adacık Plus](https://yasin-kr.github.io/adacik/?deneme=plus)

- [18 durak, üç istek ve beş rota](benim_dunyam.md#yolculuk) tanımlandı. Ana oyunda 10.000, keşif haritasında ek 75 bulmaca var. Ana menüde Hedefler → Yolculuk ile açılır.
- `src/routes/gates.js` ve `expeditions.js` erişim ve ödül kurallarını yönetir. `adacik-routes-v1` ilk açılışta önceki erişimi saptayıp kaydeder. Her denemenin anahtarı `adacik-routes-v1:<rota>:<sıra>` biçimindedir. İki sıra numarası sıfırdan başlar. Keşiflerin 10001–10075 kimlikleri ana bölümlerin kayıtlarına yazılmaz.
- Rota ve istek ödülleri kalıcı kataloğa eklenir. `life.credits` her ödülün dostluk katkısını bir kez işler. Yarım kalan kayıt sonraki açılışta denetlenir. Geçici mağaza ve Plus denemeleri oturum belleğindedir. Kazanılan ejderhanın ve normal aksesuarların seçimi yerel olarak saklanır.
- `Path.jsx`, `Map.jsx` ve `Shop.jsx` altı mobil ekranı oluşturur. Ekranların kodu ve `puzzles.js` gerektiğinde ayrı yüklenir. Altı sıkıştırılmış WebP toplam 1.093.366 bayttır. Çevrimdışı kurulum bunları önbelleğe alır. Yeni 3B dostlar birer çizim çağrısı, en çok 10 kemik ve model başına 5.000’den az üçgen kullanır. Görüş dışındaki dostların hareketleri atlanır. Ortak sahne saati, düşük hareket tercihi ve 2B görünüm korunur.
- Bu sürümün yalnızca bulmacalardan oluşan görev listesi 0.14.0’da yerini üç günlük hedefe bıraktı.
- Satış ve reklam hizmetleri bağlı değildir. Ücretli içerik ekranları yalnızca örnek fiyat ve ücretsiz deneme sunar. Mağaza hesabı, ürünler ve doğrulama akışı hazır olmadan tahsilat yapılmaz.

### 0.12.0 · Arkadaşlık ve yolculuk

[Adada yaşam](https://yasin-kr.github.io/adacik/?deneme=dostlar) · [Filiz’le 19. bölüm](https://yasin-kr.github.io/adacik/?deneme=yoldas) · [İlk dostum](https://yasin-kr.github.io/adacik/?deneme=dostlar&ekran=pets)

- [Altı ekran ve ödül tablosu](benim_dunyam.md#dostlar) · Profil, hediyeler, yol arkadaşlığı, ev düzenleme, sahiplenme ve Ada mağazası aynı ada kaydını kullanır. Ek olarak anılar, mektuplar ve dört günlük etkinlik vardır.
- Eski v1 ve v2 adaları `life` alanı olmadan açılır. İsteğe bağlı yeni alanın doğrulaması `src/personal/life.js` içindedir. `islandStorage.js` yazma hatasında oturum içi kopya tutar. `journey.js` bölüm başında ve bitişinde kayıt okur. Her hareket karesinde depolama erişimi yapılmaz.
- `?deneme=dostlar` ile `?deneme=yoldas` gündüz örneğini kullanır. Deneme bulmacalarının yıldızları bellekte kalır. Gerçek kayıtta yalnız açılan dünyaların sakinleri seçilebilir.
- `src/buddy.js` arkadaş göstergesini dokunma alanlarının dışında konumlandırır. Düğme alanı en az 44 piksel kalır. Profil çubuğu kart genişliğinin %82’sini kullanır. Arkadaş seçili değilse yolculuk çizimi yüklenmez.
- `Profile.jsx`, `Life.jsx`, `Pets.jsx` ve `Houses.jsx` yeni görünümleri yönetir. Onaylanan Filiz portresi, papatya, kızıl panda ve seçenek görselleri beş WebP dosyasından gelir. Toplam 1.011.370 bayt çevrimdışı pakete dahildir. Farklı sakinler, giysiler, dostlar ve evler için oyun modelleri de kullanılır.
- `companions.js` ve `encounters.js` iki çizim yoluna konum ve hareket sağlar. 3B modelde ev başına iki çizim, hayvan ve minder başına birer çizim vardır. Tek aktif evcil dost ve ortak animasyon saati kullanılır. Kapalı panelin arkasındaki ada duraklar. Hareketi azalt tercihi ve WebGL 2 bulunmadığında Canvas görünümü korunur. Yoğun yerleşimlerde güvenli alan bulunamazsa piknik örtüsü, ateş veya dostluk ağacı çizilmez.
- `publicSnapshot.js` paylaşım alanlarını hem istemcide hem sunucuda seçer. Kalıcı ev ve aktif dostun görünümü paylaşılabilir. Özel kayıtlar ve oturumluk ev önizlemeleri galeriye gönderilmez. Veritabanı şeması değişmedi.
- **Satış öncesi açık iş** · Mağazada örnek fiyat ve ücretsiz önizleme vardır. Gerçek ücret almak için satış kanalı, ürün kimliği, ödeme sağlayıcısı, sunucuda makbuz doğrulama, hak geri yükleme ve iade işlemleri kurulup test edilmelidir. Test sürümü satın alma izni vermez.

### 0.11.0 · Benim Dünyam’da ada sakinleri

[Bulutköy’de gündüz](https://yasin-kr.github.io/adacik/?deneme=gunduz) ve [Bulutköy’de gece](https://yasin-kr.github.io/adacik/?deneme=gece) aynı yerleşimin iki ayrı denemesidir. Kişisel adadan ve birbirlerinden bağımsız kaydedilirler. **Deneme alanı → Bu örneği sıfırla** seçeneği sadece açık denemeyi yeniler.

- Bahar’ın ilk on bölümünü bitirince bahçıvan Filiz, balıkçı Çınar, kitap kurdu Fındık ve gezgin Atlas adaya gelir. Sonraki dokuz dünya birer sakin açar. Her sakin kurulmuş adalardan herhangi birine taşınabilir. Takımada genelinde 13, ada başına dört etkin sakin sınırı vardır.
- **Sakinler** panelinde oyuncu bir sakini bulabilir, adını ve kıyafetini değiştirebilir, evini seçebilir, dinlendirebilir veya yeniden çağırabilir. Bir sakine dokununca kamera yaklaşır. İsim etiketi profilini açar. Ziyaretçi ismi ve o anki etkinliği görebilir.
- **Günün saati** aydınlatma ile rutinleri birlikte değiştirir. Gündüz çiçek sulama, balık tutma, okuma ve meyve taşıma görülür. Gece ateşböceklerini izleme, fener ışığında gölete bakma, uyuklama ve eve dönüş görülür. Fotoğraf ışığı geçicidir. [Oyuncu rehberi ve davet koşulları](benim_dunyam.md#ada-sakinleri)
- İki çizim yolu aynı hareket planını kullanır. WebGL 2'de her sakinin hareketli parçaları tek bir iskeletli modelde birleşir. Canvas 2D görünümü karakterleri eklem hareketleriyle çizer. Düzenleme sırasında sakinler gizlenir. WebGL önceki kareyi bitirmeden yeni bir ortam karesi göndermez. İşlem kuyruğu uzarsa ekranın çizim tamponu en çok 550.000 piksele düşer. Fotoğraf çözünürlüğü bu sınıra bağlı değildir. Ortam efektleri görünür alana ve sayıca sınırlı nesnelere göre çalışır.
- Ada kaydının sürümü 2 olarak kalır. Eski kayıtlarda eksik `residents` alanı varsayılan sakinlere karşılık gelir. Kayda yalnızca değişen karakterlerin kimliği, adı, kıyafeti, yaşadığı ada ve etkinliği girer. Anlık konum ve animasyon kareleri kayda yazılmaz.

### 0.10.0 · Başarımlar, görevler ve dekorasyonlar

**Oyuncunun izlediği yol**

1. Ana menüdeki **Hedefler → Başarımlar** ekranında devam eden, tamamlanan ve gizli hedefler ayrı görünür. Kademeli bir başarımda her işarete dokunarak o adımın ödülünü inceleyebilirsin. Örneğin **Kusursuz Yüz**, Bahar’ın ilk 100 bölümünde 200, 240, 270, 290 ve 300 yıldızda beş ayrı dekor açar.
2. **Görevler** ekranı 0.14.0 ile yenilendi. Güncel koşulları ve [13 koleksiyonu](benim_dunyam.md#kusursuz) inceleyebilirsin.
3. Bölüm sonunda ilk denemede üç yıldız kazanan oyuncu **+3 yıldız**, iki yıldızlık rekorunu üçe çıkaran oyuncu **+1 yıldız** görür. Artış yoksa o bölümün en iyi sonucu görünür. Yeni dekorlar sırayla tanıtılır. Karta dokunarak bir sonrakine geçebilirsin. Son köprüdeki ara mesaj kaldırıldı.
4. **Benim Dünyam → Düzenle** içinde yeni dekorun kartı görünür olduğunda kilit açılma efekti oynar. Ödüller sekmesi en soldadır. Görev süresi, kalıcı sahiplik ilerlemesi ve yarışma ödülleri buradan izlenir. Adanın adını değiştirmek için üstteki isme dokun, en fazla 22 karakter yazıp kaydet. Yerel ad değişikliği galerideki yayını otomatik güncellemez.

**Katalog ve sahiplik**

- On dünyanın her birinde 40 ana model ve bu modeller altında 60 ek görünüm vardır. Toplam 1.000 dünya dekorunun dağılımı dünya başına 50 başlangıç ve yıldız ödülü, 20 rozet ödülü, 10 bölge ödülü ve 20 özel başarımdır. [Bahar’ın 100 dekoru](benim_dunyam.md#baharın-100-dekoru) tek tek listelenmiştir.
- Tüm dünyalar açıldığında 322 başarım başlığı altında 391 ayrı kalıcı ödül kademesi vardır. Bunların 300’ü dünya kataloğundaki bölge ve başarım dekorlarıdır. Kalan 91’i genel başarımlar, yarışmalar ve ek kademeler için ayrılmıştır. Görev takviminde günlük ödül için 100, haftalık ödül için 52 seçenek vardır.
- Takvimden kazanılan aynı dekor, her tekrarda kullanım süresi kazanır ve beşincide kalıcı olur. Sıradaki ödül her kazanımda otomatik seçilir. Süresi dolan kopyaların konumları saklanır. Ödülü yeniden kazanıp **Eski yerine koy** seçeneğini kullanarak boş kalan konumlara geri dönebilir.
- Bölümün gün içindeki en iyi sonucu günlük yıldız görevine katkı verir. Genel yıldız ve dünya kilitleri için bölümün tüm zamanlardaki en iyi sonucu geçerlidir. Deneme dünyası, kişisel adanın ödül sayacını ilerletmez.

**Mobil çizim ve ses**

- Dekorlar model başına tek kartta gruplanır. Arama, favoriler, son 15 kullanım, yeniler, dünya ve kilit durumu seçenekleri koleksiyonu daraltır. Panel bir sayfada en fazla 24 dekor kartı oluşturur. Başarımlar listesi onar satır genişler. Kart çizimleri görünür alana yaklaşınca hazırlanır. Küçük bir ödülü göstermek için yeni bir 3B sahne açılmaz.
- Ada dönüşünde üç ayrı çimen hışırtısı sırayla çalar. Önceki dönüş sesi hızlı hamlede kısılır. Köprüde tek ahşap temas sesi, titreşimle aynı anda, 460 milisaniyelik birleşmenin yaklaşık 327. milisaniyesinde duyulur. Başlangıçları arasında 48 milisaniyeden az fark olan köprüler tek ses kullanır. Azaltılmış harekette sesin kısa bitiş kısmı çalınır.
- Çevrimdışı üretilen 41.300 baytlık tek MP3, üç dönüş, dört köprü ve bir bitiş sesi içerir. Dünya besteleri, dört notalı bitiş melodisi, ses ayarları ve titreşim tercihleri korunur.

### 0.9.3 · Uygulama simgesi ve hareketli açılış

- Onaylanan 12 simgelik çizimin ikinci satır, orta sütunundaki 5 numaralı tasarım seçildi. Tarayıcı için 64, iOS ana ekranı için 180, Android için 192 ve 512 piksellik PNG dosyaları üretildi. Android’in simgeyi farklı şekillerde kesebildiği cihazlara kenar paylı 512 piksel sürümü de sunulur.
- Oyun her yeni sayfa yüklemesinde aynı ada fikrinden üretilen ayrı bir çizimle açılır. Kelebek ağacın üzerinden kalkar, taşları ve köprüyü aydınlatır, adanın çevresinden geri döner. Uçuş 14 saniyede tekrarlanır. Bekleme şartı yoktur.
- İlk dokunuş menüye geçer. Sesler açıksa Bahar müziğini başlatır. Bu dokunuş bölüm açmaz ve hamle yapmaz. Oyundan menüye dönüşte tanıtım tekrarlanmaz. Örnek ada bağlantıları doğrudan açılır.
- Açılışta 900 piksel WebP çizim, mevcut bulut dokusu ve en çok 760 × 760 piksellik bir Canvas katmanı kullanılır. Kelebeğin kanatları ayrı ayrı çizilir. Sekme arka plandayken çizim durur. Menüye geçişte animasyon döngüsü ve dinleyiciler kaldırılır. Hareketi azaltma açıksa tek kare çizilir ve geçiş bekletilmez.
- Uygulamanın mevcut yerel kayıt anahtarları ve başlangıç adresi korundu. Telefona önceden eklenmiş simgenin yenilenme zamanı işletim sistemine bağlıdır.

### 0.9.2 · Dünya müzikleri ve yumuşak dönüş

Dönüşe kısa bir esinti ve adanın yerine oturduğu anda hafif bir ahşap sesi eşlik eder. Köprü, su ve bölüm bitişi efektleri de yenilendi. Bitişteki dört notanın tonu dünyanın müziğine göre ayarlanır. Müzik ve efektler aynı Web Audio çıkışını kullanır. Sesler ilk kullanıcı etkileşiminden sonra başlar.

**Dünya müzikleri** panelini nota simgesi açar. İki okla kilitli dünyalar dahil tüm parçaları dinleyebilirsin. Kapatınca bulunduğun dünyanın müziğine dönersin. Hoparlörün açık veya kapalı oluşu ile müzik ve efekt düzeyleri (%0–100) tarayıcıda saklanır.

| Dünya | Özgün beste | Öne çıkan tınılar | Döngü |
| --- | --- | --- | ---: |
| Bahar | Sabah Çiyi | Keçeli piyano, arp | 56 sn |
| Sonbahar | Kehribar Yolu | Klasik gitar, çello | 51 sn |
| Kış | İlk Kar | Cam çanlar, piyano | 64 sn |
| Sakura | Pembe Rüzgâr | Koto, bambu flüt | 54 sn |
| Çöl | Kum Saatleri | Ud, arp | 60 sn |
| Tropikal | Mercan Koyu | Marimba, klasik gitar | 52 sn |
| Büyülü Orman | Ateşböcekleri | Çelesta, kalimba | 58 sn |
| Volkan | Köz | Taş vurmalılar, çello | 64 sn |
| Ay Işığı | Gümüş Göl | Elektrikli piyano, yaylılar | 60 sn |
| Gökyüzü Krallığı | Bulutların Üstünde | Arp, koro | 57 sn |

- Parça seçimi dünya sırasına (`world.index`) bağlıdır. Sakura ve Çöl’ün görsel dosya numaraları ters sıradadır. Aynı dünyadaki bölümler parçayı yeniden başlatmaz. Benim Dünyam ve çevrimiçi denemelerde odaklanılan adanın teması kullanılır.
- Cihaz hazır MP3’leri çalar. Yeni parça hazır olunca önceki parça kısılırken yenisi yaklaşık bir saniyede yükselir. Geçiş sırasında en fazla iki müzik çalar. Sekme arka plana geçtiğinde sesler kesilir. Aynı oturumda geri dönünce müzik kaldığı yerden devam eder.
- Müzikler ilk çevrimdışı kurulumun dışında tutulur. Hizmet çalışanı etkinse dinlenen her parça başarıyla indirildikten sonra önbelleğe alınır. Çevrimdışıyken eksik müzik bulmacayı engellemez. Sürüm değişince veya tarayıcı önbelleği silince parçaların yeniden indirilmesi gerekebilir.

### 0.9.1 · WebGL kapalı cihazlar

Canlı oyunu WebGL kapalı tarayıcıda açarken görülen 3B başlatma hatası için otomatik Canvas 2D görünümü eklendi. `src/personal/flat.js` gökyüzünü, köprüleri, dekorları ve dokunma hedeflerini aynı ada koordinatlarından üretir. Yakınlaştırma, döndürme, dokuz adayı ayrı ayrı düzenleme, ziyaret, Keşfet ve PNG kaydı korunur. Ortam hareketleri ve ışıklandırma daha sadedir. Şeffaf iki WebP dosyası toplam 343.926 bayt tutar. Bunlar yalnızca hafif görünümde çözülür. Kaynak modeller yenilendiğinde `node art/land-atlas.cjs` ve `node art/prop-atlas.cjs` komutlarını Playwright ve WebGL 2 ile çalıştır.

### 0.9.0 · Dokuz adalı dünya ve haftalık oylama

- Ana ada ile sekiz yan adanın her birine odaklanabilir, temalarını ve yüzeylerini ayrı ayrı değiştirebilirsin. Köprüler araziye uyar. Önceki iki yan adadaki dekorların yerel konumları korunur. Kayıt anahtarı `adacik-island-v1`, yeni veri sürümü 2.
- İlk 10 Bahar bölümünün tamamlanması düzenlemeyi, Bahar’da 1.000 yıldız yan adaları açar. Toplam yıldızlar dokuz alan kademesi sağlar. Büyütme ücretsizdir. [Alan ve ödül tabloları](benim_dunyam.md) her eşiği açıklar.
- 32 dekor, 10 tema, günün beş ışık seçeneği ve üç PNG oranı bulunur. [Deneme bağlantısı](https://yasin-kr.github.io/adacik/?deneme=1) tüm hakların açık olduğu Bulutköy’ü ayrı kayıtla açar. Deneme dünyası yayımlanamaz.
- Adaları Keşfet, düzenleme açılmadan da kullanılabilir. Popüler, Yeni ve Favorilerim sekmelerine, üç boyutlu ada ziyaretlerine ve Şöhretler Salonu’na buradan ulaşılır. Oyuncu kendi adasını isteğe bağlı yayımlar. Yedi etiketli örnek ada çevrimdışı da gezilebilir.
- Haftalık beğeniler pazartesi 00.00’da Türkiye saatine göre yenilenir. Önceki haftanın ilk üç oyuncusunun o haftaki düzeni saklanır. Sırasıyla Altın ağaç, Gümüş şelale ve Bronz aslan dekorları açılır. Ekip örnekleri derece alamaz.

### Keşfet hizmeti ve veriler

Tarayıcı her oyuncu için yerelde rastgele bir anahtar üretir. Hizmet bu anahtarın SHA-256 özetini kullanır. Bir tarayıcı kimliğinin bir etkin yayını olabilir. Düzenleme veya fotoğraf çekimi yayını değiştirmez. **Yayımla** veya **Yayını güncelle** seçeneği ada adını, temaları, saat seçimini, arazi ölçülerini, dekor yerleşimini ve özelleştirilmiş sakin kayıtlarını herkese açar. Dinlendirilen sakinlerin adları, kıyafetleri ve ada tercihleri cihazda kalır. Sunucu kamera konumunu, fotoğrafı veya bulmaca kaydını yayında saklamaz. Yerel anahtar silinirse eski yayını yönetmek için hesap kurtarma yoktur.

- `GET /api/gallery` hizmet adını, ISO yılını ve haftayı döndürür. `POST` işlemleri `list`, `publish`, `vote` ve `remove`. Adı en çok 22 karakter olan, 1–512 geçerli dekorlu dünyalar yayımlanır. İstek gövdesinin üst sınırı 64.000 bayttır.
- Sunucu önceki haftanın sonuçlarını yeni haftadaki ilk listeleme veya değişiklik isteğinde kaydeder. Aynı tarayıcı bir adaya haftada bir geçerli oy verebilir, oyunu geri çekebilir. Kendi yayınına oy veremez. Eşitlikte aynı oy sayısına daha erken ulaşan, ardından ada kimliği sıralamasında önce gelen kazanır.
- Liste en çok 60 popüler ve 30 yeni yayını birleştirir. İlk sorgu, istekte bulunan oyuncunun yayınına öncelik verir. Geçmişte en fazla 156 derece kaydı döner. Yayından kaldırılınca güncel ve arşivdeki düzenler gizlenir, o haftanın oyları kaldırılır. Kazanılmış dereceler ve önceki haftaların oy kayıtları korunur.
- Kimlik tarayıcıya bağlıdır. Farklı tarayıcılardan oy vermeyi önleyen kişi doğrulaması yoktur. Sunucu yerleşimi doğrular. Bulmaca ilerlemesi, açılmış temalar ve sahip olunan dekor hakları cihazda hesaplanır.

### 0.8.0 · Benim Dünyam önizlemesi

- Ana ekrandan açılan 3B kişisel ada, ilk 10 Bahar bölümünden sonra düzenlenebilir. Puan ve rozet kayıtları yalnızca okunur. Adanın ayrı tarayıcı kaydı var.
- 17 dekor, iki yan ada, otomatik köprüler, 10 tema, gece ışıkları ve fotoğraf çekimi eklendi. Ayrıntılar ve sonraki işler [benim_dunyam.md](benim_dunyam.md) içinde.
- `src/personal` altındaki editör WebGL 2 ile çalışır. Oyunun bulmaca ekranı kendi çizim motorunu kullanmaya devam eder. Editör kodu ayrı bir JavaScript dosyasındadır.
- Bağımsız denemeyi oluşturmak için `npm run demo` çalıştırılır. Örnek adalar ve gerçek kayıtlar birbirine karışmaz. Yerel derleme `dist` klasöründedir. Bu aşamada canlı oyun ve önceki sürümün `docs` kopyası değiştirilmedi.

### 0.7.0 · Bölge keşfi ve dünya kilitleri

- [x] Ana ekrana her zaman görünen **Benim Dünyam** düğmesi eklendi. Dokununca **Benim Dünyam yakında!** mesajı çıkar.
- [x] Genel sayaç sadeleşti. Her dünya kendisinden sonrakini 500 yerel yıldızla açar.
- [x] 10 dünya ve 100 bölge için ayrı ada çizimleri eklendi. Bölge menüsünün yerini yatay kartlar aldı.
- [x] Dünya ödülleri paneli, rozet sayacı ve sürekli ustalık açıklaması kaldırıldı. Bölüm rozetleri ve kazanılmış sonuçlar korunuyor.
- [x] İlk keşiflere bulutlu geçiş, sonraki bölüme otomatik devam ve atlama seçeneği eklendi.
- [x] Dekorların çoğaltılması, kazanımlar, kişiselleştirme, paylaşım ve örnek galeri [benim_dunyam.md](benim_dunyam.md) içinde belgelendi.

### 0.6.0 · 10 dünya, 100 bölge ve 10.000 bulmaca

- [x] Ana ekrandan indir ve Koleksiyon kaldırıldı. Bölümler, Oyna veya Devam et düğmesinin altında ortalandı. PWA ve çevrimdışı kullanım korundu.
- [x] Dünya kartları, bölge seçimi, kilit açılma animasyonu, ilerleme çubukları, 40 kademeli dünya ödülü ve 1.000 ustalık görevi eklendi.
- [x] Beş yeni temada üç boyutlu palmiye, mantarlar, yanardağ, ay kristalleri ve altın ağaç modellendi. Her biri için 12 açı, zemin ve menü önizlemesi üretildi. Bölgeler 100 küçük özgün çizim ve değişen gökyüzü ile ayrışır.
- [x] Çözüm, tekillik ve tekrarsızlık kontrolleri derleme öncesinde yapılır. Görüntülerin çevrilmiş ve aynalanmış eşleri de elenir. Katalogda 12 bayt başlık ve her bölüm için sekiz bayt bulunur. Yeni yerleşimler yayımlanmadan önce kalıcı kimlikler korunmalıdır.
- [x] Üç geri alma, cezasız ipucu, hamle hedefi, anlık yıldızlar, en iyi skor, ayrı kayıtlar ve eski sürümden geçiş devreye alındı.

### 0.5.0 · Bahar uyanıyor

- [x] İlk Köprü ve Yeşil Vadi için iki sarı çayır dokusu ve yeni yapraklanan bir ağacın 12 açıdan görüntüsü hazırlandı. Başlangıçta taş yollar, işaretler ve köprüler açıkça görünür. Diğer temalar kendi görünümlerini korur.
- [x] Son tahta yerine oturunca 2,6 saniyelik canlanma başlar. Bağlantı sırasına göre çimler yeşerir, ağaçların yaprakları gürleşir ve yol kenarında çiçekler açar. Gökyüzü aydınlanır, kamera hafifçe uzaklaşır. İki kuş ağaçlardan havalanır.
- [x] Tavşan son kurulan köprüden dört sıçrayışla geçer ve karşı tarafta kalır. Üst üste hızlı dokunulduğunda kapanış köprüsü dönen adaları bekler. Birden fazla köprü aynı anda kurulursa son döndürülen adaya bağlı olanlardan biri seçilir.
- [x] Bahar'da sonuç çubuğu o turdaki yıldız ve hamle sayısını gösterir. Tekrar oyna, sonraki bölüm ve bölüm listesi kontrolleri görünür. Kayıtta önceki en iyi sonuçlar korunur.
- [x] Çiçekler tek bir küçük çizim yüzeyini paylaşır. Adaların iki görünümü geçiş sırasında kısa süre saklanır. Geçiş bitince eski yüzeyler serbest bırakılır, kare çizimi durur. Hareket azaltıldığında tamamlanmış sahne doğrudan gösterilir.

### 0.4.0 · Taş, ahşap ve su sesleri, hafif titreşim

- [x] Adanın kalkışı, çakıl sürtünmesi ve yere oturması için özgün bir ses üretildi. Sesin süresi dönüş hızına göre değişir. Her hamlede perde hafifçe farklılaşır.
- [x] Yatay ve dikey köprülerin farklı tahta aralıkları için ayrı vuruşlar hazırlandı. Derelerde su akışı ve küçük kabarcıklar duyulur. Son köprü tamamlanınca dört notalık bitiş melodisi çalar.
- [x] Efektler çevrimdışı olarak fiziksel ses modellemesiyle üretildi. Telefon tek bir mono MP3 dosyasını kullanır. Kayıtlı sesleri çalmak için Web Audio açılır, bir kez çözülen ses bellekte yeniden kullanılır. Başarılı yüklemeden sonra her hamlede tekrar indirme yapılmaz.
- [x] Aynı anda kurulan köprüler tek ses paylaşır. En fazla dört ses planlanır. Hızlı dönüş veya geri alma yarım kalan bağlantının sesini ve bekleyen titreşimini iptal eder. Uygulama arka plana geçtiğinde efektler kesilir. Ses motoru boşta 1,9 saniye sonra uykuya alınır.
- [x] Ses ve titreşim ayrı ayrı kaydedilir. Titreşim anahtarı uygun dokunmatik cihazlarda Ayarlar içinde görünür. Hareketi azaltma açıkken ilk kullanımda titreşim kapalıdır ve kısa sesler kullanılır.
- [x] Vibration API sunan dokunmatik cihazlarda hamlede 9 ms ve kalaslar birleştiğinde 13 ms titreşim istenir. Tekrarlı titreşimler arasında en az 90 ms bırakılır. Cihaz ve sistem ayarları gerçek hissi belirler.
- [x] iPhone'da destekleyen WebKit sürümlerinde ada alanına doğrudan dokunulduğunda yerel anahtar denetimi bir kez geri bildirim verebilir. Bu yolda zamanlanmış ikinci bir köprü titreşimi yoktur. Ses ve bulmaca, titreşim desteğinden bağımsızdır. Fiziksel cihaz doğrulaması bekliyor.

Platform notları için [WebKit'in dokunsal geri bildirim açıklamasına](https://webkit.org/blog/15865/webkit-features-in-safari-18-0/), [doğrudan dokunuşla ilgili uyumluluk kaydına](https://github.com/lochie/web-haptics/issues/41) ve [Vibration API belgesine](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/vibrate) bak.

### 0.3.0 · Tam ada dönüşü ve köprülerin kurulması

- [x] Tek dokunuşta ada hafifçe yükselir. Kayalık, çim, taşlar, yol ve ağaç aynı merkez çevresinde 90° döner. Ada hedef açıyı az miktarda geçer ve yavaşlayarak yerine oturur.
- [x] Blender'dan alınan altı kaya gövdesinin her biri 96 köşeden oluşur. Çizim sırasında görünen yüzler hesaplanır. Ortam ışığı sabit kaldığından aydınlık kaya yüzü dönüş boyunca değişir. Beş bitki modelinin 12 farklı açısından hazırlanan görüntüler dönüş açısına göre harmanlanır.
- [x] Tek dönüş yaklaşık 460 ms sürer. Hızlı dokunuşlarda hareket o anki yükseklik ve açıdan devam eder. Yeni hedef verildiğinde süre en fazla 570 ms olur. Geri alma dönüşü tersine çevirebilir.
- [x] İki uç durduğunda köprü iki kıyıdan ortaya doğru yaklaşık 460 ms içinde kurulur. Tahtalar birleşirken ışık kısa süreli parlar. Su bölümlerinde kanal aynı hızla tamamlanır. Bağlantı bozulduğunda görünen kısım 148 ms içinde geri çekilir.
- [x] Gölgeler ortak bir çizim yüzeyinden alınır. Durağan adalar yeniden hesaplanmaz. Tek animasyon döngüsü durgun ekranda durur, sekme gizliyken çalışmaz. Hareket azaltma açıkken sonuç doğrudan gösterilir. Bulmaca, kayıtlar ve ipucu kuralları korunur.
- [x] Bölüm ve koleksiyon listelerinde her tema için ayrı ufak önizleme kullanılır. Oyun sırasında yalnızca açık temanın görselleri çözülür. Çevrimdışı kurulum tüm temaları diskte saklar.

### 0.2.0 · Görsel kalite ve mobil çizim

- [x] Blender'da 3B ada, ağaç ve köprü modelleri. Bahar, Sonbahar, Kış, Çöl ve Sakura için ayrı çim, bitki ve taş görselleri.
- [x] Ana ekran, uygulama simgeleri, bulutlar, çevrimdışı Türkçe Nunito yazı tipi, bölüm ve koleksiyon önizlemeleri yenilendi.
- [x] Gerçek zamanlı WebGL sahnesinin yerine sabit açılardan önceden işlenmiş modeller ve Canvas 2D kullanıldı. Bu sürümde adanın kaya gövdesi sabit kalıyordu. Yol, bitkiler, küçük taşlar ve köprü yuvaları aynı düzlemde birlikte dönüyordu.
- [x] Dik ve yatay geçişlerin boyları kamera açısına göre ayrı hesaplandı. Su bölümlerinde köprü üstünden kanal geçer. Bitişte kuşlar, zıplayan tavşan ve su parıltıları görünür.
- [x] Dönüşte yalnızca değişen adaların içerikleri yeniden üretilir. Durağan adalar bellekteki çizimden alınır. Hareket bittikten sonra veya sekme gizlendiğinde çizim döngüsü durur. Bölümden çıkıldığında yüzeyler, olaylar ve boyut gözlemcisi temizlenir.
- [x] Ana çizim yüzeyi için piksel oranı en fazla 2, hedef piksel bütçesi 1,25 milyon. Ada başına önbellek yüzeyleri bu sayıya dahil değildir. Hareketi azalt tercihi desteklenir.
- [x] Ana görsel önceden yüklenir. Bulmaca çizim kodu bölüme girildiğinde açılır. Çevrimdışı paket hizmet çalışanı tarafından hazırlanır. İlk kurulum ve güncellemelerde bağlantı gerekir.
- [x] Önceki 10 bölüm, kayıt anahtarı `adacik-save-v1`, deneme bilgileri, yıldızlar, ses, geri al ve ipucu davranışı korundu. Önceki kayıtları silmeye gerek yoktur.

### 0.1.0 · İlk sürüm

- [x] Ana ekran, sıralı açılan on bölüm, beş tema, yıldızlar, koleksiyon, ses, kayıt ve PWA hazırlandı. React ve Three.js ile WebGL sahnesi ve basit 2D yedek sunuldu.
- [x] 11 mantık testi geçti. İlk yayın `99ed34d` ile genel GitHub deposundan Pages'e alındı. Canlı tarayıcıda ilk bölüm 4 hamlede 3 yıldızla tamamlandı. Bu cihazda WebGL devre dışıydı.
- [x] Eski arşiv ve geliştirme günlüğü GitHub geçmişinde korunuyor.

## 4. Dosyalar

| Konum | İçerik |
| --- | --- |
| src/catalog.js, public/puzzles-v1.bin, scripts/generate-worlds.mjs | Doğrulanan katalog, çözüm ve üretim |
| src/progress.js, src/play.js | Puanlama, kalıcı kayıt ve geçiş |
| src/hub.js | Bulmaca, ada, galeri ve görev sonuçlarının işlenmesi, açılmamış bildirimler ve konum kurtarma |
| src/achievements.js, src/missions.js | Başarım kademeleri, günlük katkı, sahiplik, ödül ve bonus kayıtları |
| src/missionCalendar.js, scripts/mission-guide.mjs | Üç zorluk kademesi, 365 günlük döngü ve takvim çıktısı |
| src/perfect.js | 13 koleksiyon, 52 kalıcı dekor ve Efsanevi Ada Ustası anıtı |
| src/Panels.jsx, src/panels.css | Başarımlar ve Görevler ekranları, ilerleme işaretleri ve ödül ayrıntıları |
| src/PrizeArt.jsx, public/prize-art.webp | Sık kullanılan hedef ve ödül simgeleri |
| src/worlds.jsx, src/worlds.css, src/controls.jsx | Dünyalar, bölgeler ve hamle göstergesi |
| src/region-art.js, src/regions.js | Bölge adları ve oyun içi küçük çizimler |
| src/region-scene.jsx, public/regions-*.webp, public/worlds-07.webp | 10 dünya ve 100 bölge için WebP görselleri |
| src/discovery.jsx, src/discovery.css | İlk bölge geçişi ve erişilebilir atlama |
| benim_dunyam.md | Kişisel ada kullanımı, güncel ödüller, ilerideki tasarım ve kontrol listeleri |
| src/personal/Garden.jsx, gestures.js, model.js | Ada editörü, dokunma, erişim, yerleşim ve kayıt dönüşümü |
| src/personal/residents.js, Residents.jsx, residents.css, public/folk.webp | 13 sakin, açılma ve kapasite kuralları, profil paneli ve portreler |
| src/personal/folkLife.js, folkModels.js, folkFlat.js | Etkinlik seçimi, yerleşim, kamera, 3B modeller ve 2B çizimler |
| src/personal/wildlife.js | Çevredeki hayvanlar, yapraklar, duman, su ve ışık efektleri |
| art/life-check.cjs | Playwright ile sakinlerin ve örnek adaların mobil ekran kontrolleri |
| src/personal/catalogue.js, Inventory.jsx | Dünya dekorları, görünümler, sabit kimlikler, arama ve Ödüller sekmesi |
| src/personal/DecorIcon.jsx, miniSprite.js, miniature.js | Dekor kartları ve küçük çizimlerin hazırlanması |
| src/personal/scene.js, population.js, land.js, extension.js, landmarks.js | 3B çizim, yoğunluk, zemin, köprüler ve yeni dekorlar |
| src/personal/Explore.jsx, examples.js, gallery.js, week.js | Galeri, örnek dünyalar, yayın istemcisi ve hafta hesabı |
| social/worker.js, social/drizzle/0000_gallery.sql | Keşfet istekleri, oylama, arşiv ve D1 veritabanı şeması |
| art/new-biomes.cjs, art/new-biomes.py | Tema modelleri ve ortak görüntü üreticileri |
| art/canli-models.py, art/canli-atlas.cjs | Dönüşte kullanılan 12 açı ve model görselleri |
| art/canli-ground.cjs, art/canli-bridges.cjs, art/canli-details.cjs | Bulmaca zeminleri, köprüler ve küçük ayrıntılar |
| art/canli-sheet.cjs, art/canli-ui.cjs, tests/canli.test.mjs | Karşılaştırma, dokunmatik oyun akışı ve içerik kontrolleri |
| src/Opening.jsx, src/opening.css, src/flight.js | Tam ekran açılış, menüye geçiş ve kelebeğin uçuşu |
| public/intro-5.webp, public/manifest.webmanifest, art/launch.cjs | Açılış çizimi, uygulama simgeleri ve isteğe bağlı dışa aktarım aracı. Derlemede hazır varlıklar kullanılır |
| src/main.jsx | React ekranları, dokunma alanları, ses, kayıt ve geçişler |
| src/feedback.js ve src/sounds.js | Ses motoru, hareket eşleştirmesi, titreşim ve efekt aralıkları |
| art/bake-audio.mjs, art/turn-sound.mjs, art/wood-sound.mjs | Seslerin üretimi ve paketlenmesi |
| public/adacik-foley-03.mp3 | 24 kHz mono, 64 kbit/sn, sekiz efekt içeren tek dosya |
| src/music.js, src/music-player.js | Dünya sırası, parça adları, döngüler ve geçişler |
| src/Tunes.jsx, src/tunes.css | Müzik önizlemesi ve ayrı ses denetimleri |
| art/score.py, art/bake-music.py | Notalar, eşlikler, çalgı modelleri ve MP3 üretimi |
| public/adacik-music-01.mp3 … adacik-music-10.mp3 | Her dünya için ayrı 24 kHz stereo müzik |
| src/levels.js | Bölümler, yönler, bağlantı ve çözüm kontrolü |
| src/paint.js | Taş yol, su, kapılar, taşlar ve çok açılı bitkiler |
| src/terrain.js ve src/rocks.json | Dönen kaya geometrisi, ışık ve çim dokusu |
| src/motion.js | Dönüş hızı, yükseklik ve bağlantı zamanlaması |
| src/bridge.js | Tahtalar, köprü uçları, su kanalı ve ışık |
| src/layout.js | Görünüm ölçüleri, bağlantı yönleri ve piksel bütçesi |
| src/scene.js | Görsel yükleme, dönüş, çizim önbelleği ve yaşam döngüsü |
| src/spring.js, src/blossom.js ve src/spring-animals.js | Bahar geçişi, çiçekler, kuş ve tavşan hareketleri |
| public/canli-early.webp, public/canli-early-alt.webp ve public/canli-crownbud.webp | Bahar başlangıcındaki çayırlar ve ağaç açıları |
| src/celebrate.js | Diğer dokuz temanın bitiş hareketleri |
| src/style.css | Mobil düzen, yatay ekran ve güvenli ekran kenarları |
| art/ | Blender model üreticileri, görsel paketleme ve çizim denemeleri |
| public/ | WebP katmanlar, Nunito ve OFL lisansı, PWA manifesti ve simgeleri |
| scripts/ | Statik üretim, yerel sunucu, önbellek ve çevrimdışı test |
| tests/ | Otomatik mantık, hedef alanı ve geometri testleri |
| dist/ | GitHub Pages için üretilen güncel statik dosyalar |

## 5. Kontrol sonuçları

### 0.14.0

193 otomatik test geçti. 261 haftalık ödül akışı, beşinci kazanım, süre dolması, eski kayıtlar, ek hakların tüketimi, çevrimdışı açılış ve önbellek geçişi doğrulandı. Beş oyuncu profiliyle 730 ardışık gün oynatıldı. Mobil Chromium kontrollerinde 320 ve 390 piksel genişlikte ve yatay ekranda görevler, yardım, sahiplik, ödüller ve fotoğraf çekimi denendi. Fiziksel telefon performansı ayrıca ölçülmeli.

### 0.13.0

21 Aralık 2026 tarihinde 184 otomatik test geçti. Çevrimdışı kurulum ve önbellek geçişi doğrulandı. Mobil Chromium’da hem 2B görünümde hem yazılımsal WebGL ile yarım kalan keşif, tekrar, ödül, Filiz ve ejderha akışları oynandı. Fiziksel cihazda kare süresi, pil tüketimi ve ısınma henüz ölçülmedi.

- `npm test` ile ana ve ek bulmaca çözümleri, puanlar, kayıt geçişi ve ödül haklarını denetle. Keşiflerde döndürme ve yansıtma dahil eşdeğer yerleşimler kontrol edilir.
- `npm run build` ardından `node scripts/check-offline.mjs` ile çevrimdışı açılışı, önbellek geçişini ve isteğe bağlı müzik yüklemesini kontrol et.
- `node scripts/serve.mjs` çalışırken Playwright ve Chromium ile `node art/routes-check.cjs` çalıştır. Geçici profilde 25. bölüm, yarım kalan keşif, ilk beş bulmaca, Atlas’ın ödülü, tekrar oynama, Filiz’in isteği, envanter, kalıcı ejderha ve Plus denemesi kontrol edilir. `FLAT=1` ile 2B yolu da dene. Mevcut ada ve dost akışları için `art/life-check.cjs` ve `art/friends-check.cjs` kullanılabilir.

### 0.12.0

- 161 otomatik test geçti. Eski ada kaydı, hediye tüketimi, posta, seviye sınırları, hayvanlar, ev geometrisi, dokunma tepkileri ve paylaşım gizliliği doğrulandı. Çevrimdışı paket kontrolü geçti.
- Mobil Chromium görünümünde WebGL 2 ve Canvas 2D ile profil, ev, dost, bölüm bitişi ve deneme kaydı ayrımı kontrol edildi. Gösterge konumu 10.000 bölümde yedi ekran boyutunda ayrıca tarandı.
- Yerel `npm run preview` sunucusu açıkken Playwright ve Chromium ile `node art/life-check.cjs` ve `node art/friends-check.cjs` çalıştırılır. Canvas için aynı komutların önüne `FLAT=1` eklenir. İsteğe bağlı `SHOTS` değişkeni mevcut çıktı klasörünü belirtir.
- Fiziksel iPhone Safari ve Android Chrome üzerinde yoğun takımada, arka plana alıp dönme, ekran döndürme, fotoğraf paylaşma ve uzun oturumda pil/ısı ölçümleri bekliyor.

### 0.11.0

- 142 otomatik test geçti. Önceki ada kayıtları, on üç sakinin ilerleme koşulları, dört kişilik kapasite, kayıt doğrulama, köprü yüksekliği, geçici çiçeklik ve gölet ile yayın gizliliği sınandı.
- 13 sakin ve dörder kıyafetten oluşan 52 seçenekte iskelet hareketleri kontrol edildi. Her karakter tek bir iskeletli ağ kullanır. Temas gölgesi ayrıca çizilir. Hareketli çevre ayrıntıları en fazla dört ek toplu çizim çağrısı kullanır.
- Mobil Chromium’da WebGL 2 ve Canvas 2D ile gündüz ve gece, doğrudan sakine dokunma, kıyafet, taşıma, davet, dinlendirme, fotoğraf ışığı ve deneme kayıtlarının yalıtımı geçti. Sakin profili 320 × 568, 390 × 844 ve yatay 844 × 390 pencerelerde sınandı.
- Sekiz yan adada büyütme, tema ve kayıt, üç PNG oranı, çevrimdışı açılış, menü, görevler, envanter ve müzik akışları kontrol edildi. İki yalıtılmış mobil profil ve geçici veritabanıyla yayın, oy, ziyaret, arşiv ve yayından kaldırma denendi. Canlı galeriye test adası gönderilmedi.
- Fiziksel iPhone ve Android cihazlarda uzun oturumun kare süresi, ısınma ve pil ölçümleri bekliyor.

### 0.10.0

- 134 otomatik test geçti. 10.000 bölümlük ilerleme, tüm dünya dekorlarının elde edilmesi, süre bitimi ve çakışmasız geri yükleme, eski kayıtlar ve farklı haftaların derece sayıları sınandı.
- Otomatik çizim kontrolleri, yeni 1.211 dekorun 3B geometrisini ve 2B kartlarını kapsar. Ana model sayısı katalogdaki 400 aileyi ifade eder. 600 ek görünüm, bu aileler içindeki farklı biçim ve malzeme seçenekleridir. Yeni çizimler ortak parçalarla üretilir. Önceki 32 nesne de kullanılabilir.
- Mobil Chromium testlerinde ana menü, animasyonlu açılış, görevler, başarım ayrıntıları, tekrar oynama, kart görünürken kilidin açılması, ad değiştirme ve çevrimdışı dönüş sınandı. Oylama akışı yalıtılmış iki test profiliyle denendi. Kalıcı ada kayıtları, görevler ve kişisel başarımlar tarayıcının yerel depolamasında tutulur. Sunucu haftalık dereceleri saklar.
- Çevrimdışı paket kurulumu ve güncelleme denetimi `node scripts/check-offline.mjs` ile yapılır. Mobil ekran denemeleri için `scripts/serve.mjs` çalışırken Playwright kurulu ortamda `node art/prizes-check.cjs` ve `node art/inventory-check.cjs` kullanılır.
- Fiziksel iPhone ve Android cihazlarda uzun oturum, pil, kare hızı, cihaz hoparlöründe ses dengesi ve klavye davranışı ayrıca sınanmalı.


### 0.9.3

- 104 otomatik test ve çevrimdışı kurulum kontrolü geçti. Simge boyutları, dosya türleri ve açılış görselinin boyutu denetlenir.
- Mobil Chromium’da `art/intro-check.cjs` ile dört köşeden dokunma, fare, klavye, çevrimdışı açılış, azaltılmış hareket, yatay ekran, doğrudan ada ve menüye dönüş doğrulandı. Müzik, kişisel ada, sekiz yan ada ve iki profilli Keşfet testleri de geçti.
- Gerçek iPhone ve Android ana ekranında kurulum ve simge yenilenmesi ayrıca sınanacak.

### 0.9.2

- `node art/music-check.cjs` ile mobil Chromium’da on parçanın ses çıkışı, ilk dokunuşa kadar ağ isteklerinin beklemesi, panelden oyuna dönüş, ses tercihlerinin saklanması ve Sakura ile Çöl geçişleri doğrulandı.
- Çevrimdışı kurulum, isteğe bağlı müzik önbelleği ve iki parçanın yumuşak geçişi otomatik test edildi.
- Fiziksel iPhone ve Android cihazlarda hoparlör, kulaklık, sessiz mod ve ekran kilidi sonrası dinleme kontrolü yapılacak.

### 0.9.1

- [x] 91 otomatik test ve 65 dosyalı çevrimdışı kurulum kontrolü geçti.
- [x] Üç mobil tarayıcı testi WebGL açıkken ve kapalıyken geçti. Test dosyaları `art/personal-check.cjs`, `art/archipelago-check.cjs` ve `art/social-check.cjs`. Hafif görünüm için `FLAT=1` kullanılır. Playwright, çalışan yerel önizleme sunucusu ve ilk test için `node scripts/demo.mjs` çıktısı gerekir.

### 0.9.0

- [x] Node.js 24 ile `node --test tests/*.test.mjs` çalıştırıldı. 91 test geçti.
- [x] `tests/archipelago.test.mjs` ile farklı ölçülerde dokuz ada, köprü açıklıkları, bağımsız büyüme, tema ve ödül kilitleri, yoğun dekor yerleşimi ve eski kayıtların aktarımı sınandı.
- [x] `tests/community.test.mjs` bellek içi SQLite ile yıl geçişi, haftalık oylama, geri çekme, kendi adasına oy verememe, ilk üç, ödüller ve yayından kaldırmayı denetledi.
- [x] `art/personal-check.cjs` dokunma, çoklu dokunma, üç PNG oranı ve gerçek çevrimdışı yeniden açılışı doğruladı. 320 × 568 ile 1.140 × 828 arasında beş görünüm denendi.
- [x] `art/archipelago-check.cjs` her adayı tek tek büyüttü. Sekizinci adada tema, dekor ekleme, geri alma ve yeniden yükleme sırasında kişisel adanın kaydı aynı kaldı.
- [x] `art/social-check.cjs` iki ayrı mobil Chromium profili ve geçici SQLite veritabanıyla yayını, oyları, favoriyi, 3B ziyareti, haftalık değişimi, arşivi, derece ödülünü ve yayından kaldırmayı kontrol etti. Canlı veritabanına deneme oyu gönderilmedi.
- [ ] Fiziksel iPhone ve Android üzerinde kare süreleri, ısınma ve pil tüketimini ölç. Otomatik mantık testleri bu ölçümleri kapsamaz.

### 0.8.0 · Yerel kontroller

- [x] 81 test geçti. Yeni kontroller ilk on bölümün tamamlanmasını, yıldız ve rozet eşiklerini, geçerli yerleşimi, kopyaların bağımsızlığını, örnek köyü, kayıt hatalarını ve saati kapsıyor.
- [x] `node scripts/check-offline.mjs` ile önbellek kontrolü geçti. Chromium'da ağ kapatıldıktan sonra sayfa yeniden açıldı ve düzenleyiciye girildi.
- [x] `art/personal-check.cjs` ile dokunma ve fare, sürüklerken ikinci parmağın eklenmesi, yakınlaştırma, gerçek PNG boyutları ve telefon ile masaüstü için beş ekran ölçüsü kontrol edildi. Çalıştırmak için yerel önizleme sunucusu ve Playwright gerekir. Fiziksel iPhone veya Android hız ölçümü yapılmadı.

### 0.7.0

- [x] 72 otomatik test geçti. 10.000 bölümün oynanışı, 30.000 yıldız, 1.000 rozet ve tüm geçiş eşikleri doğrulandı.
- [x] İki Bahar ve iki Sonbahar bölümü oynanmış örnekte, toplam 11 yıldızdan yalnızca geçerli 6 Bahar yıldızı kaldı. Sonbahar kilidi 500 Bahar yıldızında açılınca önceki erken kayıt geri gelmedi.
- [x] Yerel mobil ekran denemelerinde 320 × 568 ile 430 × 932 arasındaki dikey ekranlar ve yatay görünüm kontrol edildi. Geçiş, tekrar, atlama, aynı anda iki kilidin açılması ve 347. bölüme dönüş denendi. Fiziksel cihaz ölçümü bekliyor.
- [x] Üretim dosyaları 2.271.197 bayt. 52 dosyanın çevrimdışı kurulumu ve önbellek geçişi test edildi. Her dünya için 10 kare tek WebP dosyasında. Çevrimdışı kurulumda hepsi saklanır, bölüm ekranında seçilen dünyanın görseli kullanılır.

### 0.6.0

- [x] 67 otomatik test geçti. 10.000 bulmacanın tamamında başlangıç, tek çözüm, en az hamle, tekrar kontrolü ve üç mobil ölçüde dokunma alanları sınandı. Hedefler 4–37, ada sayıları 3–15 aralığında.
- [x] Otomatik oynanışta her 100 bölümde kayıt yeniden açılarak 30.000 yıldıza ve 1.000 rozete ulaşıldı. Dokuz kilit, eski kayıt aktarımı, kayıt alanı hatası, üç geri alma, tekrar oynama ve puan artış farkı sınandı.
- [x] 120 örnek bulmacada 960 kare, 50 dünya kartı durumu, 100 bölgenin çizimi ve 10 eski bulmacada iki farklı hareket ayarı test edildi. 80 durağan görüntü karşılaştırmasında ortalama kanal farkı sıfırdı.
- [x] 780 × 956 pikselde ilk iki Bahar finalinin yerel CPU sürelerinin medyanı 7,54 ve 6,75 ms, yüzde 95 değerleri 12,55 ve 11,08 ms oldu. Bazı kareler 16,7 ms'yi aştı. Bunlar fiziksel telefon ölçümü değildir.
- [x] Katalog 80.012 bayt, ek beş temanın 15 WebP dosyası 228.860 bayt. Üretim toplamı 1.173.895 bayt. 51 dosyalık çevrimdışı önbelleğin kurulumu, sürüm geçişi, katalog ve görseller doğrulandı.

### Daha önceki sürümler

- [x] 37 otomatik test geçti. Beş Bahar testi tema ayrımını, köprü zamanlamasını, hızlı hamleleri, yeşilliğin yayılışını ve farklı ekranlarda yerleşimi doğruladı. 22 test 10 bölümün çözülebilirliğini, ipuçlarını, döndürmeyi, bağlantı uçlarını, 6 farklı alan ölçüsündeki dokunma hedeflerini ve piksel sınırını kapsar. 10 test ham ses düzeylerini, kalas zamanlamalarını ve benzetilmiş ses, saat ve titreşim arabirimleriyle hızlı dokunuşları, iptalleri, ayrı ayarları ve azaltılmış hareketi kapsar.
- [x] Her Bahar bölümünde bir yatay ve bir dikey bitiş olmak üzere 314 kare ölçüldü. Animasyon ortasında yeniden boyutlandırma, hareket azaltma, tekrar başlama ve geçici çizim alanlarının temizliği kontrol edildi. 780 × 956 pikselde iki yerel CPU ölçümünde İlk Köprü medyanı 7,66–7,68 ms, Yeşil Vadi medyanı 6,03–6,58 ms oldu. Bazı karelerde 16,7 ms aşıldı ve en uzun ölçüm 217,56 ms oldu. Fiziksel cihazda ölçüm bekliyor.
- [x] 0.5.0 üretim dosyaları toplam 824.784 bayt. Önceki sürüme göre artış 61.257 bayt. Üç ek WebP dosyasının toplam boyutu 50.312 bayt. Bunlar çevrimdışı önbelleğe dahildir ve oyun sırasında yalnız Bahar için açılır.
- [x] Ses paketi 46.964 bayt. Sıkıştırılmış dosya tekrar çözüldüğünde dönüş ve dört köprü sesinin kaynaklarla korelasyonu 0,994 üzerinde çıktı. Önbellek denemesinde çevrimdışı MP3 içeriği üretim dosyasıyla bire bir eşleşti. 0.4.0 üretim dosyaları toplam 763.527 bayt, önceki sürümden yaklaşık 51 KiB fazla.
- [x] 0.3.0 için `45ff4f2` dağıtımında önceki iki bölümün yıldızları korundu. Canlı tarayıcıda seri dokunuşlar, geri alma, iki bağlantı ve ilk bölümün 4 hamlede 3 yıldızla tamamlanması denendi.
- [x] 10 bölümün her birinde başlangıç, hamle öncesi, dönüş, iniş, köprü kurulumu, kutlama ve tamamlanma olmak üzere 70 çizim doğrulandı.
- [x] Hareket açık ve azaltılmış ayarlarda hızlı dokunuş, geri alma, görünürlük, boyut değişimi, bitiş ve kaynak temizliği 1.541 karelik benzetimde sınandı. 80 karşılaştırmada durağan görüntülerin ortalama kanal farkı sıfırdı.
- [x] Node.js CPU denemesinde 780 × 1140 piksel çizim alanı kullanıldı. 1, 6 ve 10. bölümlerde tek ada dönüşü başına farklı kareler ölçüldü. Her bölümde 145 örneğin son çalıştırmadaki medyanları sırasıyla 7,66 ms, 6,34 ms ve 4,85 ms, yüzde 95 değerleri 13,08 ms, 12,21 ms ve 7,21 ms oldu. Bazı karelerde daha uzun gecikmeler görüldü. Bunlar yerel işlemci ölçümleridir. Fiziksel telefonlarda FPS ve dokunma gecikmesi ayrıca ölçülmelidir.
- [x] 0.2.0 için 464540d dağıtımını GitHub Pages üzerinde denedik. İkinci bölüm önceki sürümdeki tek hamlelik kayıttan açıldı ve 8 hamlede tamamlandı. İlk bölüm 4 hamlede bitti. İki bölüm de üçer yıldız verdi. Yeniden başlama, ipucu ve geri alma kontrol edildi. Sonraki görsel düzeltmede bitki gölgelerini adanın yüzeyiyle sınırladık ve başlık harflerini biraz açtık.
- [x] Üretim derlemesi ve çevrimdışı kurulum simülasyonu geçti. Önceki Adacık önbelleği temizlenirken aynı alan adındaki diğer uygulamaların kayıtlarının korunduğu kontrol edildi.
- [x] 0.3.0 üretim dosyaları toplamı 711.513 bayt. 0.2.0 dağıtımı 591.549 bayttı. Ek açılar ve 3B gövdeyle yaklaşık 117 KiB artış oldu. Bu hesap ZIP, proje belgeleri ve geçmiş sürümden kalmış kullanılmayan dosyaları dışarıda bırakır. İlk açılışta ağdan aktarılan sıkıştırılmış veri miktarı farklı olabilir.

## 6. Sıradaki işler

### Benim Dünyam · Sıradaki işler

- [ ] Fiziksel iPhone Safari ve Android Chrome'da kalabalık ada, 360° kamera, hızla art arda dekor yerleştirme, ısınma, yerel kayıt ve fotoğraf paylaşımını ölç.
- [ ] Sık kullanılan dekorları bulma süresini oyuncularla ölç. 24 kartlık sayfalarda arama, favoriler, görünüm seçimi ve süreli ödüllerin anlaşılmasını değerlendir.
- [ ] Fiziksel cihazda gün ve hafta değişimini, 5 ve 7 günlük ödülleri, süre dolarken açık kalan editörü ve konumları dolmuş dekorların geri yüklenmesini kontrol et.
- [ ] On üç sakini farklı adalara dağıtıp gündüz ve gece görünümünde pil tüketimini ve kare sürelerini fiziksel cihazlarda karşılaştır. Eski ada kaydı, tam kapasitedeki adaya davet, dinlendirme ve yeniden çağırmayı da dene.
- [ ] Dokunmaya tepki veren ağaç ve salıncak, kameranın uzaklığına göre değişen su sesi ve serbest köprü yerleştirme seçeneklerini değerlendir.
- [ ] İçerik bildirme, yayın kurtarma, oy suistimalini sınırlama ve geniş galeriler için sunucuda sayfalama ekle.

### Kayıt ve cihaz denemeleri

- [x] İsteğe bağlı şifreli bulut yedeği ve dosya aktarımı eklendi.
- [ ] Ödüllü reklam veya ipucu satın almayı ileride ayrı değerlendir. 0.9.0’da ödeme ve reklam yoktur.

Öncelikle Bahar geçişini telefonda iki yönde kontrol et. İlk Köprü'de sol üst adaya üç kez, ardından sağ alt adaya bir kez dokununca tavşan dikey köprüyü kullanır. Yeniden oyna ile sağ alttan başla, sonra sol üst adayı üç kez döndür. Bu kez tavşan yatay köprüyü kullanmalı. Yeşil Vadi'de başka bir köprü en son kurulduğunda da aynı davranışı ve ekran yönü değişimini doğrula.

1. iPhone Safari ve Android Chrome üzerinde hoparlör, kulaklık, sessiz mod ve arka plandan dönüşü dene. Titreşimi açık ve kapalı test et. İlk bölümde sol üst adaya üç defa dokun, köprü kurulduktan sonra geri al. Android'de son tahtanın titreşimini, iPhone'da dokunma anını kontrol et. Ana ekrana ekleme, uçak modunda ikinci açılış ve dikey/yatay geçişleri de dene.
2. Orta ve düşük donanımda özellikle 10. bölümde hızlı arka arkaya hamlelerde kare süresi, giriş gecikmesi, bellek ve pil tüketimini ölç. Fiziksel cihaz ölçümü henüz yapılmadı.
3. Yüksek kontrast ve ekran okuyucu ile yön bilgisini iyileştir. Gerçek kullanıcılarla ilk bölümün anlaşılırlığını dene.
4. İlk 500 yıldıza ulaşma süresini oyuncularla dene. Zorluk eğrisini ve isteğe bağlı görevleri geri bildirimle değerlendir.
5. PWA testlerinden sonra mağaza gereksinimlerine göre Android ve iOS paketleme, imzalama ve fiziksel cihaz denemeleri planla. APK veya IPA üretilmedi.

## 7. Çalıştırma ve yayın

Arşivi açtıktan sonra `package.json` dosyasının bulunduğu klasörde Node.js 24 ile çalıştırılır.

```sh
npm install
npm run generate
npm test
npm run build
node scripts/check-offline.mjs
npm run preview
```

`npm run dev` bir kez derler ve yerel sunucu açar. Değişiklikten sonra yeniden çalıştır. GitHub Pages kaynağı `main` dalının köküdür. `dist/` içindeki dosyaları dizin yapısını değiştirmeden köke kopyala. `.nojekyll` dosyasını koru. README, proje rehberi ve `benim_dunyam.md` belgelerini aynı sürümle güncelle.

[ADACIK-v0.16.0.zip](https://yasin-kr.github.io/adacik/ADACIK-v0.16.0.zip) kaynak dosyaların Git arşividir. Derlenmiş `docs/` kopyası dışarıda tutulur. Sürümün kaynak kaydı hazır olduğunda arşivi kaynak deposunda üretip statik yayının köküne ekle.

```sh
git archive --format=zip --prefix=adacik/ --output=ADACIK-v0.16.0.zip HEAD -- . ':(exclude)docs'
```

Yerel önizleme açıkken Playwright ve Chromium kurulu bir ortamda `node art/life-check.cjs` ile 3B denemeyi çalıştır. `FLAT=1 node art/life-check.cjs` komutu aynı akışı WebGL kapalıyken dener. Betik varsayılan olarak 4173 bağlantı noktasını kullanır. Farklı bir sunucu için `PORT`, tarayıcının dosya yolu için `CHROMIUM` ayarlanabilir.

Eski dosyaları silmeden önce açık sekmeleri ve önceki sürüme dönüş ihtiyacını dikkate al.

### Keşfet hizmetinin dağıtımı

[Hizmet durumunu aç](https://adacik-kesfet.theyasin522757.chatgpt.site/api/gallery). `node scripts/social-build.mjs` sunucu paketini ve SQL geçişini `social-dist/` içine çıkarır. Önce `npm run build` ile oyun dosyalarını üret. Paket, oyunun aynı kopyasını kök adreste ve haftalık oylamayı `/api/gallery` altında sunar. Paketleme komutu dağıtım yapmaz. Kullanıcı kaydı site adresine özgü olduğu için oynamak üzere GitHub Pages bağlantısını paylaş. Ayrı bir kopya kurarken D1 veritabanını `DB` adıyla bağla, SQL geçişini uygula ve üretilen Worker’ı yayımla. İstemcideki `src/personal/gallery.js` adresini ve sunucudaki izin verilen oyun kaynağını kendi alan adlarına göre ayarla. Yerel önizleme adresi canlı hizmetin izin verdiği kaynaklar arasında yer almaz. Hizmet erişilemezse oyun örnek adaları gösterir.

### Sesleri isteğe bağlı yeniden üretme

MP3 dosyaları arşivde hazırdır. Yeniden üretim için `libmp3lame` içeren FFmpeg gerekir.

- Efektleri `npm run bake:audio` ile üret. Sekiz efektin başlangıçlarını ve sürelerini `src/sounds.js` belirler.
- Müzikleri üretmek için Python 3, NumPy ve SciPy kur. `npm run bake:music` komutu `python3 -B art/bake-music.py` çalıştırır. Yalnızca Sakura’yı üretmek için `npm run bake:music -- 4` kullan. Beste adı veya süresi değişirse `src/music.js` dosyasını da güncelle. MP3’ün iki ucundaki 200’er milisaniyelik pay döngü süresine dahil edilmez.
- Ardından `npm test`, `npm run build` ve `node scripts/check-offline.mjs` çalıştır. Dosya adını değiştirirsen eski sürümü kullanan sekmeleri dikkate al. `node scripts/demo.mjs` ile üretilen tek dosyalık HTML örneği yalnızca efektleri içerir.

### Modelleri isteğe bağlı yeniden üretme

Hazır WebP dosyalarıyla oynamak için Blender gerekmez. Model üretiminde Blender 4.3 ve Node.js kullanıldı. Aşağıdaki komutlar Linux veya macOS üzerinde proje kökünde çalışır.

```sh
npm install --prefix art
blender -b -t 3 --factory-startup -P art/islands.py
blender -b -t 3 --factory-startup -P art/ground.py
blender -b -t 3 --factory-startup -P art/trees.py -- hero 0 1 2 3 4
blender -b -t 3 --factory-startup -P art/bridges.py -- hero x y
npm run bake --prefix art
node art/new-biomes.cjs
npm run bake:canli
node art/canli-sheet.cjs
node art/world-check.cjs
node art/check.cjs
node art/exercise.cjs
node art/spring-check.cjs
node art/bench.cjs
npm run build
```

</details>
