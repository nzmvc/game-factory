# Roller & RACI

**Son güncelleme:** 2026-12-02 · Kaynak: [main_analysis](../docs/strategy/main_analysis.md) §1.4 (v1.1, onaylı; iki kişilik ekip varsayımı tarihî kayıttır) · Güncel model: [ADR-0012](../docs/decisions/ADR-0012-tek-insan-ajan-operator.md) (taslak) · İlkeler ve kapı listesi: [HUMAN_ROLES.md](../HUMAN_ROLES.md)

R = yapar · A = tek karar sahibi · C = danışılır. Fabrikada tek insan vardır; ajan hazırlar, Nazım onaylar ve imzalar. Ajan dizini: [AGENT_ROLES.md](../AGENT_ROLES.md).

| Makine / Kapı | Ajan | Nazım |
|---|---|---|
| M1 Radar (haftalık tarama + aday kartları) | **R** (A2) | **A** — referans oyunları bizzat oynar |
| M2 Seçim (70'lik cetvel skorlaması) | R (A1 hazırlar) | **A — yeşil ışık** |
| M3 GDD · M4 Görsel | R (A3, A4; pazar/rakip girdisi A2'den) | **A** (onay) |
| M5 Kod (web prototip + Unity + cihaz) | R (A5) | **A — web his onayı, cihazda game feel** |
| M6 Test (kreatif · test planı · kampanya taslağı · pano) | R (A6) | **A — bütçe ve kanal onayı** |
| M7 Veri & İnfaz | **R** — eşik karşılaştırması betikte; rapor ayrı bağlamda `a7-infaz` | **A — nihai karar** |
| M8 ASO (keyword, lokalizasyon) | R (A8) | **A — yayın onayı** |
| Game feel | — (ölçemez) | **A — son söz** |
| Eşik / değişmez kural değişikliği | C (öneri, ADR taslağı) | **A** |

## Yazma alanları

Ajan başına okuma/yazma yetkisi: [AGENTS.md](../AGENTS.md) §3. Alan sahipliği:

| Alan | Yazan | Onaylayan |
|---|---|---|
| `radar/` · `games/*/test/` · `ops/kill-log.md` | Ajan (A2, A6, A7) | Nazım |
| `ops/esikler.md` · `GAME_FACTORY.md` §4 · strateji | Yalnız Nazım onayıyla | Nazım |
| `CONTEXT.md` · `ACTIONS.md` | Her ajan/insan (oturum ritüeliyle) | — |

## Açık maddeler

- **İmza modeli ve ortaklık mutabakatı:** tarihî kayıtta (son tarih 21 Temmuz 2026) geçici varsayılan "test bütçesini ödeyen imzalar" idi; G9'a kadar yazılı asgari mutabakat (kim ödüyor + gelir/IP modeli yayından önce netleşecek) aranıyor, yoksa G10 testi başlamayacaktı: **tarih kayar, para kaymaz.** Tek insan modeliyle bu maddenin nasıl kapanacağı Nazım'ın kararıdır: [HUMAN_ROLES.md](../HUMAN_ROLES.md) §6.
- Eski ikinci insan rolünün saat bütçesi maddesi (öncelik: kreatif analizi → test altyapısı → radar) rol kalktığı için konusuz kaldı; sıra bilgisi tarihî kayıt olarak [main_analysis](../docs/strategy/main_analysis.md) §1.4'te durur.
