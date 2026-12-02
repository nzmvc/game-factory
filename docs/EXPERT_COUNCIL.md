# GameFactory — Uzman Konseyi

**Durum:** Operasyon taslağı  
**Tarih:** 2026-11-26  
**Son güncelleme:** 2026-12-02  
**Amaç:** Psikoloji, tasarım, teknik geliştirme, gamification, monetization, oyuncu segmentleri ve trend uzmanlığını M0–M8 üretim hattına bağlamak.

## 1. Konseyin rolü

Uzman ajanlar GameFactory’de ayrı bir karar katmanı değildir. Bunlar A1–A9 üretim ajanlarına yatay danışmanlık veren, görüşlerini kanıt ve risk formatında dosyaya bırakan uzmanlardır.

```text
Üretim ajanı = işi yürütür ve teslim eder
Uzman ajanı = ilgili riski ve fırsatı inceler
İnsan kapısı = kararı verir
```

Uzman görüşleri birbirine karşı oy sayılmaz. Her görüşün ağırlığı, ilgili makinedeki risk alanına göre belirlenir. Çelişki varsa A1 görüşleri özetler; karar yine insanındır.

## 2. Uzman ajanlar

| Kod | Uzman | Ana sorusu | Birincil makineler | Çıktı |
|---|---|---|---|---|
| A10 | Davranış / Psikoloji | Oyuncu ilk saniyelerde ne anlıyor, ne hissediyor, neden devam ediyor? | M2, M3, M4, M5, M6 | `a10-psychology-review.md` |
| A11 | Gameplay Designer | Core loop, kontrol, zorluk ve tekrar oynama doğru mu? | M2, M3, M5, M7 | `a11-gameplay-review.md` |
| A12 | Technical Game Developer | Mekanik prototip tavan içinde güvenilir, taşınabilir ve performanslı mı? | M0, M5, M7 | `a12-technical-review.md` |
| A13 | Gamification / Economy | İlerleme, hedef, ödül ve near-miss oyuncuyu destekliyor mu? | M3, M5, M7, M8 | `a13-gamification-economy-review.md` |
| A14 | Monetization / UA | Para kazanma önerisi core loop’u bozmadan test edilebilir mi? | M3, M6, M7, M8 | `a14-monetization-ua-review.md` |
| A15 | Gamer Panel | Farklı yaş ve deneyim segmentleri oyunu nasıl okuyor? | M3, M5, M6 | `a15-gamer-panel-review.md` |
| A16 | Trend Researcher | Mekanik ve tema güncel pazar sinyaliyle uyumlu mu? | M1, M2, M6 | `a16-trend-review.md` |

**Çalıştırma.** Uzmanlar tek bir alt ajanla ([`konsey`](../.claude/agents/konsey.md)) koşar; hangi uzman olduğu girdide verilir. Giriş komutu [`/konsey`](../.claude/commands/konsey.md) `<A10..A16> <oyun> [makine]`; birden çok uzman ayrı bağlamda paralel çalışır. Ortak prosedür: [agents/uzman-konseyi/spec.md](../agents/uzman-konseyi/spec.md).

A15 gerçek insan araştırmasının yerine geçmez. Ajan, yaş segmentlerini simüle eden hipotezleri ve test sorularını hazırlar. Gerçek oyuncu gözlemi insan kapısında yapılır.

## 3. Yaş ve oyuncu segmentleri

A15 her oyunu en az şu hipotez segmentleriyle inceler:

- **8–12 yaş:** hızlı görsel okuma, düşük metin toleransı, koleksiyon ve tekrar.
- **13–17 yaş:** hız, paylaşım, meydan okuma, görünür statü.
- **18–34 yaş:** satisfying loop, kısa oturum, ilerleme ve kişiselleştirme.
- **35+ yaş:** anlaşılabilirlik, rahatlatıcı ritim, düşük ceza, net sonuç.

Bu segmentler gerçek veri değildir. “Tahmin” veya “test hipotezi” etiketiyle yazılmalıdır. Gerçek kullanıcı görüşüyle karıştırılamaz.

## 4. Makine bazlı uzman katılımı

### M0 — Şasi

- A12: cihaz, build, input ve performans risklerini kontrol eder.
- A11: şasinin core loop’u gereksiz yere sınırlayıp sınırlamadığını inceler.

### M1 — Pazar Radarı

- A16: trend sinyali, tema, mekanik ve rakip yoğunluğu araştırır.
- A14: rakip monetization ve reklam kreatif kalıplarını sınıflandırır.
- A15: hangi yaş segmentinin temayı doğal bulabileceğine dair hipotez üretir.

### M2 — Seçim Kapısı

- A10: psikolojik vaat ve tekrar oynama riski.
- A11: core loop netliği ve 3 saniye okunabilirliği.
- A14: test edilebilir gelir fırsatı ve risk.
- A16: trend momentumu ve doygunluk.
- A1: görüşleri GameBrief’e bağlar.
- İnsan: yeşil ışık kararını verir.

### M3 — GDD

- A10: davranış döngüsü, ödül ritmi, near-miss ve bilişsel yük.
- A11: kontrol, zorluk ve seviye eğrisi.
- A13: ilerleme, görev, ödül ve ekonomi hipotezi.
- A14: monetization yerleşimleri ve kullanıcı deneyimi riski.
- A15: segment bazlı anlaşılabilirlik testleri.
- A3: üretime hazır GDD’yi yazar.
- İnsan: GDD yönünü onaylar.

### M4 — Görsel

- A10: ilk bakışta okunabilirlik, duygu ve dikkat hiyerarşisi.
- A11: görsel feedback’in mekanikle eşleşmesi.
- A15: yaş segmentlerinde renk, yoğunluk ve okunabilirlik hipotezi.
- A4: stil rehberi ve asset planını üretir.
- İnsan: stil onayı verir.

### M5 — Kod / Web ve Unity

- A12: performans, input gecikmesi, determinism, cihaz ve port riski.
- A11: game feel, araç davranışı ve kontrol kalitesi.
- A10: ilk 3 saniye, agency, tatmin ve sürtünme.
- A13: ilerleme ve ödülün oynanışa etkisi.
- A15: segment test senaryosu.
- A5: kodu uygular. Web önde: kapsam kahraman andır (brief `kanca` alanı); his onayı için 15 sn oynanış kaydı alınır.
- İnsan: oyunu bizzat oynar; his kapısını kapatır.

### M6 — Pazarlanabilirlik

- A14: kreatif vaadi, monetization mesajı ve UA riski.
- A10: hook, merak, satisfying an ve duygusal tepki.
- A15: video ilk karesinin segmentlerde okunabilirliği.
- A16: rakip kreatif kalıpları ve trend bağlamı.
- A6: kreatif brief ve test planını üretir; ölçüm sonucunu `.test.json`'a girer. Web önde: M6-Web kaydı bu 15 sn kayıttır ve sonuç Unity Port Kapısı sinyalidir, karar değildir.
- İnsan: bütçe ve kanal onayı verir.

### M7 — Veri ve İnfaz

- A13: ekonomi ve retention sonuçlarını yorumlar.
- A14: gelir ve kullanıcı değeri varsayımlarını ayırır.
- A10: davranışsal sonuçları açıklama olarak raporlar.
- A12: teknik kalite ve performans sonuçlarını doğrular.
- A7: ham veriyi eşik tablosuyla karşılaştırır (`tools/karar.mjs`); karar raporu A7'nindir.
- İnsan: ÖLDÜR / DÜZELT / BÜYÜT kararını verir.

### M8 — ASO ve Yayın

- A14: fiyat, reklam, IAP ve onboarding risklerini kontrol eder.
- A15: store mesajının farklı segmentlerde anlaşılabilirliğini inceler.
- A16: keyword, kategori ve rakip konumlandırmasını araştırır.
- A8: store paketini üretir.
- İnsan: yayın onayı verir.

## 5. Uzman görüş kayıt formatı

Her uzman görüşü aşağıdaki formatta yazılır:

Standart saklama yeri: `games/<oyun>/reviews/<kod>-<ad>-review.md` (§2 tablosundaki dosya adları). Makine teslim paketi
geçici çalışma alanı olabilir; kapanışta review oyun klasörüne taşınır ve ilgili
`CONTEXT.md` / `ACTIONS.md` dosyasından linklenir.

```markdown
# A10 Psychology Review — <oyun> — <makine>

- Tarih:
- Uzman ajan:
- İncelenen çıktı:
- Kanıt:
- Gözlem:
- Hipotez / tahmin:
- Risk seviyesi: düşük | orta | yüksek
- Önerilen deney:
- İnsan kapısında sorulacak soru:
- Karar sahibi: insan / eşik tablosu
```

Kanıt, gözlem, hipotez ve öneri birbirine karıştırılmaz. Gerçek kullanıcı verisi yoksa “doğrulanamadı” veya “tahmin” yazılır.

## 6. Uzmanların karar yetkisi

Uzman ajanlar:

- veto veremez,
- eşik değiştiremez,
- bütçe açamaz,
- kampanya başlatamaz,
- store işlemi yapamaz,
- bir özelliği insan onayı olmadan zorunlu kılamaz.

Uzmanlar risk işaretleyebilir. A1, ilgili görüşleri üretim çıktısına bağlar. A7, veriyi eşik tablosuyla karşılaştırır. Nihai kapı kararı insandadır.

## 7. game-cleaner pilot uygulaması

Game-Cleaner’da ilk uzman paketi:

1. A10: Köpük → çekçek → dökülme döngüsünün psikolojik okuması.
2. A11: `contextual`, `auto-phase`, `manual` mod karşılaştırması.
3. A12: web build, pointer, 390×844 ve capture determinism kontrolü.
4. A13: coin, perfect stroke ve tank near-miss değerlendirmesi.
5. A14: K1–K3 kreatiflerinde hook ve rewarded yerleşimi.
6. A15: 18–34 ve 35+ segmentleri için ilk deney senaryosu.
7. A16: halı yıkama / satisfying cleaning trend ve rakip kreatif bağlamı.

Uzmanlar raporu bıraktıktan sonra Nazım yalnızca oyunu oynar ve kısa insan test kartını doldurur. Kod ajanı görüşleri uygular; karar ajanı oluşturulmaz.

## 8. Çalışma prensibi

```text
Uzman ajanlar görüş üretir
  → üretim ajanı görüşleri teslimata bağlar
  → test ajanı kanıt toplar
  → A7 veriyi eşikle karşılaştırır
  → insan kapısı karar verir
```

GameFactory’nin uzmanlaşması, daha fazla toplantı yaratmak için değil, aynı prototipi farklı risk lenslerinden tek seferde incelemek içindir. Uzman görüşleri kısa, dosya tabanlı, kaynaklı ve deney önerisi içermelidir.
