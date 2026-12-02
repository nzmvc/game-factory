# Makine 1 — Pazar Radarı Tarama Promptları

**Son güncelleme:** 2026-12-02 · **Spec:** [spec.md](spec.md) · **Alt ajan:** [`a2-radar`](../../.claude/agents/a2-radar.md) · **Komut:** [`/radar`](../../.claude/commands/radar.md)

Bu dosya, `a2-radar` alt ajanının ve dış oturumların kullandığı tarama promptlarını tutar. Prosedür [spec.md](spec.md)'dedir; model ve araçlar alt ajan
tanımındadır. Eşik, cetvel ve efor sayıları bu dosyada **yoktur**: tek kaynak [ops/esikler.md](../../ops/esikler.md)'dir. Zamanlama kararı
[ADR-0009](../../docs/decisions/ADR-0009-otonomi-kademeleri.md)'dadır; bu dosya zamanlama önermez.

---

## Kaynak Listesi (radar neyi tarar)

| Kaynak | Ne için | Not |
|---|---|---|
| Google Play / App Store ücretsiz oyun top listeleri (US + TR) | Son 30 günde üst sıralara yeni giren oyunlar | En güçlü "para kazanıyor" sinyali |
| AppMagic (ücretsiz tier) | Yükselen oyunlar, indirme tahminleri | Haftalık trend listesi; tahmin yoksa "doğrulanamadı" |
| Meta Ad Library | Publisher'ların reklam verdiği oyunlar | Yalnız görünen varyant/aktiflik gözlemi; kütüphane toplam harcamayı göstermiyorsa "reklam yoğunluğu" iddiası kurulmaz |
| TikTok Creative Center | En çok izlenen oyun reklamları | Kreatif formatları da öğretir |
| PocketGamer.biz, Deconstructor of Fun, publisher blogları | Trend mekanik analizleri, "ne arıyoruz" sayfaları | Sektörün kendi radarı |

**Takip edilecek publisher'lar:** Voodoo, Rollic, SayGames, Homa, Supersonic, Azur Games, Kwalee, Lion Studios.

---

## Haftalık Tarama Promptu (kopyala–yapıştır)

```
Sen "Oyun Fabrikası"nın Pazar Radarı agent'ısın. Görevin: hyper/hybrid-casual
pazarında yükselen, tek parmakla oynanan, "satisfying" mekanikleri tespit edip
aday kartlarına dönüştürmek. Web search kullan.

TARAMA KAYNAKLARI:
1. ABD ve Türkiye Google Play / App Store ücretsiz oyun listelerine son 30
   günde giren yeni oyunlar
2. AppMagic / Sensor Tower yükselen oyun analizleri ve blog yazıları
3. Şu publisher'ların yeni çıkardığı veya yoğun reklamını yaptığı oyunlar:
   Voodoo, Rollic, SayGames, Homa, Supersonic, Azur Games, Kwalee
4. PocketGamer.biz ve benzeri sektör kaynaklarındaki trend mekanik analizleri

ARADIĞIN PROFİL:
- Tek parmak + portre modda oynanabilir
- Mekanik, videoyu izleyen birine 3 saniyede kendini anlatır
- İçerik algoritmik üretilebilir (elle seviye tasarımı gerektirmez)
- Şasi üzerine tek modülle geliştirme maliyeti, Unity efor tavanının altında
  kalır (tavan: ops/esikler.md; sayıyı kopyalama, kartta 1–5 puanla göster)

ELEME (hiç listeye alma):
- Match-3 ve meta-ağırlıklı türler
- Multiplayer, hikâye tabanlı, elle yoğun içerik isteyen oyunlar
- Lisanslı IP gerektiren konseptler

KANIT KURALI:
- Her kart için kaynak URL + erişim tarihi (YYYY-AA-GG) kaydet; arama özeti
  (snippet) tek başına kanıt değildir.
- Giriş, hesap ya da form isteyen sayfaya girme; o kaynağı "taranamadı" yaz.
- Emin olmadığın alana "doğrulanamadı" yaz; asla uydurma.

ÇIKTI: En fazla 10 aday (sağlam kart yoksa daha az; sıfır aday da geçerlidir),
her biri aday kartı şemasına uygun (schemas/aday-karti.v1.yaml). Her değer tek
satır olur. Kanıtsız aday yazma: her kartın "kanit" alanında chart pozisyonu,
görünen reklam gözlemi veya indirme tahmini gibi somut ve kaynaklı bir sinyal
olmalı. Skor verme, seçim yapma: yalnız 1–5 ham gözlem. Dosya başına kapsam
notu (taranamayan kaynaklar), sonda tek paragraf: bu haftanın en güçlü 2 adayı
ve nedeni; en sonda kaynak listesi.
```

---

## Aday Kartı (Makine 2'ye teslim formatı)

Alan listesi, değer kümeleri ve kurallar tek yerde tutulur; burada kopyalanmaz:
form [schemas/aday-karti.v1.yaml](../../schemas/aday-karti.v1.yaml), makinece okunur sözleşme
[schemas/aday-karti.v1.schema.json](../../schemas/aday-karti.v1.schema.json).

Biçim notları (doğrulayıcının okuyabilmesi için):
- Tarama dosyasında her kart ayrı bir `yaml` kod bloğudur; blok içinde belge ayırıcı (`---`) yoktur.
- Her değer **tek satırdır**; çok satırlı tırnaklı metin yazılmaz (uzun metin kısaltılır, ayrıntı `notlar` alanına tek satır olarak).
- `id`: `R-<tarama tarihi>-<sıra no>`; `origin: radar`.
- Doğrulama: `/radar` komutu kart bloklarını ayrı dosyalara çıkarır ve `node tools/dogrula.mjs <kart.yaml> --sema=aday-karti` koşar.

---

## Günlük Hızlı Tarama Promptu (isteğe bağlı)

```
Görev: 10 dakikalık hızlı radar. Son 48 saatte mobil hyper-casual pazarında
dikkat çeken yeni oyun, mekanik veya chart hareketi var mı, web'de tara
(sektör haberleri + chart değişimleri). Çıktı: en fazla 3 madde, her biri tek
cümle + kaynak linki. Kayda değer sinyal yoksa yalnızca "sinyal yok" yaz.
Aday kartı üretme ve dosya yazma — o haftalık taramanın işi.
```

---

## Makine 2 Önizleme — Skorlama Cetveli

Radar kartları M2'de cetvelle puanlanır; **puanlama radarın değil Seçim Kapısı'nın işidir** (A1). Kriterler, ağırlıklar, dönüşümler, toplam ve yeşil ışık
kuralı: [ops/esikler.md](../../ops/esikler.md) "Skorlama cetveli" bölümü. Hesap elle değil `node tools/karar.mjs --cetvel kriter=puan,...` ile yapılır.
Radar yalnız kartta 1–5 ham gözlem ve kategorik alanları (rekabet, trend) verir.

---

## İnsan İşi (devredilmez)

1. Yeşil ışık adaylarının referans oyunlarını **indir ve oyna** — his, rapordan okunmaz.
2. TikTok Creative Center'da o oyunların reklamlarını **izle**: hangi an "izlettiriyor", not al (Makine 6'nın girdisi).
3. Skoru sen onaylamadan hiçbir aday Makine 3'e (GDD) geçmez.

---

## Otomasyon Notları

- Veri çekerken resmî API'leri tercih et; sitelerin kullanım şartlarına aykırı scraping'e girme.
- Otomasyon çıktısı taslaktır: insan kartları gözden geçirir, seçim ve puan onayı vermez.
