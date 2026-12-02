# CONTEXT — Anlık Durum

> Her çalışma oturumu **bu dosyayı okuyarak başlar** ve anlamlı iş sonrası
> **bu dosyayı güncelleyerek biter** (bkz. CLAUDE.md kapanış ritüeli).
> Burada yalnız güncel durum yaşar; tarihçe DECISIONS.md ve MEMORY.md'dedir.

**Son güncelleme:** 2026-12-02 · **Güncelleyen:** Claude Code (fabrika incelemesinin uygulaması: ADR-0009…0012 taslak, eşik ve sözleşme betikleri, çalışır ajanlar, F-142…F-148). Önceki: Claude Code, 2026-11-30 (fabrika incelemesi: F-129…F-141; çerçeve paftaları); Claude Code, 2026-11-28 (geri besleme döngüsü + hat panosu, ADR-0008 taslak); Manus, 2026-11-27 (Toy Pile web prototipi: level popup ve near-miss akışı düzeltmesi; insan QA açık)

> **Büyük resim → [ops/hat-panosu.md](ops/hat-panosu.md).** Hat verisine alınan her oyunun M0 → M8 üzerindeki
> yeri, açık insan kapısı ve kaç gündür beklediği yalnız orada tutulur (kaynak `ops/hat-durumu.json`). O oyunların
> aşama zinciri bu dosyada tekrarlanmaz; aşağıda yalnız oyuna özgü notlar durur.
>
> **2026-12-02 panosu:** hat verisinde 2 oyun, ikisi de insan kapısında. En uzun bekleyen: Arrow Puzzle GDD onayı,
> 141 gün; Çekçek kreatif test bütçe + kanal onayı, 3 gün. Override toplam 4 (hepsi Çekçek). Pazar sonucu olan
> oyun: 0 / 2. Her kapıda ne yapılacağı panonun "Kapı kartları" bölümündedir. Pano yalnız hat verisinde kaydı olan
> oyunu gösterir; kaydı oyunun kendi oturumu açar, o zamana kadar durum kartı geçerlidir.

---

## Faz ve aktif oyun

- **Faz:** 1 — "İlk Oyun Çıkıyor" (13–22 Temmuz 2026, 10 gün) · plan: [ROADMAP.md](ROADMAP.md)
- **Aktif oyun:** **Toy Pile** (tap triple-match + shockwave cascade, şasi-lite)
  - Kayıt: [games/toy-pile/](games/toy-pile/) · Unity repo: `game-toy-pile`
  - Hat durumu: M0 ✅ · M1 ✅ · M2 ✅ (53/70 bilinçli override) · M3 ✅ · **M4 🟡 (asset+SFX+game feel tamam — yalnız T-203 partikül devam)** · M5 ✅ (T-204/T-205 game feel ince ayarı tamamlandı) · **M6 🟡 (kreatif hazırlık T-301/302 tamam; T-303 store kanalları + bütçe onayı bekliyor)** · M7 🔴 · M8 🔴 — detay: `game-toy-pile/docs/00-DEVFLOW.md` (güncellenmesi gerekiyor)
- **Tasarım aşamasındaki oyun:** **Arrow Puzzle** (yön/ok bulmacası + kombo/shockwave twist, şasi-lite)
  - Kayıt: [games/arrow-puzzle/](games/arrow-puzzle/)
  - Hat durumu: [pano](ops/hat-panosu.md). Not: GDD v1.1 revize taslak hazır — Nazım onayı bekliyor.
  - 2026-07-14 revizyonu (`game-arrow-puzzle/docs/04+05+02+09`): **hamle limiti → kalp (hata hakkı) modeli**
    (gerekçe: 04-GDD §4 karar kutusu), sayısal zorluk eğrisi + FTUE, girdi/raycast kural düzeltmeleri,
    Shuffle kalıntısı çıkarıldı, event şeması dolduruldu. Onay ön koşulu: F-109 (referans oyunları oynama).
- **Web prototip aşamasındaki oyun:** **Çekçek** (köpük + çekçekle halı yıkama, kirli su dalgası twist'i, şasi-lite)
  - Kayıt: [games/cleaner/](games/cleaner/) · Oyun reposu: `game-cleaner` (git + GitHub, 2026-11-26; Unity projesi 2026-11-28, P0–P1 ✅)
  - Hat durumu: [pano](ops/hat-panosu.md). Not: şasi kopyası d10cc4b → `game-cleaner/Assets/_Chassis` (2026-11-28; sözleşme
    farkları açık); M5-Web'de dilim 1 + dilim 2 kodu tamam, araç seçimi `manual` (2026-11-27); 2026-11-28: eski modlar
    silindi, görsel geçiş + ıslak-kuru makine kodu; yerel + telefon his testi bekliyor; Unity hazırlığı kısmi
    override ile başladı; ekonomi sözleşmesi onaylı; kreatif testi = Unity kapısı
  - Yön (Nazım, 2026-11-25): web yalnız test prototipi, web'den gelir hedefi yok; gelir Faz 2'de mobilden.
    Kararlar: `game-cleaner/DECISIONS.md`.

## Aktif konu: Toy Pile tasarım revizyonu

Nazım cihazda test etti: "basit ama kullanışsız" bulundu (juice/game-feel bittikten
SONRA verilen bir değerlendirme). İki dalgada düzeltildi:

**Dalga 1 — kök neden (kod tarafı bitti):**
1. ✅ Bar disiplini yoktu — `DifficultyService` typeCount tabanı 2→4 (T≤3 iken
   near-miss/fail matematiksel olarak imkânsızdı).
2. ✅ Gerçek 3D modeller düz renge boyanıyordu — artık yalnız fallback primitifler tintleniyor.

**Dalga 2 — A3 (GDD/Mekanik) + A4 (Görsel) ajan incelemesi** (`agents/A3-gdd`,
`agents/A4-gorsel` personalarıyla, subagent olarak çalıştırıldı) 10 ek bulgu çıkardı,
8'i kodda uygulandı:
3. ✅ Coin ekonomisi işlevsizdi (kazanılıp hiç saklanmıyordu) → `CurrencyService.cs`
   ile kalıcı; Shuffle artık coin ile de açılabiliyor.
4. ✅ Kombo yalnız ses pitch'iyle tepki veriyordu → partikül ölçeği + haptik escalasyonu eklendi.
5. ✅ Fail anı tamamen sessizdi → haptik atandı (ses/partikül insan işi, T-506).
6. ✅ HUD skoru statikti (yalnız Win ekranında count-up) → canlı skor + punch-tween.
7. ✅ Buton metin kontrastı tanımsızdı (~2:1, WCAG 4.5:1 ister) → `UITheme.buttonTextColor`.
8. ✅ Streak'te ara kilometre taşı yoktu → 5'in katlarında milestone shake.
9. 🟡 Tile bar ölçüsü dokümanda kendi kendiyle çelişiyordu (700dp/~360dp ekran) →
   doküman düzeltildi, gerçek görünüm Play Mode'da doğrulanmalı.
10. Nefes seviyesi + level 1 süresi hedefleri → yalnız doküman düzeltmesi (kod zaten doğruydu).

**İnsan işi tamamlandı (`game-toy-pile/docs/14-BACKLOG.md` §E):**
T-503 (UITheme wiring + Fredoka font import) ✅ · T-504 (5 model daha ata, typeId 6-10) ✅ ·
T-505 (rewarded rozeti) ✅ · T-506 (fail sesi + partikül) ✅ — 2026-07-14 dosya incelemesiyle
doğrulandı (Canvas/UIThemeApplier wiring, tilePrefabs 10/10, AdBadge x3, FailPreset dolu).

**Yeni açık madde:** TileBar 7 slotun Play Mode'da göründüğü/kamera FOV'unun doğru olduğu
henüz doğrulanmadı (`09-SCREEN_DESIGN.md` §5 İNSAN GÖREVİ, backlog karşılığı yoktu → T-507
açılması gerekiyor).

Süreç desteği: [ADR-0006](docs/decisions/ADR-0006-tasarim-degisim-yonetimi.md).
M6 (pazarlanabilirlik), T-507 kapanıp Nazım yeni build'i cihazda onaylayana kadar **askıda**
(bkz. HUMAN_ROLES.md §2.3 — game feel devredilemez).

## Sıradaki insan kapısı

⛔ **G10 (22 Tem): pazarlanabilirlik testi bütçe onayı ($100–200, tek imza: Nazım)**
Ön koşul: G9'a (21 Tem) kadar asgari yazılı imza mutabakatı (kim ödüyor + gelir modeli taahhüdü) — yoksa **tarih kayar, para kaymaz**.

> 2026-12-02: bekleyen kapıların güncel listesi [panonun](ops/hat-panosu.md) "Kapı kartları" bölümündedir. Fabrika
> seviyesinde bekleyen kararlar: [ACTIONS](ACTIONS.md) F-129 (Kademe 1) ve F-142…F-148.

## Bu haftanın işleri

Aktif kuyruk: [ACTIONS.md](ACTIONS.md) · Toy Pile görev detayı: `game-toy-pile/docs/14-BACKLOG.md`

- Nazım: M4/M5 — asset kaplama + juice + her akşam cihaz build; G7 (19 Tem) game feel günü.
- Analist: rakip kreatif analizi (G8 öncesi) → test altyapısı + Play Store kısıt doğrulaması → radar taraması.
- A2: İlk tam radar taraması ✅ → [radar/taramalar/2026-W29.md](radar/taramalar/2026-W29.md)
  (10 kart; 63/70 ile Arrow Puzzle yeşil ışık aldı, delik yutma 63/70 izleme listesinde).
  Tamamlama taraması: F-108 · Referans oyunları bizzat oynama adımı açık: F-109.
- ✅ `ops/esikler.md` web-first ve Hybrid-Casual eşikleri Nazım'ın 2026-11-23 roadmap
  onayıyla doğrulandı; uygulama notu ve karar kaydı eklendi.
- ✅ Toy Pile web prototipinde Babylon pointer akışı yalnız gerçek `POINTERPICK` olaylarına alındı; callback state ref'leriyle güncel tutuldu. Seçilen oyuncaklara görünür outline eklendi; FTUE yalnız ilk level'da açılıyor. Near-miss sonrası bar'ın tamamında üçlü taraması yapılıyor; insan tarayıcı/game-feel kontrolü hâlâ açık.
- ✅ Roadmap V1 uygulandı: Toy Pile için `game-toy-pile/web-prototype/` altında Babylon.js + React PoC,
  [Hybrid-Casual ekonomi sözleşmesi](games/toy-pile/hybrid-casual-economy-v1.md) ve A2
  [webpage_extract protokolü](agents/A2-radar/webpage-extract-protocol.md) hazır.
- ⛔ Açık insan adımı: güncel web prototipini tarayıcıda oynayıp M5-Web game-feel onayı vermek;
  web stub etkileşimleri CPI/LTV/ARPU kanıtı değildir.
- Çekçek: fabrika işleri [ACTIONS.md](ACTIONS.md) F-113…F-119 · oyun içi kuyruk `game-cleaner/ACTIONS.md`
  (GC-014…GC-019). Uzman review paketi (EXPERT_COUNCIL §7 pilotu): [games/cleaner/reviews/](games/cleaner/reviews/).
  Sıradaki insan adımı: telefonda his testi (`game-cleaner/docs/M5-HUMAN-FEEL-TEST.md`, F-119).

## Repo durumu

- 2026-12-02: **Fabrika incelemesi uygulandı** (Nazım'ın talimatı; dört yön kararı aynı günün seçenekli yanıtı,
  [DECISIONS](DECISIONS.md)). Yazılanların hepsi taslaktır; onay F-142.
  - **Eşik ve sözleşme** ([ADR-0010](docs/decisions/ADR-0010-makinece-okunur-esik-ve-sozlesme.md)): sayılar `ops/esikler.json`'da
    (değerler değişmedi); [ops/esikler.md](ops/esikler.md) tabloları ondan üretilir, "Okuma kuralı" eklendi. Betikler:
    `tools/karar.mjs`, `tools/dogrula.mjs`. Sözleşmeler: [schemas/](schemas/README.md). Ajan yorumları onay bekler (F-143).
  - **Hat sırası** ([ADR-0011](docs/decisions/ADR-0011-m5-web-once-kahraman-an.md)): M5-Web çıkışı his onaylı kahraman an + 15 sn
    kayıt; döngünün kalanı yalnız M6-Web sinyali geçerse. Şablon seti 00–17 ([templates/](templates/README.md)).
  - **Roller** ([ADR-0012](docs/decisions/ADR-0012-tek-insan-ajan-operator.md)): tek insan; ajan hazırlar, Nazım onaylar.
  - **Otonomi** ([ADR-0009](docs/decisions/ADR-0009-otonomi-kademeleri.md)): [WORKFLOW](WORKFLOW.md) §7 istasyon çıkış koşulları,
    §8 otonom çalışma kuralları. Çalışır ajanlar `.claude/agents/`, komutlar `.claude/commands/` altında; hat bekçisi
    `/bekci` elle çalışır, zamanlama kapalı (F-144). Kademe 1 onaylı değil (F-129).
  - **Pano:** kapı kartları, override sayacı, cetvel kalibrasyonu. **İzin katmanı:** `.claude/settings.json`
    (yalnız "reddet" ve "sor" kuralları).
  - **Denetim** (kapanış ritüeli madde 6): `pano.mjs --kontrol`, `dogrula.mjs --hepsi`, `karar.mjs --kontrol`.
  - Yazılmayan: efor kaydı (F-127), kapı yaşı sınırı (F-134). Bulunan çelişkiler: F-146.
- 2026-11-30: **Fabrika incelemesi** (Nazım'ın isteği). Hüküm: darboğaz insan kuyruğu; inşa ucuzladı, test ve karar
  hazırlığı elle kaldı. Aksiyonlar [ACTIONS](ACTIONS.md) F-129…F-141; çerçeve paftaları [docs/diagrams/](docs/diagrams/README.md).
  Bu dosyanın "Faz ve aktif oyun" ile "Sıradaki insan kapısı" bölümleri hâlâ Temmuz'u anlatıyor (F-140).
- 2026-11-28: **Oyun → fabrika geri besleme döngüsü ve hat panosu** kuruldu
  ([ADR-0008](docs/decisions/ADR-0008-geri-besleme-ve-hat-panosu.md) taslak, onay F-123): [ops/geri-besleme.md](ops/geri-besleme.md),
  [ops/hat-durumu.json](ops/hat-durumu.json) → [ops/hat-panosu.md](ops/hat-panosu.md) + `website/pano.html`
  (`node tools/pano.mjs`), `/retro` komutu. Açık: F-124, F-125, F-126.
- 2026-07-12: GameFactory framework yapısı kuruldu (bu düzenleme). Eski dosyalar
  taşındı; gerekçeler [archive/README.md](archive/README.md) ve [DECISIONS.md](DECISIONS.md)'de.
- 2026-07-12: `game-toy-pile` reposu framework standardına hizalandı — doküman
  numaralandırması, `file:///` link temizliği, `CLAUDE.md`/`AGENTS.md`'ye "Fabrika
  Bağlantısı" bölümü, `_analiz/`+`_prompt/` kopyalarının temizliği,
  `AOS_ORCHESTRATOR_SPEC.md`'nin arşive kurtarılması. Detay: [DECISIONS.md](DECISIONS.md).
- `orchestrator/` kapalı (Faz 3b tetiği bekliyor; [ROADMAP](ROADMAP.md)).
- 2026-07-14: Dış araç talimatları açıldı — [agents/_dis-araclar/](agents/_dis-araclar/)
  (Manus · ChatGPT · Claude Desktop); eski `A1-producer/instruction.md` oraya taşındı.
  Araçlara kurulum insan işi: ACTIONS F-106.

---

## Güncelleme kuralları

1. Bölüm başlıklarını koru; yalnız içerikleri güncelle.
2. Tarih + güncelleyen alanını her seferinde değiştir.
3. Biten faz/oyun bilgisini silme→taşı: dersler MEMORY.md'ye, kararlar DECISIONS.md'ye.
4. Bu dosya 1 ekran boyunu aşarsa detayı ilgili dosyaya taşı, burada link bırak.
