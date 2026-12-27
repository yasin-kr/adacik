# Bulut Çarşısı

15 farklı bölüm tamamlanınca ana menüde çarşı açılır. Sağ üstteki ampul, bölümler arasında taşınabilen ipuçlarını gösterir. Günün seçkisi Türkiye saatiyle gece yarısında değişir. Diğer ürünler yerinde kalır.

### Yayın durumu

GitHub Pages sürümünde gerçek tahsilat kapalıdır. TL tutarları deneme fiyatlarıdır. Ürünleri adanda veya uygun ürünleri örnek bulmacada ücretsiz deneyebilirsin. Test sürümündeki alımlar ve makbuzlar oyuncunun asıl kaydına taşınmaz. Gerçek satışa geçmeden önce mağaza ürünleri tanımlanmalı, yerel fiyat gösterimi ve sunucu tarafında makbuz doğrulaması tamamlanmalıdır.

## Katalog

| Bölüm sayısı | İçerik | Örnek fiyat |
| --- | --- | --- |
| 15 | 5, 10 veya 30 ipucu | 15, 25 veya 55 TL |
| 15 | 10 dekor, üç temalı paket, 10 özel köprü | Tek dekor 15, üçlü set 35, köprü 30 TL |
| 30 | Adacık Plus ile Puslu şato, Yıldız balonu, Ay ışığı kuyusu ve Ay Işığı Köprüsü | Tek ödeme 65 TL |
| 125 | Balkabağı evi ve yedi parçalık Gül bahçesi seti | Ev 40, set 30, ikisi 60 TL |
| 150 | Fındık, Atlas ve Ayaz | Sade 50, giyimli 70, yalnız stil 25, tek parça 15 TL |
| 200 | Ay Kedisi, Yıldız Baykuşu, Minik Gökyüzü Ejderhası, Tekboynuz, Gökyüzü Balinası | Sade 40, aksesuarlı 60, üç aksesuar 25, tek aksesuar 10 TL |

- Fındık’ın Gök kütüphanesi, Atlas’ın Ufuk gezgini ve Ayaz’ın Kutup rüzgârı stilleri farklı parçaları birleştirir. Tüm sakinler aynı kıyafeti eş zamanlı kullanabilir. Kazanılan başarım kıyafetleri ve Kiraz satılmaz.
- Sade karakterin set yükseltmesi 20 TL tutar. Eksik parçaların payı kadar ücret kalır. Örneğin Atlas ve gözlük zaten oyuncudaysa yalnızca çanta için yükseltme bedeli 10 TL olur. Önceki kayıtlardaki köprüler, kıyafetler ve etkinlikle kazanılan hayvan aksesuarları da hesaba katılır.
- Kedi veya köpek seçimi ücretsiz kalır. Hayvan aksesuarları tüm dostlara uyar. 30.000 yıldızlık efsanevi görünüm satış dışıdır. Minik ejderha ayrı bir dosttur.
- Özel ev için başka bir dünya açma şartı yoktur. Dünya evleri normal ilerlemeyle açılır. Setin çatı, kapı, panjur, bahçe, cephe, baca ve ışık parçaları açılmış tüm evlerde kullanılabilir.
- Kalıcı dekorlar Benim Dünyam’da Ödüller altında bulunur. Tekrar tekrar yerleştirilebilirler. Bulmaca ve her yan adanın köprüsü bağımsız seçilir. Yan adası olmayan oyuncuya geçici bir örnek ada gösterilir.

## Video ve ses

İpucu veya Dekor Işıltısı için günlük toplam beş tamamlanmış video hakkı vardır. İptal ve hata hak eksiltmez. İpucu videosu bir ipucu ekler. Ustalıkla açılan 100 modelden birinin ışıltısını seçersen aynı modelin bütün kopyaları kalıcı olarak parıldar. İki ödül tek izlemeyle birlikte verilmez. Günlük seri kurtarma bu sınırdan bağımsızdır. Üç yıldız serisi için tanıtım teklifi kapalıdır. Web’de reklam servisi bağlı değilse dokuz saniyelik oyun tanıtımı oynar. Sekme gizlendiğinde sayaç durur.

Atlıkarınca, su, değirmen ve bazı diğer dekorlar ses çıkarır. Yakınlaştırma ve yön değiştikçe öndeki ses güçlenir. Aynı anda en fazla iki ses ailesi duyulur. Arayüz kapandığında sesler bırakılır. Efekt ses düzeyi ve sessiz mod geçerlidir. Görüntüde en fazla beş dekor için toplam 30 ışık noktası işlenir. Azaltılmış hareket tercihi ışıltı animasyonunu kapatır.

## Uygulama ve doğrulama

- `src/routes/commerce.js` fiyat, erişim, kalıcı haklar, ipucu tüketim makbuzları ve günlük video sınırını yönetir. `buy`, `restore` ve `watch` sağlayıcıları test derlemesinde canlandırılır. Mağaza geri yüklemesi daha önce kullanılmış ipuçlarını yeniden vermez.
- `adacik-commerce-v1` yerel satın alma kayıtlarını ve günlük video geçmişini tutar. Satın alma makbuzları yedeğe eklenmez. `adacik-glow-v1` kalıcı ışıltıların ayrı kimlik listesidir.
- `node --test tests/commerce.test.mjs tests/miniature.test.mjs` komutuyla fiyatlama, yetkiler, tekrar işlem, iptaller, geri yükleme, gece yarısı, kalıcı efekt, yakınlık sesi ve model bütçesi denetlenir.
- Yayın öncesinde gerçek cihazlarda makbuz geri yükleme, çevrimdışı davranış, telefon görüşmesinden dönüş, ses karışımı ve dolu dokuz adanın kare süreleri ayrıca ölçülmelidir.
