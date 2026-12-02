# games/ — Oyun Kayıt Defteri

**Son güncelleme:** 2026-12-02

Fabrikadan geçen her oyunun karar/doküman kaydı. **Kod burada yaşamaz** — her oyunun
kendi Unity reposu vardır ([ADR-0001](../docs/decisions/ADR-0001-iki-repo-modeli.md)).

## Kayıt defteri

**Hat verisine alınan oyunun hat konumu burada tutulmaz.** M0 → M8 üzerindeki yeri, açık insan kapısı ve
bekleme süresi: [ops/hat-panosu.md](../ops/hat-panosu.md) (kaynak [ops/hat-durumu.json](../ops/hat-durumu.json);
[ADR-0008](../docs/decisions/ADR-0008-geri-besleme-ve-hat-panosu.md)). O oyunların "Hat konumu" hücresi panoya
işaret eder. Hat verisinde kaydı olmayan oyunun hücresi, kaydı açılana kadar olduğu gibi kalır.

| Oyun | Durum | Hat konumu | Oyun reposu | Brief | Karar |
|---|---|---|---|---|---|
| [Toy Pile](toy-pile/) | 🟢 Aktif (Faz 1) | M4 🟡 (asset kaplama) | `game-toy-pile` | [gdd-lite.md](toy-pile/gdd-lite.md) | Yeşil ışık 53/70 override (2026-07-11) |
| [Arrow Puzzle](arrow-puzzle/) | 🟢 Aktif (Faz 1) | [pano](../ops/hat-panosu.md) | `game-arrow-puzzle` *(doküman klasörü; git deposu değil)* | [brief.md](arrow-puzzle/brief.md) | Yeşil ışık 63/70 (2026-07-14) |
| [Çekçek](cleaner/) | 🟢 Aktif (Faz 1) | [pano](../ops/hat-panosu.md) | `game-cleaner` *(web prototip + Unity projesi aynı repoda)* | [brief.md](cleaner/brief.md) | Yeşil ışık 59/70 — rekabet vetosu override (2026-11-24) |

Durumlar: 🟢 Aktif · 🔵 BÜYÜT (soft launch/yayın) · 🟡 DÜZELT (tek hak) · ⚫ ÖLDÜRÜLDÜ (kill-log'a bakınız) · ⚪ Beklemede

## Oyun klasörü standardı

```
games/<oyun-adi>/
├── README.md        # durum kartı: linkler, kapı geçmişi, oyuna özgü notlar (hat konumu panoda)
├── brief.md         # GameBrief (schemas/gamebrief.v1.json şemasına uygun)
├── gdd.md           # M3 çıktısı (şablon: templates/game-docs/04-GDD.md)
├── reviews/         # uzman review paketi (A10–A16): <uzman>-review.md
├── gorsel/          # M4 görsel referanslar (HTML/JPG/PNG)
├── test/            # M6 kreatif brief'leri + test planı + test sonuçları + M7 karar raporu
└── aso/             # M8 store paketi (yalnız BÜYÜT sonrası)
```

Yeni oyun açma prosedürü: [WORKFLOW.md](../WORKFLOW.md) §3 veya `/new-game <isim>`.
Oyun öldürüldüğünde klasör **silinmez**; README'sine karar linki eklenir, dersler
[ops/kill-log.md](../ops/kill-log.md)'a işlenir. Oyunun [geri besleme defterindeki](../ops/geri-besleme.md)
`yeni` satırları ayıklanmadan oyun kapanmış sayılmaz (`/retro <oyun>`).
