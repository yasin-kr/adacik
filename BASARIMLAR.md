# Adacık · Başarımlar ve ödüller

**0.16.0 · 22 Aralık 2026**

[Oyuna gir](https://yasin-kr.github.io/adacik/) · [Köprüler](https://yasin-kr.github.io/adacik/?deneme=kopruler) · [Ustalık](https://yasin-kr.github.io/adacik/?deneme=ustalik) · [Seri rozetleri](https://yasin-kr.github.io/adacik/?deneme=istikrar) · [Saray adası](https://yasin-kr.github.io/adacik/?deneme=efsane) · [Final](https://yasin-kr.github.io/adacik/?deneme=final)

**Spoiler uyarısı** — Bu sayfa son ödülleri ve gizli unvanı da gösterir. Örnek bağlantılar ana bölüm ilerlemesini ve kayıtlı adanı değiştirmez.

## Oyuncu akışı

1. Ana menüde Hedefler → Başarımlar’ı aç. Bulmaca, Ustalık ve İstikrar hedefleri ayrı sekmelerde. Diğer sekmesi önceki dünya, ada ve topluluk hedeflerini listeler. Hedefe dokunarak basamakları inceleyebilirsin.
2. Ödüller otomatik açılır. Aynı bölümde birden fazla ödül aldıysan karttaki diğer ödüllere dokun. Son 24 farklı ödülü Hedefler → Son ödüller ekranında da bulabilirsin. İpucu ve geri alma ödülleri ek haklarına yazılır. Kalıcı dekoru yeniden kazanman gerekmez. Birden fazla kez yerleştirebilirsin.
3. Profilim → Köprülerim ekranında modeli seç, kurulma animasyonunu izle ve Kullan’a dokun. Kilitli modelleri de önizleyebilirsin. Seçilen model bütün kara bulmacalarında geçerlidir. Su kanalları ve kişisel adandaki köprüler aynı kalır.
4. Profilim’de unvan, çerçeve, gökyüzü ve ada ışığını ayrı ayrı değiştirebilirsin. Birlikte oynadığın sakinin aksesuarlarını Benim Dünyam → Sakinler → Kıyafet ekranında seçebilirsin.

## Sayım kuralları

- Köprü ve su aynı bağlantıyı paylaşmaz. Her ana bölümün tamamlanan bağlantıları kendi türüne bir kez eklenir. Güncel bölüm setinde 58.342 köprü ve 55.758 su bağlantısı var.
- İkinci Şans her bölümdeki ilk yıldız artışını sayar. 9.500 kusursuz bölümden sonra yeni üç yıldızlar da geçerlidir. 10.000 kusursuz bölümle bu hedef her zaman tamamlanabilir.
- Filiz 15. farklı ana bölümde katılmayı teklif eder. Sonradan da seçilebilir. Her sakin için her beş farklı ana bölümde bir yolculuk paketi açılır. Başarım sayacı aynı bulmacayı farklı sakinlerle tekrar bitirince artmaz.
- Kesintisiz Ustalık’ta iki yıldız alınca seriyi korumak isteyip istemediğin sorulur. Bir yıldız mevcut seriyi sıfırlar. En iyi seri ve ödüller kalır. Kurtarma yıldız puanını yükseltmez.
- İstikrar için her gün Türkiye saatiyle 00.00’dan sonra tek bir ana bölümü tamamlamak yeterli. Tekrarlar da sayılır. Keşif bulmacaları ayrı izlenir. Bir gün kaçırdığında ertesi gün bölüm bitirip izlemeyi tamamlarsan seri korunur. Daha uzun aradan sonra yeni bir seri başlar.
- Günlük seri aynı 30 günlük döngüde kesilirse daha önce alınan 3, 7 ve 14 günlük ek haklar tekrar vaat edilmez. 30 günü tamamlayıp yeni döngüye başladığında bu hakları yeniden kazanabilirsin.
- Her 30 günün ardından yeni döngü başlar. İlk 12 tamamlayışın her biri ayrı bir kalıcı rozet kazandırır. Kazandığın süsler ve rozetler silinmez. Bu seri, üç görevli [günlük takvimden](GOREV-TAKVIMI.md) bağımsız işler.
- Ustalık Müzesi ilk 30 günlük seride veya 100 ustalık rozetinde açılır. Yerleştirdikten sonra içine girerek koleksiyonunu inceleyebilirsin. Seviye, her 100 ustalık rozetinden gelen kademe ile 30 günlük rozet sayısının yüksek olanıdır. Üst sınır 12.
- Yüzen Saray sekiz düzenlenebilir yan adaya eklenen özel bir adadır. 30.000 yıldızda ejderhanın yeni görünümü açılır. Mutlak Ustalık üç koşul birlikte tamamlanınca bir kez oynar. Profilim’den yeniden izleyebilirsin.

## Teknik notlar

Başarımlar, köprü seçimi ve seriler cihazda saklanır. Ayarlar → Oyun yedeği ile dosyaya veya isteğe bağlı şifreli bulut kopyasına da alınır. Eski kayıtlardaki tamamlanmış bulmacalar, en iyi yıldızlar, ustalık ve mevcut seri bilgileri kullanılır. Geçmişte hangi puanın yükseltildiği veya hangi bölümde kimin eşlik ettiği kayıtta yoksa geçmişe dönük tahmin yapılmaz. Eski oyuncuların kazanılmış dekorları korunur.

Reklam ağı bağlı olmadığında Adacık’ın dokuz saniyelik tanıtımı gösterilir. Yalnızca görünür süresi sayılır. Reklam geliri oluşmaz. Yerel uygulama gerçek bir sağlayıcı bağladığında adacikRewarded.show çağrısı tamamlanma sonucunu döndürmelidir. Yarım bırakılan veya başarısız gösterim hak vermez. Bu istemci kaydı, sunucu taraflı reklam doğrulaması sağlamaz.

Bu belgeyi yenilemek için proje kökünde `node scripts/honour-guide.mjs` çalıştır. Eşikler ve ödüller oyunla aynı tanımlardan gelir.

## Bulmaca

### İlk Köprüm

İlk bölümü tamamla.

| Hedef | Ödül |
|---|---|
| 1 bölüm | Klasik Ahşap Köprü |

### Adalar Ustası

Farklı ana bölümleri tamamla.

| Hedef | Ödül |
|---|---|
| 10 bölüm | Yosunlu basamak |
| 25 bölüm | 2 ipucu |
| 50 bölüm | Fındık çiti |
| 100 bölüm | Oymalı bank |
| 250 bölüm | 3 ipucu + 3 geri alma |
| 500 bölüm | Gezgin kuyusu |
| 1.000 bölüm | Adalı evi |
| 2.500 bölüm | Hareketli keşif balonu |
| 5.000 bölüm | Taş hisar |
| 7.500 bölüm | Altın ada çerçevesi |
| 10.000 bölüm | Yüzen Saray Adası |

### Köprü Ustası

Farklı ana bölümlerde köprü kur. Her bölüm yalnızca bir kez sayılır.

| Hedef | Ödül |
|---|---|
| 10 köprü | Sarmaşıklı Köprü |
| 50 köprü | Taş Köprü |
| 100 köprü | Bambu Köprü |
| 500 köprü | Sonbahar Köprüsü |
| 1.000 köprü | Sakura Köprüsü |
| 2.500 köprü | Fenerli Köprü |
| 5.000 köprü | Kristal Köprü |
| 10.000 köprü | Obsidyen Köprü |
| 15.000 köprü | Altın Köprü modeli |
| 25.000 köprü | Ay Işığı Köprüsü |
| 50.000 köprü | Gökyüzü Köprüsü |

### Suyun Yolculuğu

Farklı ana bölümlerde su kanallarını birbirine bağla.

| Hedef | Ödül |
|---|---|
| 10 bağlantı | 2 ipucu |
| 50 bağlantı | Küçük balık göleti |
| 100 bağlantı | 3 geri alma |
| 500 bağlantı | Nilüferli gölet |
| 1.000 bağlantı | 3 ipucu + 3 geri alma |
| 2.500 bağlantı | Doğal şelale · Çağlayan |
| 5.000 bağlantı | Kristal şelale |
| 10.000 bağlantı | Ay ışığı göleti |
| 25.000 bağlantı | Suların Efendisi |
| 50.000 bağlantı | Efsanevi gökkuşağı şelalesi |

### İkinci Şans

Farklı bölümlerde yıldız rekorunu yükselt. 9.500 kusursuz bölümden sonra ilk seferde aldığın üç yıldızlar da sayılır.

| Hedef | Ödül |
|---|---|
| 1 bölüm | 1 ipucu |
| 5 bölüm | 2 geri alma |
| 10 bölüm | Yeniden doğuş çiçeği |
| 25 bölüm | 5 ipucu |
| 50 bölüm | Kum saati |
| 100 bölüm | 5 ipucu + 5 geri alma |
| 250 bölüm | Azmin Simgesi |
| 500 bölüm | Anka kuşu |

### Birlikte Daha Güzel

Yol arkadaşınla farklı ana bölümleri tamamla. Arkadaşını değiştirdiğinde ilerlemen korunur. 15. farklı bölümde görünür.

| Hedef | Ödül |
|---|---|
| 1 bölüm | 1 ipucu |
| 10 bölüm | 2 geri alma |
| 25 bölüm | Yolcu fuları |
| 50 bölüm | 3 ipucu + 3 geri alma |
| 100 bölüm | Gezgin sırt çantası |
| 250 bölüm | Dostluk bankı |
| 500 bölüm | Kaşif şapkası |
| 1.000 bölüm | Dostluk çerçevesi |
| 2.500 bölüm | Ayrılmaz İkili |
| 5.000 bölüm | Efsanevi Dostluk Ağacı |

### Bilinmeyen Adalar

Keşif haritasındaki 75 farklı bulmacayı tamamla. 60. farklı bölümde görünür.

| Hedef | Ödül |
|---|---|
| 75 bulmaca | Efsanevi Kaşif · Kaşif çerçevesi |

## Ustalık

### Yıldız Koleksiyoncusu

Ana bölümlerde en iyi sonuçlarınla yıldız biriktir.

| Hedef | Ödül |
|---|---|
| 25 yıldız | 1 ipucu |
| 100 yıldız | Yıldız kandili |
| 250 yıldız | 3 geri alma |
| 500 yıldız | Gök çanı |
| 1.000 yıldız | Kayan yıldız |
| 2.500 yıldız | 5 ipucu + 5 geri alma |
| 5.000 yıldız | Yıldız pınarı |
| 7.500 yıldız | Yıldızlı çerçeve |
| 10.000 yıldız | Yıldız Avcısı |
| 15.000 yıldız | Kutup yıldızı ağacı |
| 20.000 yıldız | Samanyolu |
| 25.000 yıldız | Gökyüzünün Efendisi |
| 30.000 yıldız | Efsanevi Gökyüzü Ejderhası |

### Kusursuz Yüz · Bahar

Bahar dünyasının ilk 100 bölümünden yıldız topla.

| Hedef | Ödül |
|---|---|
| 200 yıldız | Bronz saksı |
| 240 yıldız | Filiz heykeli |
| 270 yıldız | Yıldız çeşmesi |
| 290 yıldız | Elmas fener |
| 300 yıldız | Altın meşe |

### Kusursuz Yüz · Sonbahar

Sonbahar dünyasının ilk 100 bölümünden yıldız topla.

| Hedef | Ödül |
|---|---|
| 200 yıldız | Sonbahar bronz saksısı |
| 240 yıldız | Yaprak anıtı |
| 270 yıldız | Bereket çeşmesi |
| 290 yıldız | Sonbahar elmas feneri |
| 300 yıldız | Kehribar Akçaağacı |

### Kusursuz Yüz · Kış

Kış dünyasının ilk 100 bölümünden yıldız topla.

| Hedef | Ödül |
|---|---|
| 200 yıldız | Kış bronz saksısı |
| 240 yıldız | Kar tanesi heykeli |
| 270 yıldız | Kuzey çeşmesi |
| 290 yıldız | Kış elmas feneri |
| 300 yıldız | Efsanevi Kristal Çam |

### Kusursuz Yüz · Sakura

Sakura dünyasının ilk 100 bölümünden yıldız topla.

| Hedef | Ödül |
|---|---|
| 200 yıldız | Sakura bronz saksısı |
| 240 yıldız | Tomurcuk heykeli |
| 270 yıldız | Yeşim çeşmesi |
| 290 yıldız | Sakura elmas feneri |
| 300 yıldız | Ebedi Sakura |

### Kusursuz Yüz · Çöl

Çöl dünyasının ilk 100 bölümünden yıldız topla.

| Hedef | Ödül |
|---|---|
| 200 yıldız | Çöl bronz saksısı |
| 240 yıldız | Kum çiçeği anıtı |
| 270 yıldız | Serap çeşmesi |
| 290 yıldız | Çöl elmas feneri |
| 300 yıldız | Altın Hurma Ağacı |

### Kusursuz Yüz · Tropikal

Tropikal dünyasının ilk 100 bölümünden yıldız topla.

| Hedef | Ödül |
|---|---|
| 200 yıldız | Tropikal bronz saksısı |
| 240 yıldız | Deniz yıldızı anıtı |
| 270 yıldız | İnci çeşmesi |
| 290 yıldız | Tropikal elmas feneri |
| 300 yıldız | Cennet Palmiyesi |

### Kusursuz Yüz · Büyülü Orman

Büyülü Orman dünyasının ilk 100 bölümünden yıldız topla.

| Hedef | Ödül |
|---|---|
| 200 yıldız | Büyülü Orman bronz saksısı |
| 240 yıldız | Mantar anıtı |
| 270 yıldız | Rüya çeşmesi |
| 290 yıldız | Büyülü Orman elmas feneri |
| 300 yıldız | Ruh Ağacı |

### Kusursuz Yüz · Volkan

Volkan dünyasının ilk 100 bölümünden yıldız topla.

| Hedef | Ödül |
|---|---|
| 200 yıldız | Volkan bronz saksısı |
| 240 yıldız | Kül anıtı |
| 270 yıldız | Magma çeşmesi |
| 290 yıldız | Volkan elmas feneri |
| 300 yıldız | Ateş Ağacı |

### Kusursuz Yüz · Ay Işığı

Ay Işığı dünyasının ilk 100 bölümünden yıldız topla.

| Hedef | Ödül |
|---|---|
| 200 yıldız | Ay Işığı bronz saksısı |
| 240 yıldız | Gece çiçeği heykeli |
| 270 yıldız | Samanyolu çeşmesi |
| 290 yıldız | Ay Işığı elmas feneri |
| 300 yıldız | Efsanevi Ay Ağacı |

### Kusursuz Yüz · Gökyüzü Krallığı

Gökyüzü Krallığı dünyasının ilk 100 bölümünden yıldız topla.

| Hedef | Ödül |
|---|---|
| 200 yıldız | Gökyüzü Krallığı bronz saksısı |
| 240 yıldız | Bulut anıtı |
| 270 yıldız | Güneş çeşmesi |
| 290 yıldız | Gökyüzü Krallığı elmas feneri |
| 300 yıldız | Kozmik Hayat Ağacı |

### Kesintisiz Ustalık

Art arda farklı bölümleri üç yıldızla bitir. İpucu, yeniden başlatma ve ara verme seriyi bozmaz.

| Hedef | Ödül |
|---|---|
| 3 bölüm | 1 ipucu |
| 5 bölüm | Beş yaprak |
| 10 bölüm | Bakır gül |
| 15 bölüm | 5 geri alma |
| 25 bölüm | Zafer kemeri |
| 35 bölüm | 5 ipucu + 5 geri alma |
| 50 bölüm | Ustalık büstü |
| 75 bölüm | Ateşli çerçeve |
| 100 bölüm | Şampiyon atı |
| 250 bölüm | Kusursuzluk Ustası |

### Mutlak Ustalık

10.000 ana bölümü tamamla. 30.000 yıldız ve 1.000 ustalık rozeti topla.

| Hedef | Ödül |
|---|---|
| Üç koşul birlikte | Adacık Efsanesi · Elmas profil çerçevesi · Mutlak Ustalık kupası · Efsanevi ada ışığı |

## İstikrar

### 30 Günlük Seri

Her gün bir ana bölüm bitir. Tekrarlar ve tüm yıldız dereceleri geçerli.

| Hedef | Ödül |
|---|---|
| 3 gün | Bronz rozet · 2 ipucu |
| 7 gün | Gümüş rozet · 5 ipucu |
| 14 gün | Altın rozet · 5 ipucu + 5 geri alma |
| 21 gün | Elmas rozet · Elmas seri çerçevesi |
| 30 gün | Efsanevi rozet · Ustalık Müzesi |

### Yılın Rozetleri

Her tamamlanan 30 günlük seri yeni bir kalıcı rozet kazandırır.

| Hedef | Ödül |
|---|---|
| 1 rozet | Başlangıç |
| 2 rozet | Okyanus |
| 3 rozet | Ateş |
| 4 rozet | Buz |
| 5 rozet | Sakura |
| 6 rozet | Yıldırım |
| 7 rozet | Ay |
| 8 rozet | Güneş |
| 9 rozet | Kozmos |
| 10 rozet | Ejderha |
| 11 rozet | Anka |
| 12 rozet | Ölümsüz |

## Gizli

### Ormanın Muhafızı

On dünyanın ilk yüz bölümünden bütün yıldızları topla.

| Hedef | Ödül |
|---|---|
| 10 ağaç | Ormanın Muhafızı |
