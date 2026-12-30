# Yankı • hareketli anlatım

Kurgusal yazışmalardan 12 yanıtı, 6 ilgi sinyalini ve bu sinyallerin geldiği 5 firmayı izliyoruz. Luma Home iki ayrı adet için fiyat istiyor. Atlas ikinci mesajında iletişimi durduruyor. İlgisi süren 4 firmadan Forma görüşmeyi nisana bıraktığı için bugün 3 firma kalıyor.

Bu film örnek gelen kutusunun başlangıç durumunu gösterir. Sahne metinleri ve sayılar `Yanki.c` içinde sabittir. Kurgusal yanıtlar değişirse filmle `../lib/mail.ts` arasındaki uyumu yeniden kontrol edin.

## Sessiz görüntüyü üretme

macOS, Core Text, Core Graphics, clang ve libx264 destekli ffmpeg gerektirir. Bu klasörden çalıştırın ve yeni bir çıktı dizini kullanın.

    bash render.sh ../motion-output proof
    bash render.sh ../motion-output

İlk komut örnek kareleri gösteren bir prova sayfası üretir. İkinci komut 480 kareyi diskte biriktirmeden ffmpeg’e aktarır. `visual.mp4` 1280 × 720 piksel, 24 kare/sn ve 20 saniyedir. `contact.jpg` son videodan 12 kare gösterir. Müzik ayrı eklenir.

Giriş 0, ilgi sinyalleri 3, Luma Home 5,5, Atlas 9, Forma 12,5 ve sonuç 16. saniyede başlar.
