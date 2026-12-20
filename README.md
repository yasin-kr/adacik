# Adacık

[Oyunu aç](https://yasin-kr.github.io/adacik/) · [Proje rehberi ve yapılacaklar](ADACIK-PROJE-REHBERI.md) · [Benim Dünyam](benim_dunyam.md) · [0.7.0 kaynak arşivi](ADACIK-v0.7.0.zip)

Adalara dokun, yolları ve su kanallarını birbirine bağla. Son bağlantıyı kurunca küçük dünyan canlansın. Adacık tek elle oynanan, süre sınırı olmayan bir mobil bulmaca oyunu.

## 0.7.0 · Yeni bölgeler keşfet

- 10 dünya, 100 bölge ve 10.000 farklı bulmaca var. Bahar açık başlar. Sonbahar için Bahar'da, Kış için Sonbahar'da 500 yıldız topla. Her dünya yalnızca bir sonraki dünyayı açar. Yıldızlar harcanmaz.
- Her dokunuş adayı saat yönünde 90° döndürür. Hedef, geçerli en kısa çözümdür. Yıldızlar hamle sayacının yanında anlık güncellenir. Her bölümün en iyi yıldızı toplamda bir kez sayılır.
- Her denemede üç ipucu ve üç geri alma hakkı var. İpucu yıldız götürmez. Geri almak sayacı azaltmaz. Yeniden başlatma ücretsiz ve sınırsızdır.
- Her onuncu bölümde hedefi yakalayarak ustalık rozeti kazan. Her 100 bölümde yeni bölgeyi keşfet. Son bölge dünyanın finaline çıkar.
- Bölge kartlarını yana kaydır. Sisli adaya dokunarak kilidin nasıl açıldığını öğren.
- Benim Dünyam düğmesi ana ekranda. Dekorları istediğin kadar çoğaltabileceğin editörün tasarımı [benim_dunyam.md](benim_dunyam.md) dosyasında. Editör henüz oynanabilir değil.
- Devam et aynı cihaz ve tarayıcıdaki son kaydı açar. Çevrimdışı oynamak için önce oyunun ve önbelleğin internet bağlantısıyla yüklenmesi gerekir.

## Geliştirme

GitHub Pages deponun kökünden yayımlanır. React kaynakları, katalog üreticisi, görsellerin ve seslerin üretim araçları, testler, hazır dosyalar ve lisanslar [ADACIK-v0.7.0.zip](ADACIK-v0.7.0.zip) içinde. Arşivi çıkardıktan sonra Node.js 24 ile `adacik` klasöründe çalıştır.

```sh
npm install
npm test
npm run build
node scripts/check-offline.mjs
npm run preview
```

Hazır katalog 80.012 bayttır. Yeniden üretmek için `npm run generate` kullanılır. Telefonda yalnız seçilen bölümün sekiz baytlık kaydı açılır. Kayıt uyumluluğu, fiziksel cihaz denemeleri ve gelecekteki Benim Dünyam özelliği [proje rehberinde](ADACIK-PROJE-REHBERI.md) yer alır.
