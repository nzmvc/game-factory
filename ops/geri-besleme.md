# Geri Besleme Defteri — Oyunlardan Fabrikaya

> Fabrika her oyunun tabanıdır; her oyun da fabrikayı besler ([ADR-0008](../docs/decisions/ADR-0008-geri-besleme-ve-hat-panosu.md)).
> Bir oyunda öğrenilen ya da çözülen şey başka bir oyunda da işe yarayacaksa buraya **tek satır** düşer.
> Burası gelen kutusudur: yazmak ucuzdur, kurala dönüştürmek bilinçli bir karardır.

**Son güncelleme:** 2026-11-28

---

## 1. Süzgeç — ne yazılır, ne yazılmaz

Her iş paketinin sonunda tek soru: **bu bulgu farklı mekanikli bir oyunda da karşımıza çıkar mı?**

| Yazılır | Yazılmaz (oyun reposunda kalır) |
|---|---|
| Mekanikten bağımsız tuzak ya da çözüm (dokunma, bitiş, ilk 10 saniye, test, port) | Bu oyuna özgü denge sayısı, seviye, içerik |
| Şaside eksik ya da yanlış bir şey | Yalnız bu oyunun kodundaki hata |
| Şablonda, şemada ya da ajan spec'inde olmayan ama elle yazmak zorunda kalınan şey | Kapanmış, tekrar etmeyecek tek seferlik iş |
| Başka oyunda aynen kullanılabilecek araç ya da kalıp | Henüz denenmemiş fikir |

Satır yazmak için üç şey yeter: ne oldu, ne öneriyorsun, kanıt nerede. Kanıt yoksa "izlenim" yaz.

## 2. Türler ve gittikleri yer

| Tür | Ne | Kabul edilirse işlendiği yer |
|---|---|---|
| `ders` | Durum → gözlem → bundan sonra ne yapılır | [MEMORY.md](../MEMORY.md) ve ilgili şablonun kontrol listesi |
| `sasi` | Şaside eksik, hata ya da oyuna özgü kalıntı | Şasi işi ([ACTIONS.md](../ACTIONS.md) F-117 ailesi) |
| `sablon` | Şablon, şema ya da spec'te eksik | `templates/` · `schemas/` · `agents/` (ADR ile) |
| `arac` | Yeniden kullanılabilir araç, kalıp, kod parçası | A5 prompt seti ya da şablon iskeleti |
| `surec` | Akış, kapı ya da ritüel önerisi | [WORKFLOW.md](../WORKFLOW.md) · CLAUDE.md (ADR ile) |

## 3. Durumlar ve ayıklama

`yeni` → `kabul` (iş açıldı, ACTIONS'ta F-satırı) → `islendi` (işlendiği dosyaya link) · ya da `red` (gerekçe).

- **Satırı her ajan ekler.** Durumu `kabul` ya da `red` yapmak Nazım'ın kararıdır.
- **Ayıklama zamanı:** her insan kapısı kapanışında ve oyun kapanırken (ÖLDÜR / BÜYÜT). Kısayol: `/retro <oyun>`.
- **Satır silinmez.** İşlenen satır yerinde kalır, işlendiği yere link verir. İçerik orada yaşar, burada tekrarlanmaz.
- **Oyun kapanış kuralı:** defterinde `yeni` satırı kalan oyun kapanmış sayılmaz ([WORKFLOW](../WORKFLOW.md) §5).
- Sayılar [hat panosunda](hat-panosu.md) oyun başına görünür.

## 4. Defter

Sütunlar sabittir (pano bu tabloyu okur). Hücre içinde `|` kullanma.

| ID | Tarih | Oyun | Tür | Bulgu → öneri | Hedef | Kanıt | Durum |
|---|---|---|---|---|---|---|---|
| GB-001 | 2026-11-28 | Çekçek | arac | Web prototipte oyun kuralları arayüzden ayrı, saf bir çekirdekte yazıldı (`src/core/`; arayüz `ui/`, çizim `render/`). 216 birim testi Editor'süz koşuyor; Unity P1 portu web'le bit düzeyinde eşleşti. → Web prototip iskeleti bu ayrımla başlasın. | `agents/A5-kod/web-prototype-prompt.md` | `game-cleaner/CONTEXT.md` 2026-11-26 · `docs/07-UNITY-PORT.md` | yeni |
| GB-002 | 2026-11-28 | Çekçek | arac | Tohumlu rastgelelik + sabit adımlı oynatma: aynı sahne her koşuda aynı çıkıyor. Üç şeyi mümkün kıldı: kayıt modu (`?capture=`, kreatif videosu), botla süre ve denge ölçümü, sahne pin testi. → Her web prototipte ilk günden. | A5 web promptu · `templates/game-docs/12-CPI_TEST_PLAN.md` | `game-cleaner/ACTIONS.md` GC-010, GC-015 | yeni |
| GB-003 | 2026-11-28 | Çekçek | ders | Denge hatasını insandan önce bot yakaladı: bir değerle kusursuz oyun bile L2'de en üst yıldızı alamıyordu (0,218 < 0,22). → Ekonomi şablonuna test: "kusursuz bot her seviyede en üst ödülü alabilmeli". | `templates/game-docs/07-SCORING_AND_ECONOMY.md` | `game-cleaner/DECISIONS.md` 2026-11-26 | yeni |
| GB-004 | 2026-11-28 | Çekçek | ders | Sürüklemeli tek parmak oyunda araç parmağın altında kalıp görünmüyor. Dokunma kayması gerekti: 72 px fazla geldi, 44 px kabul edildi; ekranın altına yaklaşınca kayma sıfıra inmeli, yoksa alt bant erişilmez oluyor. → Mobil test rehberine "parmak aracı kapatıyor mu?" maddesi. | `templates/game-docs/11-MOBILE_TEST_GUIDE.md` | `game-cleaner/CONTEXT.md` 2026-11-26, 2026-11-27 · ACTIONS GC-016 | yeni |
| GB-005 | 2026-11-28 | Çekçek | ders | Bağlama göre kendiliğinden araç seçimi tahmin edilemez davrandı ("kenara dokununca sünger çıkıyordu"). Üç mod denendi, görünür düğmeli seçim kazandı. Tek oyun, tek oyuncu: izlenim. → Mekanik şablonuna soru: "girdi her dokunuşta aynı şeyi mi yapıyor?" | `templates/game-docs/05-GAME_MECHANICS.md` | `game-cleaner/DECISIONS.md` 2026-11-27 (GC-015) | yeni |
| GB-006 | 2026-11-28 | Çekçek | ders | "Hepsini tamamla" türü hedefte son parça görünmez kaldı: oyuncu bitirdiğini sandı, seviye kapanmadı. Eşiği düşürmek yerine kalan yerleri işaretlemek çözdü. → Tamamlama eşikli her mekanikte "son parçaya yönlendirme" kontrol maddesi. | `templates/game-docs/05-GAME_MECHANICS.md` | `game-cleaner/DECISIONS.md` 2026-11-26 (GDD Ek A-8) | yeni |
| GB-007 | 2026-11-28 | Çekçek | sasi | Şasi fabrikada değil, `game-toy-pile/Assets/_Chassis` içinde yaşıyor; Çekçek'e commit kopyasıyla geldi (d10cc4b). İçinde kaynak oyuna özgü parçalar var (Tile / Shuffle / NearMiss adları). → Şasi sürümlü ayrı paket olsun; oyuna özgü parçalar ayrılsın. | Şasi (F-117) | `game-cleaner/docs/07-UNITY-PORT.md` §2, §5 | yeni |
| GB-008 | 2026-11-28 | Çekçek | sasi | Şablondaki şasi sözleşmesi gerçek API ile örtüşmüyor: olay adları farklı (`LevelCompletedEvent`…), `JuicePlayer.Play(preset, position)` yok (`PlayPreset` private; sürekli efekt girişi yok), RemoteConfig yok, `LevelResult`'ta yıldız ve yüzde alanı yok. → Ya şasi sözleşmeye çekilir ya şablon gerçeğe. | Şasi · `templates/game-repo-CLAUDE.md` | `game-cleaner/docs/07-UNITY-PORT.md` §5 · `games/cleaner/README.md` "Şasi uyumu" | yeni |
| GB-009 | 2026-11-28 | Çekçek | arac | Şasi ve EditMode testleri Editor kapalıyken batchmode'da derlenip koşuldu; insanın Editor işi azaldı. → A5 şasi kurulum promptlarına batchmode derleme ve test adımı. | `agents/A5-kod/sasi-kurulum-promptlari.md` | `game-cleaner/ACTIONS.md` GC-009 · `docs/07-UNITY-PORT.md` §3 | yeni |
| GB-010 | 2026-11-28 | Çekçek | sablon | Oyun reposu CLAUDE şablonu yalnız Unity'yi anlatıyor. Web-first hattın kuralları (`web-prototype/` yeri, çekirdek ayrımı, test komutu, stub reklam) şablonda yok; Çekçek'te elle yazıldı. → Şablona M5-Web bölümü. | `templates/game-repo-CLAUDE.md` · `templates/game-repo-AGENTS.md` | `game-cleaner/CLAUDE.md` | yeni |
| GB-011 | 2026-11-28 | Çekçek | sablon | İnsan his testi kartı şablon setinde yok. Çekçek'te elle yazıldı; uzman paketinden sonra tek sütun puan + altı soruya sadeleşti. → Şablon setine his testi kartı. | `templates/game-docs/` (yeni dosya) | `game-cleaner/docs/M5-HUMAN-FEEL-TEST.md` | yeni |
| GB-012 | 2026-11-28 | Çekçek | surec | WORKFLOW ve A5 spec'i web prototip için "Babylon.js + React" diyor. Çekçek 2D olduğu için Canvas 2D + React + TypeScript ile yapıldı. → Çizim katmanı mekaniğe göre seçilsin (2D → Canvas, 3D → Babylon). | `WORKFLOW.md` · `agents/A5-kod/spec.md` | `games/cleaner/README.md` (Web prototip satırı) | yeni |
| GB-013 | 2026-11-28 | Çekçek | surec | Efor kaydı tutulmuyor; web prototip tavanıyla gerçek harcama karşılaştırılamıyor. Kayıtlı tahminler 28–36 sa (kapsam 18–22 + görsel geçiş 10–14); zorluk eğrisi, üç boy ve ıslak-kuru makine bu tahminlerde yok. Gerçek süre: doğrulanamadı. → Aşama başlangıç tarihi ve harcanan efor hat verisine yazılsın. | `ops/hat-durumu.json` | `game-cleaner/DECISIONS.md` 2026-11-25, 2026-11-27 | yeni |
| GB-014 | 2026-11-28 | Çekçek | surec | Ajan raporlarında "ajanın doğrulamadığı" ayrı yazıldı ("tarayıcıda oynamadı", "sesi duymadı"). İnsan testinin neye bakacağı baştan belli oldu. → Oyun reposu şablonunda rapor kuralı: yapılan / doğrulanan / doğrulanmayan ayrı satır. | `templates/game-repo-CLAUDE.md` | `game-cleaner/CONTEXT.md` (2026-11-26…28 oturum notları) | yeni |
| GB-015 | 2026-11-29 | Çekçek | ders | Bitiş şartı ile yönlendirme eşiği farklı ölçüden geliyordu (halı toplamı ≤ 0,4 / blok başına ≥ 0,15). Görünmeyecek kadar ince kalıntı halıyı bitirmedi, işaret de çıkmadı; insan testinde "oyun tıkanıyor" (L10). Görünür hücre yoksa "bitti" saymak + hiçbir blok eşiği geçmezse en kirli yeri yine işaretlemek çözdü. → GB-006'nın devamı: bitiş şartı ve yönlendirme aynı ölçüden türesin. | `templates/game-docs/05-GAME_MECHANICS.md` | `game-cleaner/docs/04-GDD-v0.1.md` Ek A madde 9 · `DECISIONS.md` 2026-11-29 | yeni |
| GB-016 | 2026-11-29 | Çekçek | arac | Takılma taraması: özensiz bot halıyı yarım bırakır, işaret izleyen temizlik botu bitirmeye çalışır. Değişmez: "oyun sürerken her an işaret var ve halı sınırlı adımda biter". L1–L20 × 30 tohum 14 sn sürdü; düzeltmeden önce 68/600 halı takılıyordu, sonra 0/600. → Tamamlama eşikli her web prototipte standart test. | `agents/A5-kod/web-prototype-prompt.md` | `game-cleaner/web-prototype/tests/stuck.test.ts` | yeni |
| GB-017 | 2026-11-29 | Çekçek | ders | Üç çekçek boyunun tek ödünleşimi vuruş sayısıydı. Zamanlayıcısız oyunda hız bedava olduğundan en büyüğü baskın çıktı ("büyük varken kimse küçüğü kullanmaz"). Dara basınç verildi; işe yaradığı tekrar testte görülecek (izlenim). → Mekanik şablonuna soru: "araç seçeneklerinin bedeli süre baskısı olmadan da hissediliyor mu?" | `templates/game-docs/05-GAME_MECHANICS.md` | `game-cleaner/docs/M5-HUMAN-FEEL-TEST.md` §3 · GDD Ek A-16 | yeni |
| GB-018 | 2026-11-30 | Çekçek | sablon | Web ↔ Unity bit paritesi platform libm'ine güvenemez: Node (arm64) `atan2`/`exp` FMA'lı fdlibm, `sin`/`cos` glibc türevi; .NET/Mono ve IL2CPP başka sonuç verir. Saf double fdlibm kopyası (web `jmath.ts`, C# `JsMath.cs` satır satır) Node'dan %0,04–0,55 vakada 1 ulp ayrıldı, C# kopyasıyla 0 fark (2,4 M vaka). Ayrıca JS `Math.round` ≠ C# `Math.Round` (bankacı). → Transandantal kullanan her web çekirdeği baştan kendi matematik modülünü kullansın; `src/core`'da `Math.sin/cos/atan2/exp/hypot` yasağı tarama testi + math fikstürü şablona; IL2CPP'de `-ffp-contract=off` cihazda doğrulansın. | `templates/game-docs/01-ARCHITECTURE.md` | `game-cleaner` `web-prototype/tests/jmath.test.ts`, `Assets/_Game/SqueegeeWash/Core/JsMath.cs` (P2a) | yeni |
| GB-019 | 2026-11-30 | Çekçek | sablon | Web prototipte kalıcı ilerleme (coin, ekipman, rekor, kaldığı halı) tek sürümlü `localStorage` anahtarında tutuldu (`cekcek.wallet.v1`). Okuma saf `parse` + kırpma ile yapılır: bozuk, yabancı ya da başka sürüm kayıt boş cüzdana düşer; depolama yoksa bellekte sürer. Kayıt/temiz modda depolamaya hiç dokunulmaz; bunu her erişimde patlayan sahte depolama testi kanıtlar, böylece kreatif kayıtları oyuncunun kaydından etkilenmez. Yeni alan sürüm değiştirmeden varsayılanla eklenebilir (kaldığı halı: yoksa 1). → Ekonomili her web prototipte bu kalıp + üç test (gidiş-dönüş, bozuk kayıt, kayıt modunda dokunmama). | `agents/A5-kod/web-prototype-prompt.md` | `game-cleaner/web-prototype/src/ui/wallet.ts` · `tests/wallet.test.ts` | yeni |
| GB-020 | 2026-11-30 | Çekçek | arac | Ekonomi simülasyonu: kusursuz ve gevşek bot × ekipman profili × araç boyu, halı başına coin, vuruş, süre ve k. alıma kaç halı. Sözleşme ölçütleri (K1–K6) sayıyla çıkar; bir kısmı test assert'i, kalanı ayar girdisi. İlk koşu iki şeyi oyun oynanmadan gösterdi: tam yükseltmeli oyuncu halı başına %5,7 az coin alıyor (az vuruş → az perfect) ve %50 kazanan oyuncuda ilk üç alım L10'da (hedef ≤ 6). → Ekonomi sözleşmesi şablonuna "bot × profil simülasyonu, ölçüt başına eşik ya da tanı" adımı; fiyat ayarı telefon testinden önce buradan. | `templates/game-docs/07-SCORING_AND_ECONOMY.md` | `game-cleaner/web-prototype/tests/econ-sim.ts` · `npm run econ-sim` · `docs/08-EKONOMI-SOZLESMESI.md` §7.3 | yeni |
| GB-021 | 2026-11-30 | Çekçek | arac | Parite fikstürleri rastgele oyundan değil, sınırları bilerek kuran bir üreticiden gelsin: eşik çevresi (float32 komşuları), float32'ye yuvarlanınca eşitlenen ve çift düzeyde tam eşit skorlar (`<` / `<=` ve `>` / `>=` farkı yalnız tam eşitlikte görünür), tür karışımı, tuhaf ızgaralar. Testlerin boş geçmediği mutasyonla kanıtlanır: leke tohum sabiti 0x5741 → 0x5742 yapılınca 2 parite testi kırıldı. → GB-018'in yanına: port parite testinde "sınır üreticisi + bir mutasyon kanıtı" zorunlu. | `templates/game-docs/01-ARCHITECTURE.md` | `game-cleaner/web-prototype/scripts/fixture-spots.ts` · `fixture-rules.ts` · `Assets/_Game/SqueegeeWash/Tests/SpotsParityTests.cs` | yeni |
