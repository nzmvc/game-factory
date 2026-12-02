# HUMAN_ROLES — İnsan Görevleri ve Onay Mekanizmaları

**Son güncelleme:** 2026-12-02 · RACI tablosu: [ops/roller.md](ops/roller.md) · Gerekçe: [ADR-0012](docs/decisions/ADR-0012-tek-insan-ajan-operator.md) (taslak)

Fabrika otonom görünse de para, yayın ve his kararları insandadır.
Bu dosya insan/AI iş bölümünün, insan kapılarının ve onay mekanizmasının tek kaynağıdır.

---

## 1. Ekip

Fabrikada tek insan vardır. Ajan hazırlar, Nazım onaylar ve imzalar. Yazım: **"Çalıştıran: ajan · Onaylayan: Nazım"**.

| Kim | Rol | Sahiplik |
|---|---|---|
| **Nazım** | Producer; fabrikadaki tek insan | M0/M5 (şasi + kod), game feel son sözü, **tüm ✔ kapıları (tek imza)** |
| **Ajanlar** | Hazırlayıcı | M1 radar, M2 skorlama hazırlığı, M6 test/pano, M7 raporu, M8 paketi, kill-log: hazırlar, onay ve imza Nazım'da ([AGENT_ROLES.md](AGENT_ROLES.md)) |

İlkeler (tartışmaya kapalı):
- **Her kapının tek karar sahibi (A) vardır.** Danışılır, oylanmaz — komite hyper-casual hızını öldürür.
- **İnşa eden infaz etmez.** Eşik karşılaştırmasını betik yapar; M7 raporu inşa oturumundan ayrı bağlamda çalışan `a7-infaz` alt ajanından çıkar; nihai karar tek imzada. Ayrı bağlam ayrı insan değildir: rapordaki sayılar betikten gelir, ajan yalnız yorum bölümünü yazar.
- **Para tek imzada.** Ajanın kampanya taslağını hazırlama yetkisi var; kampanyayı kurmak, etkinleştirmek ve harcamayı başlatmak yalnız Nazım'dadır.
- **Game feel devredilemez, son söz Nazım'da.** Oyunu cihazda (web prototipte web üzerinde) bizzat oynar; ajan ölçemez.

## 2. Devredilemez insan görevleri

1. **Yeşil ışık onayları** (M2) — hangi fikre kaynak akacağı.
2. **Para harcama kararları** (M6 bütçe ve kanal, UA ölçekleme).
3. **Game feel** — juice'un tuttuğu ancak telefonda parmakla hissedilir; ajan ölçemez.
4. **Nihai infaz kararı** (M7) — rapor ajandan, imza Nazım'dan.
5. **Yayın onayı** (M8) ve store hesap işlemleri.
6. Referans oyunları **bizzat indirip oynamak** (his rapordan okunmaz).
7. Eşik ve değişmez kural değişiklikleri (ops/esikler.md, GAME_FACTORY.md §4).
8. **Zamanlama:** hat bekçisini ve haftalık radarı zamanlamak (bugün her koşu elle başlar; bkz. [WORKFLOW.md](WORKFLOW.md) §8).

## 3. AI görevleri (ajan katmanı)

Tarama, skorlama hazırlığı, GDD/stil/kreatif/ASO üretimi, kod (oyun reposunda),
eşik karşılaştırma raporları, doküman bakımı. Sınırlar: [AGENTS.md](AGENTS.md) §3.

## 4. İnsan kapıları ve onay mekanizması

Kapıların listesi bu tablodadır. Aşama sırası ve geçiş koşulları [WORKFLOW.md](WORKFLOW.md) §1–§2, §7'dedir; hangi oyunun hangi kapıda ve kaç gündür beklediği [ops/hat-panosu.md](ops/hat-panosu.md)'dedir.

| Kapı | İstasyon | Ajanın hazırladığı paket |
|---|---|---|
| Mimari onayı | M0 | Şasi şablonu ve gereksinim özeti |
| ✔ Yeşil ışık | M2 | Skor tablosu (cetvel + veto) + GameBrief |
| GDD onayı | M3 | `gdd.md` + psikoloji spesifikasyonu denetimi |
| Stil onayı | M4 | Stil rehberi + asset listesi + görsel referanslar |
| ✔ Web his onayı | M5-Web | Build + teknik QA + uzman review paketi + kahraman an + 15 sn kayıt; Nazım prototipi bizzat oynar, gerekirse tek polish kapsamını kaydeder |
| ✔ Bütçe ve kanal onayı | M6-Web | Kreatif brief + test planı + kampanya taslağı belgesi |
| ✔ Unity Port Kapısı | M6-Web → M5-Unity | M6-Web sinyalinin eşik karşılaştırması; insan onayı + M6 sinyali birlikte aranır |
| Cihazda game feel | M5-Unity | Cihaz build'i + QA çeklisti + web ↔ Unity parite sonucu |
| ✔ Bütçe onayı | M6-Unity | Gameplay kaydından kreatifler + mobil kampanya taslağı |
| ✔ Nihai infaz | M7 | Karar raporu (ÖLDÜR / DÜZELT / BÜYÜT önerisi, betik sayılarıyla) |
| Yayın onayı | M8 | Store paketi + release checklist |

**Kademe notu.** Mimari, GDD ve stil onayı [ADR-0009](docs/decisions/ADR-0009-otonomi-kademeleri.md)'da Kademe 1'e (bildir ve ilerle) önerilmiştir; ADR taslaktır ve Kademe 1 ayrıca onay bekler. Onaylanana kadar bu üç onay da insan kapısıdır.

Her ✔ kapısında akış aynıdır:

1. Sorumlu ajan **karar paketi** hazırlar: veri + eşik karşılaştırması + öneri + riskler; kapı kartı biçimi ve ajan raporu: [WORKFLOW.md](WORKFLOW.md) §8.
2. Karar sahibi (Nazım) paketi inceler; gerekirse soru turu (A1 üzerinden).
3. Karar verilir: **onay / red / şartlı onay**. Sözlü onay yeterli değildir —
   [DECISIONS.md](DECISIONS.md)'ye tarih + karar + gerekçe satırı düşülür.
4. Onaysız adım "tamamlandı" sayılmaz; para harcayan adım onaysız **başlatılamaz**.

## 5. Review süreçleri

| Ne | Kim inceler | Sıklık |
|---|---|---|
| Radar çıktısı + hafta planı | Nazım, ajan raporuyla | Haftalık (Pzt, 20 dk) |
| Metrik panosu | Ajan sunar, Nazım karar | Haftalık (Cmt) |
| Game feel | Nazım, bizzat oynar | Her build sonrası |
| Doküman/şema tutarlılığı | A9 raporlar, Nazım onaylar | Aşama kapanışlarında |
| Ajan çıktı kalitesi | Sonraki aşamanın ajanı (şema kontrolü) | Her teslimde |

## 6. Açık maddeler

- **İmza modeli geçici varsayılandı** (test bütçesini ödeyen imzalar; iki kişilik ekip varsayımı; kalıcı karar son tarihi **21 Temmuz 2026 (G9)**, bkz. [docs/strategy/main_analysis.md](docs/strategy/main_analysis.md) §1.4). Tek insan modeli ([ADR-0012](docs/decisions/ADR-0012-tek-insan-ajan-operator.md), taslak) bu varsayımı değiştirir; ortaklık, gelir/gider ve IP mutabakatının yayından önce nasıl kapatılacağı Nazım'ın kararıdır ve bu dosyada yazılı değildir.
- ADR-0012 taslaktır. Onaylanana kadar yukarıdaki yazım ve rol dağılımı yön olarak geçerlidir, kayıtlı karar değildir.
