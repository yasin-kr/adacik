# ADACIK — Proje rehberi ve geliştirme günlüğü
**Sürüm:** 0.1.0 · ilk oynanabilir MVP  
**Hedef:** Sakin, anlaşılır, tek elle oynanan ve koleksiyon motivasyonu yaratan özgün mobil bulmaca.

## 1. Tasarım
Ana sayfada pastel ada dioraması ve tek bir ana aksiyon. Oyun ekranında tema, bölüm adı, bağlantı sayacı, asıl bulmaca ve üç yardımcı kontrol. Gösterişten ziyade oynanış okunabilirliği. Beş tema: Bahar, Sonbahar, Kış, Çöl, Sakura. Görsel çizgi: özgün düşük poligonlu 3D; konsept görselinin birebir kopyası değildir.

## 2. Oynanış
- Her ada, kuzey/doğu/güney/batı bağlantıları taşıyan bir modeldir.
- Dokunma 90° saat yönünde dönüş sağlar. İki komşu uç karşılıklıysa köprü veya akarsu oluşur.
- Tüm açık uçların eşleşmesi ve tüm adaların tek bir bağlı ağ oluşturması gerekir.
- 10 bölüm sıralı açılır; her tema iki bölüm içerir. Su bölümlerinde su kanalları aynı bağlantı kurallarıyla çalışır.
- 3 ipucu bir denemeyle sınırlıdır. İpucu, hedef yönelimden farklı bir adayı işaretler; birden fazla döndürme gerekebilir.
- Yıldız değerlendirmesi: ipucusuz, referans çözümü +2 hamle içinde 3; en fazla bir ipucu kullanıldıysa 2; diğer tamamlamalarda 1. Referans çözümü tüm olası çözümler arasındaki matematiksel optimum olarak iddia edilmez.
- Tamamlanmış bölümler koleksiyona girer, tekrar oynanabilir. En iyi hamle ve en iyi yıldız ayrı saklanır.
- Son oynanan yarım bölüm, hamle ve kullanılan ipuçları yerel depolamaya yazılır. Geri al geçmişi yalnızca açık oturum boyunca saklanır.

## 3. Teknik mimari
| Dosya | Sorumluluk |
|---|---|
| src/main.jsx | React ekranları, kontroller, ilerleme, ses, erişilebilir dokunma alanları |
| src/levels.js | Saf oyun mantığı, temalar, 10 sabit bölüm |
| src/scene.js | Three.js 3D sahneler, köprü ve bitiş animasyonları, kaynakların temizlenmesi |
| src/style.css | Responsive mobil arayüz, 2D yedek görünüm, reduced-motion |
| public/manifest.webmanifest | PWA ayarları, ikonlar |
| scripts/build.mjs | esbuild üretim paketi, içeriğe göre sürümlenen service worker |
| scripts/sw-template.js | Offline asset cache ve güncelleme |
| tests/levels.test.mjs | Bölüm çözümü, döndürme, ipucu birim testleri |
| docs/ | GitHub Pages'e hazır statik üretim çıktısı |

Geliştirme altyapısı: React + Three.js + esbuild; Vite yerine esbuild kullanıldı. Sunucu ve kullanıcı hesabı yok; ilerleme cihaz özelinde localStorage'da kalır. Analitik, reklam, kişisel veri aktarımı yok.

## 4. Yapılanlar
- [x] Ana sayfa, bölüm seçimi, oynanış ve koleksiyon ekranları
- [x] 10 gerçek bölüm ve beş tema
- [x] Dönüş ve eşleşme animasyonları; görsel köprüler, akarsu kanalları
- [x] Bitişte kanat çırpan kuş, köprüde yürüyen minik canlı ve su damlaları (su bölümlerinde)
- [x] İpucu, geri al, yeniden başlat, yıldız ve bölüm kilidi
- [x] Yerel kayıt ve kaldığın yerden devam
- [x] Sentezlenmiş sesler, sessiz mod
- [x] WebGL kaybında 2D oynanabilir görünüm
- [x] PWA manifest, raster ikonlar, service-worker önbelleği
- [x] Düşük güç tercihli WebGL, DPR sınırı 1.6, sahneye özel materyal/geometri paylaşımı
- [x] Sürekli render yerine harekette ve kısa bitiş animasyonu sırasında çizim; sekme gizlenirse durdurma
- [x] Bölüm değişiminde geometri, materyal, gözlemci ve WebGL kaynak temizliği
- [x] Production build ve 11 otomatik birim testi
- [x] GitHub hesabında yasin-kr/adacik reposu oluşturuldu
- [x] Repo public yapıldı; 14 yayın ve kaynak arşivi dosyası main dalına commit edildi (99ed34d).
- [x] GitHub Pages main / (root) üzerinden yayımlandı: https://yasin-kr.github.io/adacik/
- [x] Canlı tarayıcıda Bölüm 01, 4 hamlede 2/2 bağlantıyla tamamlandı; 3 yıldız ve sonraki bölüm ekranı doğrulandı.

## 5. Test ve performans
Otomatik testler: 11/11 geçti. 10 bölümün başlangıcının çözülmemiş olduğu, hedef yönelimin tamamıyla bağlı olduğu, ipuçlarının sonlu sayıda doğru döndürmeyle çözüme götürdüğü doğrulandı. Üretim build başarılı. Yayın paketindeki JavaScript, CSS ve PWA önbellek kaynakları mevcut.

**Sınır:** Bu sürüm için gerçek iPhone / Android cihaz FPS, bellek, batarya, dokunma gecikmesi veya Safari WebGL testi yapılmadı. Yerel Chromium çalıştırılamadı; 20 Aralık 2026 canlı bulut tarayıcı testinde 2D WebGL yedeği çalıştı. Gerçek 3D görsel ve fiziksel telefon testi hâlâ bekliyor. Performans sorunsuzluğu garanti edilmez. Oyun motoru yayında; fiziksel cihaz kabul testleri öncelikli.

## 6. Sıradaki işler (öncelik sıralı)
### P0 — Yayın ve temel kabul
1. [Tamamlandı] GitHub doğrulaması, public görünürlük ve Pages dağıtımı.
2. [Tamamlandı] Statik paket kökte; tam kaynak ağacı ADACIK-v0.1.0.zip arşivinde.
3. Gerçek iPhone Safari ve Android Chrome'da aç; ana ekrana ekle; offline test et.
4. 10 bölümün her birini gerçek dokunma etkileşimiyle çöz; kilit, kayıt, ipucu, geri al, ses ve koleksiyonu kontrol et.
5. Düşük/orta cihazlarda 30/60 FPS ölçümü, bellek ve pil ölçümü; gerekirse kalite seçeneği.

### P1 — İçeriği büyütme
- 50–100 yeni bölüm; yeni bağlantı türleri, farklı adalar, günlük bulmaca.
- Koleksiyon kartlarını gerçek çözülmüş dünya önizlemeleriyle zenginleştir.
- Ses tasarımı ve özgün ambient müzik, gerçek haptik destek.
- Yerleştirme animasyonu, su akışı ve canlıların model/animasyonlarını parlat.
- 2D yedekte dinamik köprü animasyonları ve temaya özgü görselleri iyileştir.
- Görme ve motor erişilebilirliğini, kontrastı, ekran okuyucu açıklamalarını cihaz testlerinde doğrula.

### P2 — Native uygulama / mağaza
PWA ilk test sürümüdür; şu anda APK veya IPA üretilmedi. Native istenirse Capacitor (webDir: dist) ile Android Studio/Xcode projeleri oluşturulabilir. Gerekenler: güncel uyumlu Capacitor sürümü, Android SDK, macOS/Xcode, Apple/Google geliştirici hesapları, imzalama, mağaza ikonları ve ekran görüntüleri, gizlilik metni ve fiziksel cihaz testleri. Native haptik, audio session ve uygulama lifecycle testleri yapılmalı.

## 7. Yayın el kitabı
```sh
npm install
npm test
npm run build
rm -rf docs
cp -R dist docs
git add .
git commit -m "Build Adacik mobile puzzle v0.1.0"
git push origin main
```
İlk yayın main / (root) üzerinden etkinleştirildi. Kökteki mevcut paket için dist/assets/ dosyaları köke düzleştirilip HTML ve service worker yolları buna göre güncellendi. Yukarıdaki docs yöntemine geçilecekse Pages kaynağı da /docs olarak değiştirilmelidir. Canlı adres: https://yasin-kr.github.io/adacik/ .

## 8. Ürün kararları
Giriş zorunlu değil; reklam yok; oyuncunun yeniden oynamasını merak ve koleksiyon motive ediyor. Hareketli sahnelerde sürekli fizik simülasyonu yok: kısa, düşük maliyetli sanatsal animasyonlar kullanılıyor. Bu yaklaşım mobil performansı korurken sahnelerin estetiğini destekler.
