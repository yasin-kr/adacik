# Adacık · Proje rehberi ve geliştirme günlüğü

**0.2.0 · 20 Aralık 2026**
[Adacık'ı oyna](https://yasin-kr.github.io/adacik/) · [GitHub](https://github.com/yasin-kr/adacik) · [Kaynak arşivi](ADACIK-v0.2.0.zip)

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

### 0.2.0 · Görsel kalite ve mobil çizim

- [x] Blender'da 3B ada, ağaç ve köprü modelleri. Bahar, Sonbahar, Kış, Çöl ve Sakura için ayrı çim, bitki ve taş görselleri.
- [x] Ana ekran, uygulama simgeleri, bulutlar, çevrimdışı Türkçe Nunito yazı tipi, bölüm ve koleksiyon önizlemeleri yenilendi.
- [x] Gerçek zamanlı WebGL sahnesinin yerine sabit açılardan önceden işlenmiş modeller ve Canvas 2D kullanıldı. Adanın kaya gövdesi sabit kalır. Yol, bitkiler, küçük taşlar ve köprü yuvaları aynı düzlemde birlikte döner.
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
| src/levels.js | Bölümler, yönler, bağlantı ve çözüm kontrolü |
| src/paint.js | Ada üstü taş yol, su, kapılar, bitkiler ve köprüler |
| src/layout.js | Görünüm ölçüleri, bağlantı yönleri ve piksel bütçesi |
| src/scene.js | Görsel yükleme, dönüş, çizim önbelleği ve yaşam döngüsü |
| src/celebrate.js | Bitiş hareketleri |
| src/style.css | Mobil düzen, yatay ekran ve güvenli ekran kenarları |
| art/ | Blender model üreticileri, görsel paketleme ve 40 durumun çizim denemesi |
| public/ | WebP katmanlar, Nunito ve OFL lisansı, PWA manifesti ve simgeleri |
| scripts/ | Statik üretim, yerel sunucu, önbellek ve çevrimdışı test |
| tests/ | Otomatik mantık, hedef alanı ve geometri testleri |
| docs/ | Bu arşivdeki dağıtıma hazır derleme |

## 5. Kontrol sonuçları

- [x] 16 otomatik test geçti. Bunlar 10 bölümün çözülebilirliğini, ipuçlarını, döndürmeyi, bağlantı uçlarını, 6 farklı alan ölçüsündeki dokunma hedeflerini ve piksel sınırını kapsar.
- [x] 10 bölümde başlangıç, dönüş, birleşmiş durum ve kutlama için 40 Canvas çizimi üretildi. Beklenen animasyon durumu doğrulandı.
- [x] 464540d dağıtımını GitHub Pages üzerinde denedik. İkinci bölüm önceki sürümdeki tek hamlelik kayıttan açıldı ve 8 hamlede tamamlandı. İlk bölüm 4 hamlede bitti. İki bölüm de üçer yıldız verdi. Yeniden başlama, ipucu ve geri alma kontrol edildi. Sonraki görsel düzeltmede bitki gölgelerini adanın yüzeyiyle sınırladık ve başlık harflerini biraz açtık.
- [x] Üretim derlemesi ve çevrimdışı kurulum simülasyonu geçti. Önceki Adacık önbelleği temizlenirken aynı alan adındaki diğer uygulamaların kayıtlarının korunduğu kontrol edildi.
- [x] HTML, JS, CSS, font, lisans, görseller, manifest ve önbellek kodu toplamı 591.549 bayt. Önceki karşılık gelen dosyalar 757.148 bayttı. Yaklaşık %22 azalma. Bu hesap ZIP, proje belgeleri ve geçmiş sürümden kalmış kullanılmayan dosyaları dışarıda bırakır. İlk açılışta ağdan aktarılan sıkıştırılmış veri miktarı farklı olabilir.

## 6. Sıradaki işler

1. iPhone Safari ve Android Chrome üzerinde ilk açılış, ses, kaydı geri yükleme, ana ekrana ekleme, uçak modunda ikinci açılış ve dikey/yatay geçişleri dene.
2. Orta ve düşük donanımda özellikle 10. bölümde hızlı arka arkaya hamlelerde kare süresi, giriş gecikmesi, bellek ve pil tüketimini ölç. Fiziksel cihaz ölçümü henüz yapılmadı.
3. Yüksek kontrast ve ekran okuyucu ile yön bilgisini iyileştir. Gerçek kullanıcılarla ilk bölümün anlaşılırlığını dene.
4. Yeni bölümler, günlük bulmaca, çözülmüş dünya önizlemeleri, dokunsal geri bildirim ve özgün ortam seslerini değerlendir.
5. PWA testlerinden sonra mağaza gereksinimlerine göre Android ve iOS paketleme, imzalama ve fiziksel cihaz denemeleri planla. APK veya IPA üretilmedi.

## 7. Çalıştırma ve yayın

Arşivdeki `adacik/` klasöründe Node.js ile çalıştırılır.

```sh
npm install
npm test
npm run build
node scripts/check-offline.mjs
npm run preview
```

`npm run dev` bir kez derler ve yerel sunucu açar. Değişiklikten sonra yeniden çalıştır. GitHub Pages kaynağı `main` dalının köküdür. `dist/` içindeki dosyaları dizin yapısını değiştirmeden köke kopyala. `.nojekyll` dosyasını koru. README, proje rehberi ve güncel kaynak arşivini aynı sürümle güncelle. Eski dosyaları silmeden önce açık sekmeleri ve önceki sürüme dönüş ihtiyacını dikkate al.

### Modelleri isteğe bağlı yeniden üretme

Hazır WebP dosyalarıyla oynamak için Blender gerekmez. Model üretiminde Blender 4.3 ve Node.js kullanıldı. Aşağıdaki komutlar Linux veya macOS üzerinde proje kökünde çalışır.

```sh
npm install --prefix art
blender -b -t 3 --factory-startup -P art/islands.py
blender -b -t 3 --factory-startup -P art/trees.py -- hero 0 1 2 3 4
blender -b -t 3 --factory-startup -P art/bridges.py -- hero x y
npm run bake --prefix art
node art/check.cjs
npm run build
```
