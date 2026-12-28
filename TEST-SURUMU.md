# Adacık geliştirici paneli

Test sürümünde bir bölümün kilidini, son hamlesini ve bitirdikten sonraki hâlini ayrı ayrı deneyebilirsin. Panel, oyun ekranının sağ kenarındaki **Test** düğmesiyle geri gelir. Panelin sol üstündeki ok oyunun ana menüsüne götürür.

## 0.23.0 · 28 Aralık 2026

[Saatköy gündüz](https://yasin-kr.github.io/adacik/?deneme=mimari) · [Saatköy gece](https://yasin-kr.github.io/adacik/?deneme=mimari-gece) · [Yapıları incele](https://yasin-kr.github.io/adacik/mimari-0.23.0.webp) · [Gece ışıkları](https://yasin-kr.github.io/adacik/mimari-gece-0.23.0.webp)

318 otomatik test geçti. Üretim ve geliştirme paketleri derlendi. Chromium'da WebGL ile masaüstü, WebGL kapalıyken dokunmatik telefon boyutu, azaltılmış hareket ve çevrimdışı açılış kontrol edildi. Fiziksel iOS cihazı bu denemeye dahil değildi.

1. Bağımlılıkları yükledikten sonra `npm test`, `npm run build` ve `npm run test:build` komutlarını çalıştır.
2. Playwright ve Chromium hazırken `node art/architecture-check.cjs` komutuyla gündüz, gece, düzenleme ve çevrimdışı açılışı dene. Tarayıcı yolunu CHROMIUM, görüntü klasörünü SHOTS ile seçebilirsin.
3. `node art/architecture-showcase.cjs` ile gerçek oyun modellerini tekrar çiz. Kontrol, hareketli yapıları iki ayrı anda karşılaştırır ve ışıklı yüzeyleri doğrular.
4. Modeller değişirse önce `node art/prop-atlas.cjs` ve `node art/gallery-thumbs.cjs` çalıştırarak sekiz yönü ve galeri kartlarını güncelle. Ardından yeniden derle.

## 0.22.0 · 28 Aralık 2026

[Evcil dostlar](https://yasin-kr.github.io/adacik/dostlar-0.22.0.webp) · [19 köprü gündüz](https://yasin-kr.github.io/adacik/kopruler-day-0.22.0.webp) · [19 köprü gece](https://yasin-kr.github.io/adacik/kopruler-night-0.22.0.webp) · [Şelaleler ve çiçekler](https://yasin-kr.github.io/adacik/bahce-0.22.0.webp)

1. [Evcil dostlar denemesinde](https://yasin-kr.github.io/adacik/?deneme=dostlar&ekran=pets) Bal’a dokun ve Pamuk’u seç. Dar ekran ve yatay görünümde adları, büyük portreyi ve seçim çerçevesini kontrol et.
2. Köprü seçicisinde 19 önizlemeyi aç. Kilitli köprünün seçilemediğini kontrol et. Açık bir köprü seçip bir bulmacayı tamamla.
3. [Bulutköy’de](https://yasin-kr.github.io/adacik/?deneme=1) gün batımı ve geceye geç. Yan adayı büyüt, çiçek yerleştir, kaldır, geri al ve sayfayı yenile. Deneme kaydını normal oyundan ayrı doğrula.
4. Düzenlemede ve hareketi azaltma açıkken suyun görünür kaldığını kontrol et. Arka planda çizim yapılmamalı.

Otomatik sınamalar için proje dizininde npm test, npm run build, node scripts/check-offline.mjs ve npm run test:build çalıştır. Playwright ile Chromium kullanarak node art/span-check.cjs ve node art/garden-showcase.cjs komutlarıyla tanıtım görsellerini oluştur. Yerel önizlemede node art/island-budget.cjs, node art/archipelago-check.cjs ve node art/friends-check.cjs çalıştır. Son iki komutu FLAT ortam değişkenini 1 yaparak tekrarla. Fiziksel iPhone ve Safari kontrolünü ayrıca yap.

## Masalsı sakinler

0.21.0 · 28 Aralık 2026

[Altı oyun modelini gör](https://yasin-kr.github.io/adacik/masalsi-0.21.0.webp) · [Sakinleri dene](https://yasin-kr.github.io/adacik/?deneme=dostlar) · [Filiz’le oyna](https://yasin-kr.github.io/adacik/?deneme=yoldas) · [Dokuz adayı gez](https://yasin-kr.github.io/adacik/?deneme=1)

1. Sakinlerin altısını listede kontrol et. Filiz’i bulup gözlük ve gül rengi kıyafet seç. Kaydettikten sonra uygulamayı yeniden aç ve giysileri doğrula.
2. Yol arkadaşını seç. Örnek 19. bölümün son iki hamlesini tamamla. Arkadaşın bağlı köprülerden geçmesini ve puanın tek kez artmasını kontrol et.
3. Sakinler denemesinde evi aç. 11 tasarımın seçimini, boyayı, çatıyı ve baca dumanını gündüz ve gece incele. Fotoğraf modunda kare, yatay ve dikey çıktıları kontrol et.
4. Bulutköy’de ana adayı ve sekiz yan adayı ayrı büyüt. Son yan adanın temasını değiştir. Bir bitki yerleştir, kaldır, geri al ve sayfayı yenile. Asıl oyun kaydını deneme kaydından ayrı kontrol et.
5. Hareketi azaltmayı aç ve sekmeyi arka plana al. Yeni karelerin durmasını, geri döndüğünde ekranın güncellenmesini doğrula.

Otomatik kontroller için proje klasöründe npm test, npm run build, node scripts/check-offline.mjs ve npm run test:build komutlarını çalıştır. Tarayıcı testlerinde Playwright ile Chromium gerekir. Yerel sunucuyu npm run preview ile aç. Aşağıdaki komutları ikinci terminalden çalıştır.

```sh
node art/island-budget.cjs
node art/archipelago-check.cjs
node art/travel-check.cjs
node art/friends-check.cjs
FLAT=1 node art/friends-check.cjs
GL=1 node art/sakinler-check.cjs
node art/sakinler-check.cjs
```

Üretim derlemesi hazır WebP dosyalarını kullanır. Model veya ışık değişirse Playwright ortamında npm run bake:garden ile arazi, bitki, hareket, ev ve galeri görsellerini yeniden üret. Oyundaki altı 3B modeli tek sayfada incelemek için node art/story-atlas.cjs --proof çalıştır. Statik profil ve mağaza portreleri ayrı çizimlerdir.

301 otomatik test geçti. Yazılımsal Chromium görüntülemesinde 180 dekorlu sahnede gündüz 181.689, gece 184.025 üçgen ölçüldü. HDR, fiziksel cihaz kare süresi, uzun oturumda ısı ve bellek ölçümü bu kontrolün kapsamı dışında.

## İlk deneme

1. **Kritik Noktalar** ekranında **Filiz** kartını aç.
2. **Öncesi** ile 99 bölüm tamamlanmış hâlde ana menüyü incele.
3. **Açılış** sekmesinde **Son hamleden başla** seçeneğini açıp 100. bölümü oyna. Parlayan adaya dokun. Bu işaret ipucu hakkı kullanmaz.
4. Bölüm geçişinin ardından ana menüye dön. Açılış bildirimini ve Benim Dünyam’daki Filiz’i kontrol et.
5. **Sonrası** ile aynı eşiği geçmiş hazır kaydı da açabilirsin.

**Yıldızlar** sekmesinde Sonbahar’ı ara. Hazır kayıt Bahar’da 499 yıldız ve 167. bölümde iki yıldız içerir. O bölümü üç yıldızla bitirince yalnızca bir yıldız eklenir ve Sonbahar açılır. Sonraki dünyalar için de aynı deneme kendi öncülündeki 500 yıldız eşiğini kullanır.

Bölüm kodları, yıldız kodları, kritik noktalar ve yoğun ada denemesi aktif test kaydını değiştirir. Geri dönmek istediğin durumu önce **Kayıtlar** içindeki üç yuvadan birine kaydet. Yuva, ada düzenini, bulmaca ilerlemesini, saati ve deneme makbuzlarını birlikte saklar.

## Canlı bulmaca adaları

1. Geliştirici panelinde `DÜNYA1` ile `DÜNYA10` arasındaki kodlarla ilk bölümleri aç. Bir adayı dört kez döndürüp yolun ve ağacın ilk konuma döndüğünü kontrol et. Sabit bir ada seçtiğinde taş çemberi yerinde kalmalı.
2. Kış’ta mavi yol ile buz bağını, Tropikal’de kaynağı ve lagünü, Volkan’da alttaki kanalı, Ay Işığı’nda aynaları ve Gökyüzü Krallığı’nda taçları kontrol et. Dönüş sırasında süsler bağlantıları gizlememeli. Bahar’da son köprü kurulunca adalar sırayla canlanmalı.
3. Bir özel köprü seçip iki yönde de dene. İpucunu, geri almayı ve azaltılmış hareket ayarını kontrol et. Benim Dünyam’a girip çıkınca ana menüde kişisel adanın kayıtlı açısı korunmalı.
4. Çevrimdışı denemeyi normal derlemede yap. Çevrimiçi açıp kurulum tamamlanınca bir adaya dokun. Bağlantıyı kes, sayfayı yenile ve aynı bölümde kaldığın hamleden devam et.

Kaynak klasöründe temel bağımlılıkları kurduktan sonra aşağıdaki komutlarla kontrolleri tekrarlayabilirsin. WebP görselleri arşivde hazırdır.

```sh
npm test
npm run build
node scripts/check-offline.mjs
npm install --prefix art
node art/world-check.cjs
node art/spring-check.cjs
node art/canli-sheet.cjs
npm install --no-save playwright
npx playwright install chromium
node art/canli-ui.cjs
```

`art/canli-ui.cjs` geçici bir yerel sunucuda 390 × 844 ve 320 × 568 boyutlarında çalışır. Kurulu tarayıcıyı kullanmak için `CHROMIUM` değişkenini çalıştırılabilir dosyanın yoluna ayarla. Fiziksel telefonlarda hızlı art arda dönüşleri, ekran kilidinden dönüşü, ısınmayı ve pil kullanımını ayrıca kontrol et.

## Telefonda erişim

Sana özel test bağlantısını aynı hesapla Safari’de aç. Panel, çevrimiçi oyundan ayrı bir kayıt alanı kullanır. Test sürümünü herkese açık oyun dizinine koyma. Ürünleri incelerken asıl oyun yerine bu özel bağlantıda olduğunu üstteki test başlığından kontrol edebilirsin.

## Çevrimdışı tek dosya

```sh
npm run test:build -- --offline
```

Oluşan `dev-dist/adacik-test.html` dosyasına görseller, font, ses, müzik, 10.000 bulmaca, oyun ve denetimler gömülür. İnternet gerekmez. Dosyayı JavaScript ve yerel depolamaya izin veren bir tarayıcıda aç. Bazı mobil dosya önizleyicileri, özellikle iOS Dosyalar, kodu çalıştırmayabilir. Bu durumda özel test bağlantısını kullan. Dosyayı yalnızca test edecek kişilerle paylaş.

Çevrimdışı dosya ve özel test adresi farklı tarayıcı depoları kullanabilir. Birinden diğerine geçerken kayıtlar kendiliğinden taşınmaz. Tarayıcı verilerini silmek deneme kayıtlarını da siler.

## Kodlar

Sağ üstteki ayar düğmesinden örneklere dokunabilir veya paneldeki kutuya bir kod yazabilirsin. Türkçe ve Latin harfleri, büyük ve küçük yazım kabul edilir.

| Kod | Sonuç |
| --- | --- |
| `B99`, `B10000` | 1 ile 10.000 arasında bir bölüme gider. Önceki bölümleri tamamlanmış sayar. |
| `DÜNYA8` | Volkan’ın ilk bölümü olan 7.001’i ve kural açıklamasını açar. 1 ile 10 arasındaki her dünya kullanılabilir. |
| `Y499` | 0 ile 30.000 arasında toplam yıldız belirler. Hazır puanlar dünya sırasına göre dağıtılır. |
| `SONHAMLE` | Güncel bölümü yeniden kurar ve hedefe bir hamle kalana kadar çözer. |
| `FİLİZ`, `FİNAL` | 100. veya 10.000. bölümün son hamlesini hazırlar. |
| `TÜMAÇ` | Tüm ana bölümleri üç yıldızla tamamlar. Satın alımlar ayrıca denenir. |
| `İPUCU10` | Ek ipucu bakiyesini 10 yapar. 0 ile 999 arasında sayı kabul edilir. |
| `GÜN1` | Test saatini bir gün ileri alır. 365 güne kadar uygulanabilir. |
| `ADA`, `ÇARŞI` | Benim Dünyam veya Bulut Çarşısı’nı açar. Kilitliyse uygun bir deneme kaydı kurar. |
| `EV`, `TEST`, `YARDIM` | Ana menüyü, otomatik denetimleri veya kod listesini açar. |
| `SIFIRLA` | Onaydan sonra aktif test kaydını, test ayarlarını ve makbuzları temizler. Üç kayıt yuvasını korur. |

## Diğer araçlar

- **Kritik Noktalar** bölüm ve özellik kilitlerini, dünya geçişlerini, yıldızlı dekorları, ada büyütmeyi, ustalık ödüllerini, uygun köprüleri, seri hedeflerini, arkadaşlığı ve haftalık etkinliği içerir. Arama seçilen sekme içinde çalışır. Büyük listeler parça parça gösterilir.
- **Satın alma** ekranında 200 bölümlük kaydı kur. Başarılı ödeme sonucunu seç. Atlas’ı 50 TL’ye aldığında 70 TL’lik setin kalan fiyatı 20 TL olur. Deneme makbuzları bölüm değişiminden sonra da saklanır. Geri yükleme yalnızca kalıcı ürünleri getirir. Aynı makbuzu test etmek için aynı ipucu paketini bir kez başarıyla al ve sonra yinelenen makbuz seçeneğini kullan.
- **Ödüllü reklam** denemesinde başarı, iptal, hata ve aynı makbuz seçenekleri bulunur. Beş başarılı denemeden sonra günlük hakkı ve ertesi gün yenilenmesini kontrol et. Çarşıdaki işlemler de aynı seçimleri kullanır.
- **Zaman** aracında saat, gün, hafta, pazar 23.59, haftanın dört farklı görev durumu ve 29 günlük seri denenebilir. Haftalık örnekler görev kaydını baştan kurar. Türkiye saati kullanılır. Cihaz saati değişmez.
- **Test ayarları** yerel podyum, beğeni, oy ve dekor envanteri denemelerini içerir. Keşfet ekranında yerel örnekler kullanılır. Gönderiler ve oylar başka oyunculara iletilmez.
- **Performans** görünür sekmedeki tarayıcı yenileme örneklerini toplar. Ortalama, en düşük değer, ekran boyutu, piksel oranı, kayıt boyutu ve dekor sayısı görülebilir. Yoğun ada örneği sekiz yan ada ve 400’den fazla dekor içerir. İlk açılışın etkisini ayırmak için ada yüklendikten sonra ölçümü sıfırla. FPS göstergesi grafik işlemcisinin her çizimini ölçmez. Düşük donanımlı gerçek telefonlarda dokunma, ses ve ısınma ayrıca incelenmeli.

## Otomatik Test Merkezi

**Tümünü çalıştır** veya bir satıra dokun. Denetimler geçici bellekte çalışır. Bir test başarısız olursa beklenti, gerçek sonuç, ilgili bölüm ve tekrar çalıştırma seçenekleri görünür. Raporu kopyalama izni yoksa metin alanından seçebilirsin. Rapor tarih, tarayıcı bilgisi, süre ve denetim sonucunu içerir.

| Denetim | Kontrol edilen davranış |
| --- | --- |
| Satın alma | Atlas ve set farkı, hata ve iptal, yinelenen makbuz, ipucu, geri yükleme, reklam sınırı |
| 10.000 bölüm | Gerçek bölüm verilerinde ipucu ve döndürme işlevleriyle her bulmacayı hedef hamlede çözme |
| Dünya kilitleri | Özellik eşiklerinden önce ve sonra erişim, önceki dünyanın yıldız şartı |
| Ödüller ve başarımlar | Ustalık dekoru, tekrar puanı, ücretsiz geri almayla hamle iadesi |
| Kayıt ve geri yükleme | Yedeği ayrı belleğe yükleme ve kaydedilen son hamleden çözüm |
| Günlük görevler | Üç görev, 5/7 ve 7/7 ödülleri, yeni haftaya geçiş |

Tarayıcı destekliyorsa denetimler ayrı bir Web Worker içinde yürür. Diğer tarayıcılarda bulmacalar küçük gruplara ayrılır. Denetimler oyun mantığını doğrular. Gerçek reklam ağı, mağaza tahsilatı, sunucu doğrulaması ve gerçek kullanıcılar arasındaki yarışma bu kapsamın dışındadır.

## Derleme ve sınırlar

`npm run test:build` yalnızca `dev-dist/` üretir. `npm run build` normal `dist/` çıktısını üretir. Panel geliştirme girişinden yüklenir. Servis çalışanı, bulut yedekleme ve dış servis erişimi test derlemesinde kapatılır. Tarayıcıda yalnızca `adacik-lab-v1:` önekli test anahtarları kullanılır. `node --test tests/dev-panel.test.mjs` komutu kayıt ayrımını, kritik geçişleri, puanları, yerel oy ve reklam simülasyonunu, yoğun ada kaydını ve altı denetim grubunu doğrular.
