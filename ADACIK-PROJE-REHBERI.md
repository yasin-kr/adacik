# Adacık · Proje rehberi ve geliştirme günlüğü

**0.5.0 · 20 Aralık 2026**
[Adacık'ı oyna](https://yasin-kr.github.io/adacik/) · [GitHub](https://github.com/yasin-kr/adacik) · [Kaynak arşivi](ADACIK-v0.5.0.zip)

Adacık tek elle oynanan kısa bir ada bulmacası. Her turda taş yolları ya da dereleri birbirine bağlayarak küçük bir dünya kurarsın. Giriş, sunucu, reklam veya analitik gerekmez. İlerleme aynı tarayıcı ve cihazda saklanır.

## 1. Görsel yön

Ana ekranda mavi gökyüzü, iki yapraklı koyu yeşil başlık, tek bir havada asılı ada ve yeşil oyun düğmesi var. İlk çizimdeki açık renkli kayalıklar, çim kenarları, dallı ağaç, taş döşeme, açık renk direkler ve bal rengi köprü yeni modellerle oluşturuldu. Oyun ekranı taş yolu ve bağlantıları rahatça okuyacak biçimde sadeleştirildi. İlk hamlede ışıklı kenar ve kıvrımlı ok yön gösterir.

## 2. Oynanış

- Her ada, kuzey/doğu/güney/batı bağlantıları taşıyan bir modeldir.
- Dokunma 90° saat yönünde dönüş sağlar. İki komşu uç karşılıklıysa köprü veya akarsu oluşur.
- Tüm açık uçların eşleşmesi ve tüm adaların tek bir bağlı ağ oluşturması gerekir.
- 10 bölüm sıralı açılır. Her tema iki bölüm içerir. Su bölümlerinde su kanalları aynı bağlantı kurallarıyla çalışır.
- Her denemede üç ipucu kullanılabilir. İpucu, hedef yönelimden farklı bir adayı işaretler. Birden fazla döndürme gerekebilir.
- İpucusuz ve referans çözümden en fazla iki hamle fazlasıyla bitiren üç yıldız alır. Diğer çözümlerde en fazla bir ipucuyla iki yıldız, iki veya üç ipucuyla bir yıldız kazanılır. Referans çözümü tüm olası çözümler arasındaki matematiksel optimum olarak iddia edilmez.
- Tamamlanmış bölümler koleksiyona girer, tekrar oynanabilir. En iyi hamle ve en iyi yıldız ayrı saklanır.
- Son oynanan yarım bölüm, hamle ve kullanılan ipuçları yerel depolamaya yazılır. Geri al geçmişi yalnızca açık oturum boyunca saklanır.

## 3. Neler değişti?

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
- [x] Ses ve titreşim ayrı ayrı kaydedilir. Ana menü ve oyun ekranının sağ üstündeki telefon simgesi uygun dokunmatik cihazlarda görünür. Hareketi azaltma açıkken ilk kullanımda titreşim kapalıdır ve kısa sesler kullanılır.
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
| src/main.jsx | React ekranları, dokunma alanları, ses, kayıt ve geçişler |
| src/feedback.js ve src/sounds.js | Ses motoru, hareket eşleştirmesi, titreşim ve efekt aralıkları |
| art/bake-audio.mjs, art/turn-sound.mjs, art/wood-sound.mjs | Seslerin üretimi ve paketlenmesi |
| public/adacik-foley-01.mp3 | 24 kHz mono, altı özgün efekt içeren tek dosya |
| src/levels.js | Bölümler, yönler, bağlantı ve çözüm kontrolü |
| src/paint.js | Taş yol, su, kapılar, taşlar ve çok açılı bitkiler |
| src/terrain.js ve src/rocks.json | Dönen kaya geometrisi, ışık ve çim dokusu |
| src/motion.js | Dönüş hızı, yükseklik ve bağlantı zamanlaması |
| src/bridge.js | Tahtalar, köprü uçları, su kanalı ve ışık |
| src/layout.js | Görünüm ölçüleri, bağlantı yönleri ve piksel bütçesi |
| src/scene.js | Görsel yükleme, dönüş, çizim önbelleği ve yaşam döngüsü |
| src/spring.js, src/blossom.js ve src/spring-animals.js | Bahar geçişi, çiçekler, kuş ve tavşan hareketleri |
| public/meadow0.webp, public/meadow5.webp ve public/crownbud.webp | Bahar başlangıcındaki çayırlar ve ağaç açıları |
| src/celebrate.js | Diğer dört temanın bitiş hareketleri |
| src/style.css | Mobil düzen, yatay ekran ve güvenli ekran kenarları |
| art/ | Blender model üreticileri, görsel paketleme ve çizim denemeleri |
| public/ | WebP katmanlar, Nunito ve OFL lisansı, PWA manifesti ve simgeleri |
| scripts/ | Statik üretim, yerel sunucu, önbellek ve çevrimdışı test |
| tests/ | Otomatik mantık, hedef alanı ve geometri testleri |
| docs/ | Bu arşivdeki dağıtıma hazır derleme |

## 5. Kontrol sonuçları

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

Öncelikle Bahar geçişini telefonda iki yönde kontrol et. İlk Köprü'de sol üst adaya üç kez, ardından sağ alt adaya bir kez dokununca tavşan dikey köprüyü kullanır. Yeniden oyna ile sağ alttan başla, sonra sol üst adayı üç kez döndür. Bu kez tavşan yatay köprüyü kullanmalı. Yeşil Vadi'de başka bir köprü en son kurulduğunda da aynı davranışı ve ekran yönü değişimini doğrula.

1. iPhone Safari ve Android Chrome üzerinde hoparlör, kulaklık, sessiz mod ve arka plandan dönüşü dene. Titreşimi açık ve kapalı test et. İlk bölümde sol üst adaya üç defa dokun, köprü kurulduktan sonra geri al. Android'de son tahtanın titreşimini, iPhone'da dokunma anını kontrol et. Ana ekrana ekleme, uçak modunda ikinci açılış ve dikey/yatay geçişleri de dene.
2. Orta ve düşük donanımda özellikle 10. bölümde hızlı arka arkaya hamlelerde kare süresi, giriş gecikmesi, bellek ve pil tüketimini ölç. Fiziksel cihaz ölçümü henüz yapılmadı.
3. Yüksek kontrast ve ekran okuyucu ile yön bilgisini iyileştir. Gerçek kullanıcılarla ilk bölümün anlaşılırlığını dene.
4. Yeni bölümler, günlük bulmaca, çözülmüş dünya önizlemeleri ve özgün ortam seslerini değerlendir.
5. PWA testlerinden sonra mağaza gereksinimlerine göre Android ve iOS paketleme, imzalama ve fiziksel cihaz denemeleri planla. APK veya IPA üretilmedi.

## 7. Çalıştırma ve yayın

Arşivdeki `adacik/` klasöründe Node.js 24 ile çalıştırılır.

```sh
npm install
npm test
npm run build
node scripts/check-offline.mjs
npm run preview
```

`npm run dev` bir kez derler ve yerel sunucu açar. Değişiklikten sonra yeniden çalıştır. GitHub Pages kaynağı `main` dalının köküdür. `dist/` içindeki dosyaları dizin yapısını değiştirmeden köke kopyala. `.nojekyll` dosyasını koru. README, proje rehberi ve güncel kaynak arşivini aynı sürümle güncelle. Eski dosyaları silmeden önce açık sekmeleri ve önceki sürüme dönüş ihtiyacını dikkate al.

### Sesleri isteğe bağlı yeniden üretme

MP3 arşivde hazırdır. Ses modellerini değiştirirsen `libmp3lame` içeren FFmpeg ile `npm run bake:audio`, `npm test`, ardından `npm run build` çalıştır. Efekt başlangıçlarını `src/sounds.js` belirler. Dosya adını değiştirirsen eski sürümü de kullanan sekmeleri dikkate al.

### Modelleri isteğe bağlı yeniden üretme

Hazır WebP dosyalarıyla oynamak için Blender gerekmez. Model üretiminde Blender 4.3 ve Node.js kullanıldı. Aşağıdaki komutlar Linux veya macOS üzerinde proje kökünde çalışır.

```sh
npm install --prefix art
blender -b -t 3 --factory-startup -P art/islands.py
blender -b -t 3 --factory-startup -P art/ground.py
blender -b -t 3 --factory-startup -P art/trees.py -- hero 0 1 2 3 4
blender -b -t 3 --factory-startup -P art/bridges.py -- hero x y
npm run bake --prefix art
node art/check.cjs
node art/exercise.cjs
node art/spring-check.cjs
node art/bench.cjs
npm run build
```
