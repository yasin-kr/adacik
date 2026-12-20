# Adacık

[Oyunu aç](https://yasin-kr.github.io/adacik/) · [Dokuz adalı Bulutköy’ü düzenle](https://yasin-kr.github.io/adacik/?deneme=1) · [Proje rehberi](ADACIK-PROJE-REHBERI.md) · [Benim Dünyam](benim_dunyam.md) · [0.9.3 kaynak arşivi](ADACIK-v0.9.3.zip)

Adalara dokun, yolları ve su kanallarını birbirine bağla. Her dokunuş adayı saat yönünde 90° döndürür. Son bağlantıyı kurunca adalar canlanır. Süre sınırı yok.

## 0.9.3 · Yapboz ada

Uygulama simgesinde 5 numaralı yapboz adası var. Oyunu açtığında altın renkli kelebek ağacın üzerinden havalanıp taş yolu aydınlatır. Ekranın herhangi bir yerine dokunarak hemen ana menüye geçebilirsin. Klavyede Tab ile açılışa odaklanıp Enter veya boşluk tuşuna basabilirsin.

Oyun içinden menüye döndüğünde açılış tekrarlanmaz. Hareketi azaltma tercihi açıksa durağan bir kare gösterilir. [Benim Dünyam denemeleri](https://yasin-kr.github.io/adacik/?deneme=1) doğrudan ilgili adada başlar.

## 0.9.2 · Dünya müzikleri

Ada dönerken hafif bir esinti, yerine otururken yumuşak bir ahşap sesi duyarsın. Her dünyanın kendine ait bir bestesi var. İlk dokunuşunla müzik başlar. Aynı dünyada bölüm değiştirirken parça devam eder. Başka bir dünyaya geçtiğinde iki melodi yumuşakça birbirine karışır.

Ana ekrandaki **nota simgesine** dokun. **Dünya müzikleri** panelinde oklarla on parçayı da dinleyebilirsin. Kilitli dünyaların müzikleri de açık. Paneli kapattığında oyunun müziğine dönersin. Müzik ve efektleri ayrı ayrı %0–100 arasında ayarlayabilir, hoparlör simgesiyle tüm sesleri kapatabilirsin. Tarayıcı bu tercihleri hatırlar.

Parçalar dinledikçe indirilir. Çevrimdışı kurulum tamamlandıktan sonra bir parçayı internet bağlantısıyla dinlersen tarayıcı onu sonraki çevrimdışı oyunlar için saklayabilir. Uygulama arka plana geçtiğinde müzik duraklar.

## 0.9.1 · Benim Dünyam ve Adaları Keşfet

**Hemen denemek için** [Bulutköy’ü aç](https://yasin-kr.github.io/adacik/?deneme=1). Ana adayı ve köprülerle bağlı sekiz yan adayı ayrı ayrı büyütebilir, her birine başka bir tema seçebilirsin. Bu denemede bütün dekorlar açık. Deneme kaydı kendi oyunundan ayrıdır ve bu dünyayı galeriye yayımlayamazsın.

**Kendi dünyanı kurmak için** Bahar’ın ilk 10 bölümünü bitir. Bir dekor seçip adaya dokun veya sürükle. Kazandığın dekorları ücretsiz çoğaltabilir, temaları karıştırabilir, adanın fotoğrafını çekebilirsin. Bahar’da 1.000 yıldızla sekiz yan ada ekleme hakkı açılır. Tüm dünyalarda topladığın yıldızlar her adanın yüzeyini başlangıç alanının 16 katına kadar büyütmeni sağlar. Yıldızlar harcanmaz.

**Başka adaları görmek için** ilk bölümden itibaren Benim Dünyam içindeki Keşfet’i aç. Beğenilerin o haftanın sıralamasına katılır. Türkiye saatiyle pazartesi 00.00’da yeni oylama başlar. Önceki haftanın en çok beğenilen üç oyuncu adası bir hafta boyunca sergilenir. Adacık örnekleri ayrı etiketlenir ve yarışmaya katılmaz.

Kendi adan sen yayımlayana kadar cihazında kalır. Yayımlarsan adını ve düzenini herkes görebilir. Değişiklikleri **Yayını güncelle** ile gönderir, **Yayından kaldır** ile geri çekersin. Tarayıcı verilerini silersen yerel ilerlemeni ve yayınını yönetmek için gereken anonim anahtarı kaybedersin. [Kayıt, oylama ve yayın ayrıntıları](benim_dunyam.md#12-adaları-keşfet-ve-haftalık-oylama)

## 10 dünya, 100 bölge, 10.000 bulmaca

- Bahar açık başlar. Her dünya yalnızca bir sonraki dünyayı açar. Sonbahar için Bahar’da, Kış için Sonbahar’da 500 yıldız topla.
- Hedef, en kısa çözümün hamle sayısıdır. Yıldızlar anlık güncellenir. Her bölümün en iyi sonucu toplamda bir kez sayılır.
- Her denemede üç ipucu ve üç geri alma hakkın var. İpucu yıldız götürmez. Geri almak sayacı azaltmaz. Yeniden başlatmak ücretsiz ve sınırsızdır.
- Her onuncu bölümü hedefte, geri almadan bitirerek ustalık rozeti kazan. Her 100 bölümde yeni bölgeyi keşfet.
- İlk çevrimdışı kurulum tamamlanınca bulmacalar, kişisel ada ve örnekler bağlantısız çalışır. WebGL 2 kapalıysa ada düzenleyicisi otomatik olarak hafif 2B görünüme geçer. Oyuncu yayınları ve oylama için internet gerekir.

## Geliştirme

[Kaynak arşivini](ADACIK-v0.9.3.zip) çıkarıp Node.js 24 ile proje klasöründe çalıştır.

```sh
npm install
npm test
npm run build
node scripts/check-offline.mjs
npm run preview
```

Hazır katalog 80.012 bayttır. Yeniden üretmek için `npm run generate` kullanılır. GitHub Pages, `dist/` içeriğini deponun kökünden sunar. Keşfet’in çevrimiçi bölümü ayrı bir hizmettir. [Yayın adımları ve cihaz testleri](ADACIK-PROJE-REHBERI.md) proje rehberinde yer alır.
