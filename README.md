# Adacık

[Adacık'ı oyna](https://yasin-kr.github.io/adacik/) · [Proje rehberi ve yapılacaklar](ADACIK-PROJE-REHBERI.md) · [0.5.0 kaynak arşivi](ADACIK-v0.5.0.zip)

Yüzen adalara dokun, taş yolları ve dereleri birleştir. Beş temaya yayılan on bölüm, yerel kayıt ve çevrimdışı oynama desteği olan bir mobil web bulmacası.

## 0.5.0 · Bahar uyanıyor

İlk Köprü ve Yeşil Vadi'de çayırlar sarı, ağaçlar yeni tomurcuklanmış. Son köprü kurulduğunda iki kıyıdan başlayan yeşillik diğer adalara yayılır. Çiçekler açar, kuşlar havalanır ve tavşan yeni köprüden karşıya geçer. Sonuç ve sonraki bölüm düğmesi adaları açıkta bırakır. Yeniden oyna düğmesiyle farklı bir köprüyü en sona bırakabilirsin.

## Ses ve dokunuş

Ada dönerken taş ve toprak sürtünür, köprü kurulurken kalaslar tek tek yerine oturur. Su kanallarında hafif bir akış duyulur. Ses ve desteklenen cihazlarda titreşim, ana menü ve oyun ekranının sağ üstünden ayrı ayrı yönetilir. iPhone'da doğrudan ada dokunuşu için sistemin tek dokunuş geri bildirimi kullanılır. Köprünün kapanış titreşimi Vibration API gerektirir.

## Görünüm

Ada hafifçe yükselir ve kayalığı, çimi, yolları ve ağaçlarıyla birlikte döner. Köprüler iki uçtan ortaya doğru kurulur. Hızlı dokunuşlar ve hareketi azaltma ayarı desteklenir. Blender modelleri, küçük doku dosyaları ve Canvas 2D birlikte kullanılır. WebGL gerekmez.

## Geliştirme

GitHub Pages doğrudan bu deponun kökünden yayımlanıyor. React kaynakları, model ve ses üreticileri, hazır dosyalar, lisanslar, testler ve derlenmiş sürüm [ADACIK-v0.5.0.zip](ADACIK-v0.5.0.zip) içinde. Arşivi çıkarıp `adacik` dizininde çalıştır.

```sh
npm install
npm test
npm run dev
```

Yayın ve cihaz testleri için [proje rehberine](ADACIK-PROJE-REHBERI.md) bak.
