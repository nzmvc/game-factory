# Eşikler — Tek Doğruluk Kaynağı

> **Bu dosya tartışılmaz ve yalnız Nazım onayıyla değişir.**
> Başka dosyaya kopyalanmaz — link verilir. Karar mantığı LLM'e bırakılmaz;
> A7 raporu bu tabloyla deterministik karşılaştırma yapar.

Sayılar [esikler.json](esikler.json) dosyasında durur; aşağıdaki üç tablo ondan `node tools/karar.mjs --uret` ile üretilir (elle düzenlenmez), değişiklik yalnız Nazım onayıyla yapılır ve eşitlik `node tools/karar.mjs --kontrol` ile denetlenir. Makine okunur biçim ve okuma kuralı 2026-12-02'de eklendi; eşik değerleri değişmedi (aşağıdaki "Kaynak" satırı eski eşik tarihini korur).

**Son güncelleme:** 2026-11-23 · Kaynak: [main_analysis](../docs/strategy/main_analysis.md) §5 (v1.1, onaylı) + [Toy Pile Hybrid-Casual ekonomi](../games/toy-pile/hybrid-casual-economy-v1.md)

---

## Metrik eşikleri

<!-- uretilir:metrikler:basla -->

| Metrik / Kural | Eşik |
|---|---|
| CPI (mobil test) | < $0.40 hedef · < $0.30 mükemmel |
| Web Prototip CPI | < $0.40 (Unity port tetikleyicisi) |
| Reklam CTR | > %1.5–2 |
| D1 retention | > %45 |
| D7 retention | > %15–20 |
| İlk gün playtime | > 15–20 dk |
| LTV (Lifetime Value) | > $0.50 (veya > CPI) |
| ARPU (Avg. Revenue Per User) | > $0.45 |
| IAP Gelir Oranı | Toplam gelirin ≥ %20–30'u |

<!-- uretilir:metrikler:bitis -->

> **Uygulama notu (2026-11-23):** LTV, ARPU ve IAP gelir oranı hedefleri Hybrid-Casual
> M7 karşılaştırma alanlarıdır; web stub etkileşimi gelir kanıtı değildir. Gerçek gelir
> cohort'u yoksa sonuç `doğrulanamadı` yazılır ve insan kararı beklenir.

## Okuma kuralı

> Yön: Nazım, 2026-12-02 oturum yanıtı ("alt sınır çizgidir"); [ADR-0010](../docs/decisions/ADR-0010-makinece-okunur-esik-ve-sozlesme.md), taslak. Eşik **değerleri** değişmedi; yalnız tabloların nasıl okunacağı yazıldı.
> Makine karşılığı: `node tools/karar.mjs <test-sonucu.json>` (parametreler `esikler.json` → `okuma_kurali`).
>
> **Yanıtın kapsadığı:** madde 1, madde 3 ve madde 5'teki sayım (tam 1 kırmızı, 2 ve üzeri, eksik metrik).
> **Ajan yorumu, ayrıca onay bekler ([ACTIONS](../ACTIONS.md) F-143):** madde 2'deki LTV okuması, madde 4 (sayılan
> metrik kümesini planın belirlemesi), madde 5'in son satırı (tek kırmızı ile eksik metrik birlikteyse "doğrulanamadı")
> ve madde 6 (M6-Web sinyal eşlemesi). Betik bugün bu yorumlarla çalışır.

1. **Geçme çizgisi gevşek uçtur.** Aralıklı eşikte ilk (gevşek) sayı geçme çizgisidir: CTR için `> %1.5–2`
   satırında CTR > %1.5 yeşildir. Öbür uç (%2) yalnız **"güçlü"** etiketidir; yeşili kırmızıya çevirmez ve
   öneriyi değiştirmez. (CPI'da: < $0.40 yeşil, < $0.30 "mükemmel".)
2. **İşleçler tabloda yazıldığı gibi uygulanır.** `>` ve `<` katıdır, `≥` değildir: CTR tam %1.5 ise kırmızıdır.
   Yalnız `≥` yazan satırda (IAP gelir oranı) eşitlik yeşildir. LTV'deki "veya > CPI": çizgiyi geçemese de
   ölçülen CPI'yı aşıyorsa yeşildir; CPI ölçülmemişse sonuç "veri yok" olur.
3. **Kırmızı = çizgiyi geçemeyen metrik**, yeşil = geçen. **Eksik metrik** (değer yok ya da `null`) "veri yok"
   sayılır: ne yeşil ne kırmızıdır, tahminle doldurulmaz.
4. **Hangi metriklerin sayılacağını test planı testten ÖNCE yazar** (`plan.olculecek`,
   [test-sonucu şeması](../schemas/test-sonucu.v1.json)). Karşılaştırma yalnız bu listeye bakar; sayılan metrik
   kümesi testten sonra değiştirilmez.
5. **Öneri (karar mantığı, M7):**
   - sayılan metriklerin hepsi yeşil → **BÜYÜT**
   - **tek zayıf = tam 1 kırmızı** → **DÜZELT** (oyun başına 1 hak). DÜZELT hakkı daha önce kullanılmışsa
     tek kırmızı **ÖLDÜR tartışması** açar ([WORKFLOW §2](../WORKFLOW.md))
   - **çoklu kırmızı = 2 ya da daha fazla kırmızı** → **ÖLDÜR** (eksik metrik bu sonucu değiştirmez)
   - bunların dışında en az bir metrik "veri yok" ise öneri **"doğrulanamadı, insan kararı"** olur
     (ör. tek kırmızı + eksik metrik de buna girer).
6. **M6-Web'de çıktı karar değil kapı sinyalidir** ("Unity Port Kapısı" satırı): sayım aynıdır; hepsi yeşil →
   "sinyal var", en az 1 kırmızı → "sinyal yok", kırmızı yok ama eksik metrik var → "doğrulanamadı".
   "Veya açık insan onayı" notu her zaman geçerlidir.

## Kapı kuralları

<!-- uretilir:kapilar:basla -->

| Kapı | Kural |
|---|---|
| Yeşil ışık (M2) | Cetvel toplamı **≥ 50/70** VE hiçbir kriter 1–2 puan değil (kritik zayıflık vetosu) |
| GameBrief kapısı (M2→M3) | Completion score **≥ 90** — altında M3 çalıştırılmaz |
| Web Prototip tavanı (M5-Web) | **≤ 48 saat efor** |
| Unity Geliştirme tavanı (M5-Unity) | **≤ 2 hafta efor** / prototip |
| Unity Port Kapısı (M6-Web) | Web Prototip CPI < $0.40 veya açık insan onayı |
| Karar mantığı (M7) | Hepsi yeşil → **BÜYÜT** · tek zayıf → **DÜZELT** (oyun başına 1 hak) · çoklu kırmızı → **ÖLDÜR** |

<!-- uretilir:kapilar:bitis -->

## Skorlama cetveli (M2 — 70 puan)

<!-- uretilir:cetvel:basla -->

| Kriter | Ağırlık | Dönüşüm |
|---|---|---|
| 3 saniye okunabilirlik | ×3 | 1–5 puan |
| Geliştirme maliyeti | ×3 | 1–5 (ucuz = yüksek puan) |
| Juice potansiyeli | ×2 | 1–5 |
| Reklam izlenebilirlik | ×2 | 1–5 |
| Rekabet yoğunluğu | ×2 | düşük=5 · orta=3 · yüksek=1 |
| Trend ivmesi | ×2 | yükseliyor=5 · plato=3 · düşüşte=1 |

<!-- uretilir:cetvel:bitis -->

## Kayıtlı istisnalar

| Tarih | İstisna | Sigorta |
|---|---|---|
| 2026-07-11 | Toy Pile 53/70 ile bilinçli override (Nazım) | M6 CPI testi — sonuç kötüyse âşık olma lüksü yok; tekrarı otomatik değildir |

## Fallback kuralları

- Google Play yeni hesap kısıtı store sayfasını geciktirirse: **CTR-proxy testi** —
  video kreatif yayınla, CTR/CPC ölç. CTR eşiği (>%1.5) Faz 1'de karar verdirir;
  CPI eşiği soft launch aşamasında uygulanır.
