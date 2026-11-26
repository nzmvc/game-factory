# A2 Radar — webpage_extract İşletim Protokolü

**Son güncelleme:** 2026-11-23 · **Durum:** Faz 1–2 yarı otomatik; Faz 3 zamanlanabilir

Bu protokol, A2'nin Meta Ad Library, TikTok Creative Center, chart ve sektör sayfalarından görünen içeriği `webpage_extract`/eşdeğer sayfa çıkarımıyla kanıtlı radar girdisine çevirmesini tanımlar. Hesap açma, giriş, form doldurma ve ToS ihlali scraping yasaktır.

## 1. Kaynak sırası

1. Google Play / App Store US + TR top chart sayfaları
2. Meta Ad Library ve TikTok Creative Center'da anonim görünen reklam sayfaları
3. AppMagic ücretsiz tier veya kamuya açık sektör yazıları
4. PocketGamer.biz, Deconstructor of Fun ve publisher duyuruları

Her iddia için URL ve erişim tarihi zorunludur. Sayfa içeriği çıkarılamıyorsa `doğrulanamadı` yazılır; snippet tek başına kanıt sayılmaz.

## 2. Çıkarma akışı

1. Sayfayı anonim aç; giriş/hesap/ek form istenirse dur.
2. `webpage_extract` ile başlık, yayıncı, oyun adı, tarih, reklam adedi/formatı, chart konumu ve ilgili pasajları çıkar.
3. Her pasajı kaynak URL + `erişim: YYYY-AA-GG` ile ham notlara kaydet.
4. Aynı oyunun tekrar eden sinyallerini birleştir; reklam varyantı sayısını tahmin etme.
5. Eleme filtrelerini uygula; match-3/meta, multiplayer, hikâye, elle yoğun içerik ve lisanslı IP'yi listeye alma.
6. `schemas/aday-karti.v1.yaml` alanlarını doldur. Kanıt eksikse kartı teslim etme.
7. A2 skor vermez; M2 için yalnız ham 1–5 gözlemleri sunar.

## 3. Çıktı kaydı

- Haftalık: `radar/taramalar/YYYY-Www.md`, en fazla 10 sağlam kart.
- Günlük: en fazla 3 kısa sinyal; aday kartı üretme.
- Her kartın `kanit` alanında en az bir doğrulanabilir URL + erişim tarihi olur.
- Son bölümde kaynak listesi tekrarlanır; kaynak bulunamadıysa `doğrulanamadı` yazılır.

## 4. Kalite kapıları

- Sayfaya erişim yoksa veri uydurulmaz.
- Meta/TikTok reklam kütüphanesi toplam harcamayı göstermiyorsa “reklam yoğunluğu” iddiası kurulmaz; yalnız görünen varyant/aktiflik gözlemi yazılır.
- Kamuya açık indirme tahmini yoksa indirme alanı `doğrulanamadı` kalır.
- Otomasyon yalnız taslak üretir; insan kartları gözden geçirir ve seçim/puan onayı vermez.
