# GAME_FACTORY — Fabrika Modeli

**Son güncelleme:** 2026-12-02 · **Kaynak strateji:** [docs/strategy/main_analysis.md](docs/strategy/main_analysis.md) (v1.1)

Fabrikanın üst modeli budur: katmanlar, makine hattı, değişmez kurallar.
Metrik eşiklerinin tek kaynağı [ops/esikler.md](ops/esikler.md)'dir — buraya kopyalanmaz.

---

## 1. Vizyon

İnsan onaylı karar kapıları olan, AI ajan destekli bir **hyper/hybrid-casual mobil oyun üretim hattı**.
Her oyun bir ürün denemesidir; para tek oyunda değil, kill disiplinli portföydedir.
Hedef: fikirden yayına tüm sürecin aynı standartla, onlarca kez tekrarlanabilmesi.

## 2. Katman modeli

```
İNSAN KATMANI    — Nazım (fabrikadaki tek insan): yeşil ışık · para · yayın · game feel · nihai infaz
       │           Ajanlar hazırlar, Nazım onaylar/imzalar   ayrıntı: HUMAN_ROLES.md · ADR-0012
AJAN KATMANI     — A1 Producer · A2 Radar · A3 GDD · A4 Görsel · A5 Kod · A6 Test
                   A7 İnfaz · A8 ASO · A9 Doküman   (3a: repo içi çalışır alt ajanlar ·
       │           3b: SDK orkestrasyonu)             ayrıntı: AGENTS.md · AGENT_ROLES.md
UZMAN KONSEYİ     — A10 Psikoloji · A11 Gameplay · A12 Technical · A13 Gamification
       │           A14 Monetization/UA · A15 Gamer Panel · A16 Trend Research
       │           Yatay danışmanlık; karar, veto, bütçe ve eşik yetkisi yoktur.
MAKİNE HATTI     — M0 Şasi · M1 Radar · M2 Seçim · M3 GDD · M4 Görsel · M5 Kod
       │           M6 Pazarlanabilirlik · M7 Veri&İnfaz · M8 ASO&Yayın
VERİ SÖZLEŞMELERİ— GameBrief v1 · aday kartı · test sonucu · karar raporu · event şeması · ops/esikler.md
                                                     ayrıntı: schemas/
```

Kural: **Makine numaraları (M0–M8) fiziksel hatta aittir, değişmez. Ajanlar A-öneki alır.**
Bir ajan bir makinenin otomasyon kabuğudur; makine değildir.
Uzman konseyi üretim ajanlarının yerine geçmez; ilgili makinede kaynaklı risk, hipotez ve deney önerisi üretir.
Gerekçe: [ADR-0002](docs/decisions/ADR-0002-makine-ajan-katmanlari.md)

## 3. Makine kataloğu

Her makine: **Girdi → Süreç → Çıktı → İnsan kapısı**

| M | Makine | Girdi | Çıktı | Ajan | İnsan kapısı |
|---|---|---|---|---|---|
| 0 | Şasi | Unity LTS + SDK gereksinimleri | Yeniden kullanılabilir Unity template | A5 | Mimari onay |
| 1 | Pazar Radarı | Top charts, ad library'ler, AppMagic | Haftalık 10 aday kartı (kanıtlı) | A2 | — |
| 2 | Seçim Kapısı | Aday kartları | 70'lik cetvelle skorlanmış 1–2 aday + GameBrief | A1 | ✔ **Yeşil ışık** |
| 3 | GDD | Yeşil ışıklı GameBrief (completion kapısını geçmiş) | 2–3 sayfa tasarım dokümanı | A3 | GDD onayı |
| 4 | Görsel | GDD | Stil rehberi, asset listesi, görsel üretim aracı promptları | A4 | Stil onayı |
| 5 | Kod | GDD + şasi | **M5-Web:** his onaylı kahraman an + 15 sn oynanış kaydı · **M5-Unity:** cihazda çalışan mobil build | A5 | **Web his onayı** · Cihazda **bizzat oynama** |
| 6 | Pazarlanabilirlik | **M6-Web:** M5-Web'in 15 sn kaydı · **M6-Unity:** gameplay kaydı | **M6-Web:** kreatif test verisi · **M6-Unity:** mobil kampanya verisi (CPI/CTR/retention) | A6 | ✔ **Bütçe ve kanal onayı** |
| 7 | Veri & İnfaz | Test verileri | ÖLDÜR / DÜZELT / BÜYÜT raporu | A7 | ✔ **Nihai karar** |
| 8 | ASO & Yayın | BÜYÜT kararı | Store metni, keyword, görseller (TR+EN) | A8 | Yayın onayı |

**M5-Web / M6-Web (2026-12-02, [ADR-0011](docs/decisions/ADR-0011-m5-web-once-kahraman-an.md), taslak):**
- **Kahraman an** = GameBrief `kanca` alanında yazılı, reklamın ilk 3 saniyesinde görünen an.
- M5-Web'in çıkışı tam döngü değildir: **his onaylı kahraman an + 15 sn oynanış kaydı**. Efor tavanı: [ops/esikler.md](ops/esikler.md).
- Kreatif testi (M6-Web) bu kayıtla yapılır. Döngünün kalanı (ekonomi, ilerleme, içerik) yalnız M6-Web sinyali geçerse yazılır;
  o noktadan sonra **web önde, Unity izler** ([ADR-0007](docs/decisions/ADR-0007-web-unity-eszamanlilik.md)).
- İstasyon id'leri ve adları değişmez. Unity Port Kapısı ve sonrası aynıdır. Akış ve çıkış koşulları: [WORKFLOW.md](WORKFLOW.md).

### Yatay uzman konseyi

A10–A16, M0–M8 boyunca üretim çıktısını farklı risk lenslerinden inceler. Her uzman görüşü
`docs/EXPERT_COUNCIL.md` ve [ortak spec](agents/uzman-konseyi/spec.md) formatına uyar;
oyun kaydında `games/<oyun>/reviews/<uzman>-review.md` altında tutulur. Review dosyası,
ilgili insan kapısının girdisidir; tek başına kapıyı geçirmez.

Özellikle M5-Web için sıra şöyledir: build ve teknik QA → uzman review paketi → insanın
bizzat game-feel testi (kahraman an) → 15 sn kayıt → M6-Web kreatif hazırlığı. İnsan his kapısı kapanmadan
M6 bütçe talebi veya Unity Port Kapısı açılmaz.

Süreç detayı ve aşama geçiş koşulları: [WORKFLOW.md](WORKFLOW.md)

## 4. Değişmez kurallar

*Bu bölüm yalnız Nazım onayıyla değişir.*

1. **Önce üret, sonra otomatikleştir.** Otomasyon talebi geldiğinde önce hattaki gerçek darboğaz sorgulanır.
2. **≤ 2 hafta geliştirme tavanı / Unity prototip.** Web prototipleri için geliştirme süresi tavanı **48 saattir**. Kapsam büyüten öneri = v2 işi.
3. **Pazar-öncelikli seçim.** İnsan fikri yasak değildir; aday kartı formatına girer (`origin: insan`), aynı cetvelden geçer. Yan kapı yok.
4. **Para harcanan / yayına giden her adım = açık insan onayı.** Onaysız adım "tamamlandı" sayılmaz.
5. **Game feel devredilemez.** Her prototip cihazda veya web üzerinde bizzat oynanır; ajanlar juice'u ölçemez.
6. **Eşikler tartışılmaz** ([ops/esikler.md](ops/esikler.md)). Oyuna âşık olmak fabrikaların bir numaralı ölüm nedenidir.
7. **Veri yoksa uydurulmaz** — "doğrulanamadı" yazılır.
8. **Her kapının tek karar sahibi vardır.** Danışılır, oylanmaz. İnşa eden infaz etmez.
9. **Tek doğruluk kaynağı ilkesi:** her bilgi tek dosyada yaşar, diğerleri link verir.
10. **Şema disiplini:** ajanlar arası veri yalnız schemas/ altındaki sözleşmelerle taşınır.
11. **Uzman görüşü karar değildir:** A10–A16 veto veremez, eşik değiştiremez, bütçe/kampanya/store işlemi başlatamaz; görüş kanıt, hipotez ve deney önerisi olarak kaydedilir.

## 5. İki repo modeli

| Repo | İçerik | Kim çalışır |
|---|---|---|
| **GameFactory** (bu repo) | Süreç, ajanlar, kararlar, şemalar, şablonlar, radar, test sonuçları | A1–A4, A6–A9 ve Nazım |
| **Oyun repoları** (oyun başına 1) | Unity projesi: şasi + mekanik modülü + content | A5 (kod ajanı; araç oyun reposunda seçilir) |

Oyun reposu, [templates/game-docs/](templates/game-docs/) şablon setiyle ve
kendi CLAUDE.md/AGENTS.md'siyle açılır. Gerekçe: [ADR-0001](docs/decisions/ADR-0001-iki-repo-modeli.md)

**Akış iki yönlüdür** ([ADR-0008](docs/decisions/ADR-0008-geri-besleme-ve-hat-panosu.md), taslak): fabrika her oyunun tabanıdır
(şasi, şablon, şema, eşik, promptlar oyuna buradan iner); her oyun da fabrikayı besler
([ops/geri-besleme.md](ops/geri-besleme.md); süreç: [WORKFLOW.md](WORKFLOW.md) §5). Oyunların hat üzerindeki yeri
tek dosyadan izlenir: [ops/hat-panosu.md](ops/hat-panosu.md) ([WORKFLOW.md](WORKFLOW.md) §6).

## 6. Kalite standardı (psikoloji spesifikasyonu)

Her tasarım çıktısı şu cetvele karşı denetlenir (kaynak: [docs/strategy/01-oyun-fabrikasi-analiz.md](docs/strategy/01-oyun-fabrikasi-analiz.md) §4):
3 saniye kuralı · tek parmak / portre / sıfır okuma · değişken ödül (Gacha/kutu açma, nadir obje toplama) · juice (partikül+ses+haptik) ·
near-miss · Zeigarnik (streak, ilerleme) · 2–5 dakikalık oturum ritmi · **Hybrid-Casual Monetizasyon Tasarımı** (reklam + IAP, skins/koleksiyon, enerji, skip-level).

## 7. Model stratejisi

Pahalı model → düşük hacim/yüksek değer kararları; ucuz model → yüksek hacim taramaları.
Görsel/video üretimi LLM işi değildir. Görev→model matrisi: [docs/strategy/main_analysis.md](docs/strategy/main_analysis.md) §3.
Model adları hızla eskir — **her harcama kararından önce güncel sürüm/fiyat doğrulanır.**
