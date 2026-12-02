# ROADMAP — Faz Planı

**Son güncelleme:** 2026-12-02 · Gün gün plan ve gerekçeler: [docs/strategy/main_analysis.md](docs/strategy/main_analysis.md) §2 · Faz 3a / 3b ayrımı: [ADR-0009](docs/decisions/ADR-0009-otonomi-kademeleri.md) (taslak)

İlke: fazlar **takvimle değil, çıktıyla ve tetikle** ilerler. Sonraki faza geçmek
için önceki fazın "bitti" tanımı sağlanmalıdır.

---

## FAZ 1 — "İlk Oyun Çıkıyor" · 13–22 Temmuz 2026 (10 gün) · **AKTİF**

**Hedef cümle:** *Toy Pile cihazda temiz oynanıyor ve pazarlanabilirlik testi yayında.*

- Kapsam donmuş: tap triple-match + shockwave cascade, şasi-lite. Yeni özellik teklifi = otomatik red.
- İki paralel hat: Nazım M4/M5 (kaplama + game feel) ∥ Analist M1/M6 (kreatif analizi, test altyapısı).
- **Bitti tanımı:** cihazda temiz kurulumdan 10 dk sorunsuz oynanış ✚ test canlı ✚ sonuç panosu hazır.
- Kritik kapılar: G7 game feel (19 Tem) · G9 imza mutabakatı (21 Tem) · G10 bütçe onayı (22 Tem).

## FAZ 2 — "Karar, Standart, İkinci Tur" · 23 Temmuz – 23 Ağustos

1. **M7 kararı (Toy Pile):** analist raporu → Nazım kararı: ÖLDÜR / DÜZELT / BÜYÜT.
   BÜYÜT ise gerçek şasi yatırımı (Firebase, mediation, IAP, consent) + soft launch.
2. M1 radar rutini ajan tarafından işletilir, Nazım onaylar (haftalık; elle başlatılır).
3. **Web-First Prototipleme:** `game-dev` web hattı M5 için devreye alınır (web yığını oyun reposunda seçilir); M5-Web çıkışı his onaylı kahraman an + 15 sn oynanış kaydıdır ([ADR-0011](docs/decisions/ADR-0011-m5-web-once-kahraman-an.md), taslak).
4. **GameBrief v1 kilitlenir** (schemas/gamebrief.v1.json → durum: Kilitli).
5. A1 Producer talimatı v2 (AOS öğrenimleri: state + validation + modlar + completion score).
6. **Prototip #2 hattan geçer** — fabrika iddiasının ispatı ikinci oyundur.
7. Kod ajanı aracı A/B kararı → `uretim.arac` varsayılanı.

## FAZ 3a — "Repo içi çalışır ajanlar" · şimdi (para harcamaz, geri alınabilir)

Gerekçe ve ölçütler: [ADR-0009](docs/decisions/ADR-0009-otonomi-kademeleri.md) (taslak). Kilit yalnız aşağıdaki kapsam için açılır.

- Ajanlar çalışır alt ajan olur (`.claude/agents/`), komutlar işi onlara devreder; karşılaştırma ve doğrulama betikle yapılır (`tools/`, [ADR-0010](docs/decisions/ADR-0010-makinece-okunur-esik-ve-sozlesme.md)).
- Otonom çalışma kuralları, istasyon çıkış koşulları ve kapı kartı [WORKFLOW.md](WORKFLOW.md) §7–§8'dedir.
- **Hat bekçisi** `/bekci`: elle çalışır, zamanlanmaz.
- **Zamanlanmış çalışma kapalıdır.** Zamanlamak Nazım'ın işidir (ADR-0009: ilk kreatif testin yayına çıkması yalnız zamanlama için tetiktir).
- **Fren:** 3a bakımı 2 günü aşarsa durur ve raporlanır.
- Para harcayan ya da yayına giden hiçbir adım ajan tarafından başlatılmaz.

## FAZ 3b — "Orkestrasyon" · Eylül+ (takvimle değil, TETİKLE)

**Tetik koşulu:** tek kaynağı [orchestrator/README.md](orchestrator/README.md) (gerekçe: [ADR-0004](docs/decisions/ADR-0004-once-prompt-sonra-sdk.md)).
Tetik gelmeden başlamak = fabrika tuzağı. Kendiliğinden başlatan her şey bu faza aittir.

- SDK seçimi (Claude Agent SDK ↔ OpenAI Agents SDK) Faz 2 A/B sonucuna göre.
- İnsan kapıları koda gömülür: bütçe/yayın adımında agent durur. **Auto-spend yok.**
- Radar v2: zamanlanmış tarama; günlük hafif tarama ucuz modelde.
- Hedef ritim: ayda 1–2 prototip; %80–90 kill oranı normal seyir.

## Ufuk (v2+ — şimdi yapılmaz)

Meta katman, multiplayer, turnuva, LiveOps, hikâye hattı, 10+ dil lokalizasyonu.
Bunlar ancak BÜYÜT kararı almış bir oyunun kendi yol haritasında açılır.
