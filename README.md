# Yankı

**12 Yanıt Geldi. Kaçı Gerçekten İlgilendi?**

Mehmet Emin Mayda · Outfound için bağımsız ürün çalışması

[20 saniyelik filmi izle ve demoyu dene](https://maydalabs.github.io/yanki/)

Bir ev tekstili ihracatçısı için kurguladığım bu örnekte 12 yanıt var. Altısında fiyat, numune ya da teklif görüşmesi isteniyor. Luma Home iki kez sorduğu için bu altı mesaj beş firmaya ait. Atlas daha sonra iletişimi kesmek istiyor. Geriye dört ilgili firma kalıyor. Forma görüşmeyi nisana bıraktığından bugün **üç firmaya** dönmek gerekiyor.

[Outfound’un 3 Ekim 2026 tarihli sürüm notları](https://outfound.ai/tr/changelog) yanıtların niyete göre ayrılmasını, [yardım sayfası](https://outfound.ai/tr/yardim/campaigns/crm-replies) ise gelen yanıtın konuşmaya bağlanmasını anlatıyor. Burada bir adım ötesini denedim. Satış ekibindeki biri, listedeki kararın hangi mesajla değiştiğini görebilir mi?

## Bir dakikada deneyin

1. Filmi izleyin. **Son yanıttan önce** seçeneğinde Atlas’ın fiyat talebini görün. **Şimdi** ile bir dakika ileri gidin. Yanıt sayısı artarken bugün dönülecek firma sayısı azalır.
2. **Talep** adımında Luma Home’u arayın. İki fiyat talebini karşılaştırın. **Tekil firma** adımında tek satır var. İki mesaj da sağdaki konuşmada kalır. Telefonda konuşmayı görmek için satıra dokunun.
3. **1 Nisan** seçeneğinde Forma tekrar inceleme sırasına girer. Nisan ayını konuşmak bir toplantı teyidi sayılmaz. Bu karşılaştırmada arada işlem yapılmadığını varsaydım.
4. **Şimdi → Bugünkü liste** üzerinden üç firmayı ve sonraki adımlarını kontrol edin. CSV yalnızca bu an için oluşturulur. Arama, seçili mesaj ve eski görünümler indirme kapsamını değiştiremez.

## Karar kuralları ve sınırlar

- Kurgusal firmalar, sabit firma kimlikleri ve önceden etiketlenmiş mesajlar kullanılır. Bu çalışma ne bir canlı posta kutusuna bağlanır ne de yeni mesajları otomatik sınıflandırır. Gönderim ve veri toplama yoktur.
- Aynı olay kimliği yeniden gelirse sayı artmaz. Aynı kimliğin içeriği farklıysa hesaplama durur. Sıralamayı örnekteki olay numarası belirler.
- Otomatik yanıt tek başına alım ilgisi ya da ret sayılmaz. Yönlendirme ile teslim teyidini de talep saymadım. Bir firma bu çalışmada tek bir görüşmeyi temsil ediyor. Açıkça iletişim istenmediğinde o görüşmeyi sonraki listelerden çıkardım.
- Gerçek bir uygulamada kimlik eşleşmesi, izin kapsamı, yeniden iletişim için onay, belirsiz sınıflandırmalar ve eşzamanlı güncellemeler ayrıca ele alınmalı. İletişim kısıtları gönderimden hemen önce sunucuda da doğrulanmalı.
- Tüm sayılar bu örneğe özgüdür. Outfound’a ait bir performans ölçümü veya üründe tespit edilmiş bir sorun iddiası yoktur.

## Çalıştırma

Aşağıdaki `npm run offline` komutunun ürettiği **Yanki.html** dosyasını doğrudan tarayıcıda açabilirsiniz. Yazı tipleri, Türkçe film, altyazılar ve uygulama içindedir. Sadece isteğe bağlı kaynak bağlantıları tarayıcıdan dışarı çıkar.

Kaynak kodu Node 22.20 veya üstü ile çalıştırmak için

    npm install
    npm run check
    npm test
    npm run offline
    npm run build

`npm run dev` ile `http://localhost:3000/yanki/` adresini açın. `npm run build` statik dosyaları `out/` altında üretir. GitHub Pages için `/yanki/` yolunu kullanır. `docs/` yoksa onu da oluşturur. Mevcut `docs/` korunur, güncellemede yeni çıktıyla karşılaştırın. `npm run offline` aynı React bileşenini ve Tailwind CSS kurallarını tek bir bağımsız HTML dosyasına paketler.

- `app/` Next.js App Router, React, Tailwind CSS, elle çizilmiş SVG kapak ve iki dilli arayüz.
- `lib/mail.ts` kurgusal konuşmalar. `lib/model.ts` tekilleştirme, zaman karşılaştırması ve çıktı. `lib/language.ts` karar gerekçeleri.
- `test/decisions.test.mjs` sayılar, sıralama, tekrarlar, ret, arama, CSV ve film metni için 11 test.
- `public/film.mp4` özgün enstrümantal müzikle 20 saniyelik film. `motion/` sessiz görüntüyü yeniden üretmek için kaynak kodu içerir. Müzik ve görüntü son filmde birleştirilmiştir.
- Manrope, React, React DOM ve Tailwind CSS lisansları `public/` dizinindedir.
