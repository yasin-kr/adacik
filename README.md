# Adacık

[Oyunu aç](https://yasin-kr.github.io/adacik/) · [Proje rehberi ve yapılacaklar](ADACIK-PROJE-REHBERI.md) · [0.6.0 kaynak arşivi](ADACIK-v0.6.0.zip)

Adalara dokun, yolları ve su kanallarını birbirine bağla. Son bağlantıyı kurunca küçük dünyan canlansın. Adacık tek elle oynanan, süre sınırı olmayan bir mobil bulmaca oyunu.

## 0.6.0 · On dünya

- 10 dünya, 100 bölge ve 10.000 farklı bulmaca var. Bahar açık başlar. Toplamda her 500 yıldızla bir dünya daha açılır. Yıldızlar harcanmaz.
- Her dokunuş adayı saat yönünde 90° döndürür. Hedef, geçerli en kısa çözümdür. Yıldızlar hamle sayacının yanında anlık güncellenir. Her bölümün en iyi yıldızı toplamda bir kez sayılır.
- Her denemede üç ipucu ve üç geri alma hakkı var. İpucu yıldız götürmez. Geri almak sayacı azaltmaz. Yeniden başlatma ücretsiz ve sınırsızdır.
- Her onuncu bölümde hedefi yakalayarak ustalık rozeti kazan. Bir dünyada 1.000, 2.000, 2.500 ve 3.000 yıldıza ulaştığında dünya kartına yeni ayrıntılar eklenir.
- Devam et aynı cihaz ve tarayıcıdaki son kaydı açar. Çevrimdışı oynamak için önce oyunun ve önbelleğin internet bağlantısıyla yüklenmesi gerekir.

## Geliştirme

GitHub Pages deponun kökünden yayımlanır. React kaynakları, katalog üreticisi, görsellerin ve seslerin üretim araçları, testler, hazır dosyalar ve lisanslar [ADACIK-v0.6.0.zip](ADACIK-v0.6.0.zip) içinde. Arşivi çıkardıktan sonra Node.js 24 ile `adacik` klasöründe çalıştır.

```sh
npm install
npm test
npm run build
node scripts/check-offline.mjs
npm run preview
```

Hazır katalog 80.012 bayttır. Yeniden üretmek için `npm run generate` kullanılır. Telefonda yalnız seçilen bölümün sekiz baytlık kaydı açılır. Kayıt uyumluluğu, fiziksel cihaz denemeleri ve gelecekteki Benim Dünyam özelliği [proje rehberinde](ADACIK-PROJE-REHBERI.md) yer alır.
