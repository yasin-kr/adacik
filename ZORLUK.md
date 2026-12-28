# Adacık · Bulmacalar ve zorluk

Her dünya kendi 1. bölümünde yeni kuralını tanıtır. Oyuncu tüm yolları karşılıklı bağlar, dünyanın özel koşulunu yerine getirir ve bunu dilediği sürede yapabilir. Her dünyada 10 bölge, her bölgede 100 bulmaca vardır. Oyunda görünen bölüm numarası her dünyada yeniden 1'den başlar. Testlerde kullanılan kimlikler ise 1 ile 10.000 arasındadır.

## Dünyalara göre kurallar

| İlk kimlik | Dünya | Nasıl oynanır? | Adanın görünümü |
| ---: | --- | --- | --- |
| 1 | Bahar | Her dokunuş adayı saat yönünde 90° çevirir. Açıkta kalan yol veya kopuk ada kalmamalı. | Yeşeren çayır ve meşe |
| 1.001 | Sonbahar | Taş çemberli ada sabit kalır. Yolları komşularından getir. | Turuncu ağaç ve dökülen yapraklar |
| 2.001 | Kış | Aynı renk buz bağı olan adalar birlikte döner ve tek hamle sayılır. İleride üç ayrı çift bir arada bulunabilir. | Karlı çam, buz sarkıtları ve mavi taşlar |
| 3.001 | Sakura | İlk köprü tomurcuğu açar. Köprü bozulsa da çiçek açık kalır. Bazı çiftlerde önce birini açman gerekir. | Pembe kiraz çiçekleri ve taç yaprakları |
| 4.001 | Çöl | Her çiftin iki okunu kendi geçitlerine yönelt. Ok kayarsa kum yolu da kapanır. | Kum ve çiçekli kaktüs |
| 5.001 | Tropikal | Şelaleden lagüne kesintisiz bir köprü yolu kur ve akıntı oklarını doğru yöne çevir. İleride iki lagünü birden doldur. | Palmiye ve kenardan dökülen su |
| 6.001 | Büyülü Orman | Bir adadaki iki viraj birbirine bağlanmaz. Ateşböcekleri kaynaktan tüm adalara ve her virajın iki ayrı koluna ulaşmalı. | Işıltılı, benekli mantarlar |
| 7.001 | Volkan | Yüzeydeki yollar ve alttaki lav kanalı aynı dokunuşla döner. Lavın soğutma havuzuna ulaşmasını da sağla. | Koyu kaya ve kızıl krater |
| 8.001 | Ay Işığı | Aynaları doğru açıya getirerek Ay'dan çıkan ışığı kristale yönelt. İleri bölümlerde iki kristali aydınlat. | Gece mavisi zemin ve kristaller |
| 9.001 | Gökyüzü Krallığı | Taçlı adayı döndürünce çevresindeki dört ada yönünü koruyarak yer değiştirir. İki taçlı bulmacalarda yörüngeler bağımsızdır. | Bulutlar ve altın gövdeli yıldızlı ağaç |

[On temayı aynı ada üzerinde gör](https://yasin-kr.github.io/adacik/canli-0.20.0.webp). Süsler her adada farklı konumlanabilir. Örneğin bir palmiye yanından dökülen su, minik krater ve kristal kümeleri manzaranın parçasıdır. Bulmacayı çözerken yön oklarını, bağlantı uçlarını ve kural simgelerini takip et.

İlerleyen bölgelerde taş çember ve buz bağı gibi önceki kurallar geri gelebilir. Aynı anda en fazla üç farklı kural kullanılır. Yol arkadaşı yalnızca tamamlanmış fiziksel köprülerden geçer. Kum geçitleri, ışınlar ve lav kanalları yürüyüş rotasına katılmaz.

## 10.000. bölümün finali

Gökyüzü Krallığı’nın 1.000. bölümü ilk kez tamamlandığında, kazanılan yıldız sayısına bakılmadan hikâye finali açılır. Dokuz dünyanın adaları sarayın etrafında belirir ve altın ejderha uçar. Hareket azaltma tercihi açıksa doğrudan son kare gösterilir. Devam et düğmesi ilk andan itibaren kullanılabilir.

Bu sahne evcil hayvan envanterine ödül eklemez. Efsanevi ejderha görünümü için 30.000 yıldız gerekir. Adacık Efsanesi başarımının koşulları ve kutlaması ayrıca korunur. `tests/finale.test.mjs` ilk bitiriş, tekrar oynama, bir yıldızla bitirme ve sahne içeriğini denetler.

## Bir dünyadaki 1.000 bölüm

| Bölümler | Çok kolay | Kolay | Normal | Zor | Çok zor |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1–100 | 25 | 40 | 25 | 8 | 2 |
| 101–200 | 15 | 35 | 35 | 12 | 3 |
| 201–300 | 12 | 30 | 40 | 15 | 3 |
| 301–400 | 10 | 27 | 42 | 17 | 4 |
| 401–500 | 9 | 25 | 42 | 20 | 4 |
| 501–600 | 8 | 23 | 42 | 22 | 5 |
| 601–700 | 7 | 21 | 42 | 24 | 6 |
| 701–800 | 6 | 19 | 42 | 26 | 7 |
| 801–900 | 5 | 16 | 44 | 27 | 8 |
| 901–1.000 | 3 | 14 | 46 | 29 | 8 |
| **Toplam** | **100** | **250** | **400** | **200** | **50** |

İlk 10 bulmaca çok kolay, 11–20 kolay sınıfındadır. Her 10. bölümde üç yıldızla ustalık puanı kazanılır. Her 50. ve 100. bölüm çok zor sınıfındadır. 1.000. bölüm dünya finalidir. Kısa bulmacalar zor bölümlerin arasına dağılır.

Bölüm üreticisi ada sayısını, dallanmayı, dönüşleri, bağımsız yolları ve birlikte çalışan kuralları değiştirir. Zor finallerin bir kısmında komşu yollara bakmak tek başına yetmez. Oyuncunun hangi bağlantının bir ada grubunu dışarıda bırakacağını düşünmesi gerekir.

| 10.000 bölümde ölçülen değer | Çok kolay | Kolay | Normal | Zor | Çok zor |
| --- | ---: | ---: | ---: | ---: | ---: |
| Ortalama ada sayısı | 8,8 | 9,6 | 10,8 | 11,8 | 14,2 |
| Ortalama hedef hamle | 10,7 | 12,5 | 14,8 | 17,6 | 23,4 |

Sınıflar tasarım hedefidir. Oyuncuların gerçek çözüm süreleri ve zorlandıkları bölümler için ayrıca oynanış testi gerekir.

## Hamle ve yıldızlar

- Her denemede bir ücretsiz geri alma ve üç ücretsiz ipucu vardır. Yeniden başlatma ücretsiz ve sınırsızdır.
- 25. hamleyi geri almak sayacı 24'e döndürür. Uygunsa üç yıldız geri gelir. Birlikte dönen adalar, çiçeğin açılma durumu ve önceki yıldız hesabı tek seferde geri yüklenir.
- İpucu, adayı doğru yöne getirmek için gereken dokunuşları sayar. Buzla bağlı eşine dokunmak da sayacı ilerletir. Yıldız ve ustalık ödülü etkilenmez.
- Hedefte üç yıldız kazanılır. İki yıldız sınırı, hedefe yüzde 25'in yukarı yuvarlanmış değeri ile ilk boşa dönüşün tam tur maliyetinden büyük olanı eklenerek bulunur. Örneğin hedef 8 iken düz yolu fazladan çevirmek 10'a kadar, köşeyi fazladan çevirmek 12'ye kadar iki yıldıza izin verir. Sınır aşılırsa bir yıldız kazanılır.
- En iyi sonuçlar korunur. Sonraki dünya, bir önceki dünyadaki 500 yıldızla açılır.

## Kayıt ve mobil performans

- Tamamlanmış bölümlerin yıldızları, ustalık puanları ve kişisel ilerleme korunur. Eski sürümden kalan ilk 10 Bahar taslağı aynı düzenle devam eder. Kimliği 11 ve üzerindeki eski taslaklar yeni düzenle aynı bölümün başından açılır. Ekranda yenilenme bildirimi görünür. Yeni sürümdeki taslakların tümü normal şekilde devam eder.
- Yeni denemeler, açık tomurcukları ve ek geri alma haklarına karşılık gelen geçmişi kaydeder. En çok 64 ek hamle tutulur. Ücretli veya kazanılmış hak yalnızca geçerli bir geri almada düşer.
- Bölümler çevrimdışı oluşturulur. İstemci 80.012 baytlık tek katalogdan istenen düzeni okur. Taçlı çiftlerin 148'inde beşinci sütun gerektiğinde oluşturulur. Kalan tahtalar 4 × 4 içine sığar.
- Tüm katalog 105.553 fiziksel köprü içerir. Başarım sayacı, her bölümün tam düzenini oluşturmadan kayıttaki köprü sayısını okur. Eski akarsu görünümleri yeni bölümlerde kullanılmaz. Tropikal akış, seçilen köprü görünümünden bağımsızdır.

## Doğrulama

`npm run generate` kataloğu yeniden üretir. Aynı kaynaklar aynı baytları vermelidir. `npm test` içinde aşağıdaki kontroller çalışır.

- `tests/catalog.test.mjs` tüm fiziksel çözümleri, kum geçitlerinden doğabilecek ek çözümleri, her taç konumunu ve bağımsız virajların tüm yönlerini sınar. Birleşik hamle maliyetinden en az dönüş sayısını hesaplar. Aynı düzenin döndürülmüş ya da aynalanmış kopyalarını ve mobil dokunma alanlarını denetler.
- `tests/mechanics.test.mjs` her bölgenin dağılımını, kuralları, geri almayı, eski kayıtları, deneme sırasında tekrar yüklemeyi ve 10.000 bölümde hedef dışı dokunuşlardan sonra çözüme dönmeyi denetler.
- `tests/journey.test.mjs` oyunla aynı hamle işlevleriyle tüm bölümleri sırayla tamamlar. Her 100 bölümde kayıt yeniden açılır. Beklenen sonuç 30.000 yıldız, 1.000 ustalık puanı ve dokuz yeni dünyadır.
