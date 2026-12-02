# game-docs/ — Oyun Doküman Seti Şablonu (00–17)

**Son güncelleme:** 2026-12-02 · Numaralar ve makine eşlemesi sabittir ([ADR-0005](../../docs/decisions/ADR-0005-sablon-tabanli-oyun-dokumantasyonu.md)); web-önce düzeni: [ADR-0011](../../docs/decisions/ADR-0011-m5-web-once-kahraman-an.md), [ADR-0007](../../docs/decisions/ADR-0007-web-unity-eszamanlilik.md).

Oyun reposunun `docs/` klasörüne kopyalanır. **Set istasyon istasyon kopyalanır, tek seferde değil:** §1 ve §2 belgeleri web prototipin yaşadığı oyun reposunun `docs/` klasörüne, §3 belgeleri Unity geçişinde (GameFactory `WORKFLOW.md` §3, aşama 7) açılır ve doldurulur.
Bu README fabrikaya aittir; oyun reposuna kopyalanmaz.
Her belgenin başındaki "Açılış istasyonu" satırı (varsa) bu tabloyla aynıdır; çelişirse bu README doğrudur.

Sıra şudur: önce kahraman an (M5-Web), onun kaydıyla kreatif testi (M6-Web), sinyal geçerse döngünün kalanı ve Unity portu. Aşama durumu bu belgelerde tutulmaz; durum GameFactory `ops/hat-panosu.md`'dedir.
Eşik ve kapı sayıları da burada yazılmaz; yalnız GameFactory `ops/esikler.md`'dedir.

## 1. Açılışta ve M5-Web / M6-Web'de açılanlar (kahraman an)

| # | Dosya | Makine | Üreten | Ne zaman dolar |
|---|---|---|---|---|
| 00 | [00-DEVFLOW.md](00-DEVFLOW.md) | Genel | A9/insan | Açılışta; durum içermez, akış tarifidir |
| 04 | [04-GDD.md](04-GDD.md) | M3 | A3 | Yeşil ışık sonrası; GDD onayı Nazım'ındır |
| 14 | [14-BACKLOG.md](14-BACKLOG.md) | Genel | insan+ajanlar | Açılışta; sürekli |
| 05 | [05-GAME_MECHANICS.md](05-GAME_MECHANICS.md) | M3 → M5-Web | A3 (A5 uygular) | M5-Web'de yalnız kahraman anın satırları; kalanı sinyal sonrası |
| 09 | [09-SCREEN_DESIGN.md](09-SCREEN_DESIGN.md) | M4 | A4 | M5-Web'de §1–§4 (kahraman anın ekranı); §5 asset listesi gerektiği kadar |
| 10 | [10-JUICE_GUIDE.md](10-JUICE_GUIDE.md) | M4 | A4 | M5-Web'de yalnız kahraman anın juice'u |
| 16 | [16-WEB_PROTOTYPE.md](16-WEB_PROTOTYPE.md) | M5-Web | A5 (Web) hazırlar, Nazım onaylar | Web prototip başlarken; çıkış kanıtı M5-Web çıkışıdır |
| 12 | [12-CPI_TEST_PLAN.md](12-CPI_TEST_PLAN.md) | M6-Web | A6 hazırlar, Nazım onaylar | K1–K3 kaydıyla birlikte; **plan testten önce yazılır** |

## 2. M6-Web sinyali geçtikten sonra açılanlar (döngünün kalanı, web'de)

Sinyal geçmezse bu belgeler açılmaz; karar M7'ye gider (GameFactory `ops/esikler.md`, Kapı kuralları).

| # | Dosya | Makine | Üreten | Ne zaman dolar |
|---|---|---|---|---|
| 02 | [02-EVENT_SCHEMA.md](02-EVENT_SCHEMA.md) | M0 | A5 | Döngünün kalanı yazılırken (fabrika standardı + oyun ekleri) |
| 06 | [06-LEVELGEN.md](06-LEVELGEN.md) | M3 | A3+A5 | Sinyal sonrası, içerik yazılırken |
| 07 | [07-SCORING_AND_ECONOMY.md](07-SCORING_AND_ECONOMY.md) | M3 | A3 | Sinyal sonrası, ekonomi yazılırken |
| 08 | [08-SCREEN_FLOW.md](08-SCREEN_FLOW.md) | M4 | A4 | Sinyal sonrası, menü / sonuç / ayar akışı yazılırken |

## 3. M5-Unity'den itibaren açılanlar

Unity Port Kapısı aşıldıktan sonra. Bu noktadan sonra "web önde, Unity izler": parite ve borç [17-WEB_UNITY_PARITE.md](17-WEB_UNITY_PARITE.md)'de tutulur.

| # | Dosya | Makine | Üreten | Ne zaman dolar |
|---|---|---|---|---|
| 01 | [01-ARCHITECTURE.md](01-ARCHITECTURE.md) | M0 | A5 | Şasi kurulumunda (M5-Unity başında) |
| 03 | [03-NEW_GAME_FROM_CHASSIS.md](03-NEW_GAME_FROM_CHASSIS.md) | M0 | A5 | Şasi ile gelir (oyundan bağımsız) |
| 11 | [11-MOBILE_TEST_GUIDE.md](11-MOBILE_TEST_GUIDE.md) | M5-Unity | A5 | İlk cihaz build'inde |
| 17 | [17-WEB_UNITY_PARITE.md](17-WEB_UNITY_PARITE.md) | M5-Unity | A5 | Unity portu başlarken; parite ve Unity borcu |
| 12 | [12-CPI_TEST_PLAN.md](12-CPI_TEST_PLAN.md) | M6-Unity | A6 hazırlar, Nazım onaylar | Cihazda his onayı sonrası; **yeni tarihli yeni plan** (M6-Web planı değiştirilmez) |
| 13 | [13-QA.md](13-QA.md) | M7 | A5 | Build hattı kurulurken |
| 15 | [15-RELEASE_CHECKLIST.md](15-RELEASE_CHECKLIST.md) | M8 | A8 | Yalnız BÜYÜT kararı sonrası |

## Kurallar

- `<...>` alanlarını doldur; erken aşamada bilinmeyene "TBD (dolacağı aşama)" yaz. Varsayılan değer uydurma; bilinmeyen alan boş kalır.
- Kopyalarken her belgedeki `<YYYY-AA-GG>` yer tutucusunu doldur ve "ŞABLON sürümü" yorumunu sil.
- Şablondan sapma "**Bilinçli sapma:**" notuyla kaydedilir.
- Linkler göreli. GameFactory dosyalarına atıf (`ops/esikler.md`, `WORKFLOW.md` vb.) metin olarak yazılır; yol çözümü için bkz. [../README.md](../README.md).
- Eşik, kapı sayısı ve fiyat bu belgelerde tekrarlanmaz; GameFactory `ops/esikler.md`'ye atıf verilir.
- Bütçe ve kanal onayı Nazım'ındır; ajan kampanya kurmaz, etkinleştirmez, hiçbir harcama ya da yayın adımını başlatmaz.
