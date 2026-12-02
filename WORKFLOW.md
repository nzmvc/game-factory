# WORKFLOW — Fikirden Yayına Ana Akış

**Son güncelleme:** 2026-12-02 · Makine kataloğu: [GAME_FACTORY.md](GAME_FACTORY.md) §3 · Eşikler: [ops/esikler.md](ops/esikler.md) · Ajan dizini: [AGENT_ROLES.md](AGENT_ROLES.md) · Yetkiler: [AGENTS.md](AGENTS.md) §3 · İnsan kapıları: [HUMAN_ROLES.md](HUMAN_ROLES.md) · Uzman konseyi: [docs/EXPERT_COUNCIL.md](docs/EXPERT_COUNCIL.md) · Oyunların hat üzerindeki yeri: [ops/hat-panosu.md](ops/hat-panosu.md)

```
Idea / Radar sinyali
   ↓  M1  (A2 Radar — haftalık tarama, 10 aday kartı)
Market Research
   ↓  M2  (A1 Producer — 70'lik cetvel)          ✔ KAPI: Yeşil ışık (Nazım)
Game Concept → GameBrief (completion kapısı: ops/esikler.md · `kanca` alanı = kahraman an)
   ↓  M3  (A3 GDD)                                ✔ KAPI: GDD onayı
GDD → görsel referanslar games/<oyun>/gorsel/
   ↓  M4  (A4 Görsel — stil rehberi, asset listesi, görsel üretim promptları) ✔ KAPI: Stil onayı
Web prototip: kahraman an + 15 sn oynanış kaydı (efor tavanı: ops/esikler.md)
İnteraktif test + A10–A12 teknik/gameplay/psikoloji review paketi
   ↓  M5-Web  (A5 Kod — Web Game Developer)
İnsan Game-Feel Kapısı (Nazım oyunu bizzat oynar; mod seçimi ve kısa form)
   ↓  M5-Web                                ✔ KAPI: Web his onayı / tek polish hakkı
His onaylı kahraman an + 15 sn kayıt → M6 kreatif brief ve test planı (A6 + A14–A16 review)
   ↓  M6-Web  (A6 Test — kreatif test, bu kayıtla)  ✔ KAPI: bütçe ve kanal onayı
Kreatif / CPI testi → eşik karşılaştırması (eşikler `ops/esikler.md`'den okunur)
   ↓  Sinyal geçerse: döngünün kalanı (ekonomi, ilerleme, içerik) web'de yazılır;
   │  bu noktadan sonra "web önde, Unity izler" (ADR-0007)
   ↓  Unity Port Kapısı                       ✔ KAPI: insan onayı + M6 sinyali
Unity Şasi Üzerine Port Etme (M5-Unity: efor tavanı ops/esikler.md)
   ↓  M5-Unity (A5 Kod — Unity)                   ✔ KAPI: Cihazda game feel
Gameplay kaydı → 3–5 Reklam Kreatifi
   ↓  M6-Unity (A6 Test)                          ✔ KAPI: Bütçe onayı
Mobil Test Kampanyası (CPI/CTR/Retention ölçümü)
   ↓  M7  (A7 İnfaz — eşik karşılaştırma raporu)  ✔ KAPI: ÖLDÜR / DÜZELT / BÜYÜT (Nazım)
   ├─ ÖLDÜR → ops/kill-log.md + sıradaki aday (başa dön)
   ├─ DÜZELT → hak sınırı ops/esikler.md'de → M6-Unity'ye dön
   └─ BÜYÜT ↓
Gerçek şasi yatırımı (Firebase, mediation, IAP, consent) + soft launch
   ↓  M8  (A8 ASO)                                ✔ KAPI: Yayın onayı
Release → Post-Release → Analytics → Continuous Improvement
   ↓  (A7 kohort takibi · A2 radar döngüsü devam eder · MEMORY.md'ye dersler)

Her aşamadan fabrikaya geri: aktarılabilir bulgu → ops/geri-besleme.md (§5) · aşama durumu → ops/hat-durumu.json (§6)
```

Akış çizimi M5-Web'in çıkışını Nazım'ın 2026-12-02 yön kararına göre gösterir ([ADR-0011](docs/decisions/ADR-0011-m5-web-once-kahraman-an.md), taslak): tam döngü değil, **his onaylı kahraman an + 15 sn oynanış kaydı**. Tanım: [GAME_FACTORY.md](GAME_FACTORY.md) §3.

---

## 1. Aşama × sorumluluk matrisi

İnsan kapılarının kayıt biçimi ve ajanın hazırladığı paket: [HUMAN_ROLES.md](HUMAN_ROLES.md). Her aşamanın çıkış denetimi ve sonraki otomatik iş: §7.

| Aşama | Makine | Sorumlu ajan | Girdi dokümanı | Çıktı dokümanı | Kalite kontrolü | İnsan kapısı |
|---|---|---|---|---|---|---|
| Pazar taraması | M1 | A2 | [tarama promptları](agents/A2-radar/tarama-promptlari.md) | `radar/taramalar/YYYY-Www.md` (aday kartları) | Kanıtsız aday yazılmaz; "doğrulanamadı" işaretlenir | — |
| Seçim | M2 | A1 | Aday kartları | Skor tablosu + GameBrief taslağı | Cetvel geçme çizgisi, veto ve completion kapısı: [ops/esikler.md](ops/esikler.md) | ✔ Yeşil ışık |
| Tasarım | M3 | A3 | GameBrief (completion kapısını geçmiş) | `games/<oyun>/gdd.md` | Psikoloji spesifikasyonu denetimi | GDD onayı |
| Görsel | M4 | A4 | GDD | Stil rehberi, asset listesi, görsel üretim aracı promptları + görsel referanslar (`games/<oyun>/gorsel/`) | Stil rehberi, asset listesi, juice checklist | Stil onayı |
| Uzman review paketi | Yatay | A10–A16 | Makine çıktısı + GDD + kayıt/test | `games/<oyun>/reviews/<uzman>-review.md` | Kanıt / gözlem / hipotez / risk ayrımı | İlgili insan kapısına girdi |
| Web Geliştirme | M5-Web | A5 (Web) | GDD + görsel referanslar (+ GameBrief `kanca`) | Web prototip: **his onaylı kahraman an + 15 sn oynanış kaydı** | Build + teknik QA + uzman review; efor tavanı: [ops/esikler.md](ops/esikler.md) | ✔ İnsan game-feel |
| Kreatif test | M6-Web | A6 | 15 sn kayıt + kreatif analiz + uzman review | Kreatif brief'ler + test planı + test sonucu (`games/<oyun>/test/`) | 3 sn kuralı; kreatif matris; test planı testten önce yazılır | ✔ Bütçe ve kanal onayı |
| Unity Geliştirme | M5-Unity | A5 (Unity) | Web prototip (tam döngü) + GDD + M6 sinyali | Oyun reposunda oynanabilir build | Cihaz build uyumluluğu; QA çeklisti; web ↔ Unity parite ([ADR-0007](docs/decisions/ADR-0007-web-unity-eszamanlilik.md)) | Cihazda game feel |
| Mobil test | M6-Unity | A6 | Gameplay kaydı + kreatif analiz | Kreatif brief'ler + kampanya + pano | 3 sn kuralı; kreatif matris | ✔ Bütçe onayı |
| Karar | M7 | A7 (`a7-infaz`, ayrı bağlam) | Test verileri | Karar raporu (eşik karşılaştırmalı) | Deterministik eşik karşılaştırması (betik) — LLM karar vermez | ✔ Nihai karar |
| Yayın | M8 | A8 | BÜYÜT kararı | Store metni + keyword + görsel konseptleri | Release checklist | ✔ Yayın onayı |
| Sürekli iyileştirme | Tüm hat | İşi yapan ajan (satır) · A9 (ayıklama hazırlığı) · A7 (kill-log) | Oyun oturumları + analytics + retrolar | [ops/geri-besleme.md](ops/geri-besleme.md) satırları → MEMORY.md, şablon, şasi işi; kill-log | Defterinde `yeni` satırı kalan oyun kapanmaz (§5) | Ayıklama: Nazım |

## 2. Aşama geçiş kuralları

- Bir aşama, çıktı dokümanı **şemaya/şablona uygun ve eksiksiz** olmadan kapanmaz (denetim: §7).
- İnsan kapısı olan aşamalarda onay kaydı DECISIONS.md'ye düşülür (tarih + karar + tek imza).
- DÜZELT hakkının sınırı ve karar mantığı [ops/esikler.md](ops/esikler.md)'dedir; sınır aşılırsa (ikinci zayıf sonuç) otomatik ÖLDÜR tartışması açılır.
- **M5-Web çıkışı:** tam döngü değil, his onaylı kahraman an + 15 sn oynanış kaydı ([ADR-0011](docs/decisions/ADR-0011-m5-web-once-kahraman-an.md), taslak). İstasyon id'leri ve adları değişmez.
- **Web-First Prototipleme:** GDD onayının ardından görsel referanslar (HTML/CSS kodu veya JPG/PNG) `games/<oyun>/gorsel/` klasörüne alınır. M5-Web aşamasında kahraman an web prototipte kurulur; A10–A12 teknik/gameplay/psikoloji review paketi hazırlanır ve ardından insan game-feel testi yapılır.
- **M6 sırası:** Kreatif brief ve test planı hazırlığı insan game-feel kapısını beklemeden sürebilir; bütçe talebi ve Unity Port Kapısı his onayı kapanınca açılır. Kreatif test, his onaylı kahraman anın 15 sn kaydıyla yapılır. Bütçe ve kanal onayı olmadan kampanya başlatılamaz; test planı (tahmin, ölçülecek metrikler, karar değeri) testten önce yazılır.
- **Döngünün kalanı ve Unity'ye Geçiş:** Ekonomi, ilerleme ve içerik yalnız M6-Web sinyali geçerse web'de yazılır; o noktadan sonra **web önde, Unity izler** (iki tarafın "bitti" tanımı: [ADR-0007](docs/decisions/ADR-0007-web-unity-eszamanlilik.md)). Unity Port Kapısı insan onayı + M6 sinyali ister; kapı geçilince Unity projesi oluşturulur ve şasi geliştirmelerine başlanır.
- Her aşama sonunda CONTEXT.md ve ACTIONS.md güncellenir (bkz. CLAUDE.md kapanış ritüeli).
- Aşama ya da kapı değişince `ops/hat-durumu.json` güncellenir ve pano yeniden üretilir (§6).
- İnsan kapısı kapanırken o oyunun geri besleme satırları ayıklanır (§5).

## 3. Yeni oyun başlatma

Tetik: M2'den yeşil ışık almış bir GameBrief.

1. **Aşama 1 - Dokümantasyon:** `games/<oyun-adi>/` klasörü açılır ve `brief.md` (GameBrief v1) oluşturulur; `kanca` alanı kahraman anı yazar. Ardından A3 GDD, oyun mekanikleri, ekran tasarımları ve akışını içeren `gdd.md` dokümanını hazırlar.
2. **Aşama 2 - GDD Onayı:** Dokümanlar Nazım tarafından incelenir ve onaylanır.
3. **Aşama 3 - Görsel (M4):** Onaylanan dokümanlar doğrultusunda A4 ajanı stil rehberini, asset listesini ve görsel üretim aracı promptlarını hazırlar. Çıktı tipi (HTML/CSS kodu mu yoksa JPG/PNG mockupları mı olacağı) belirlenir ve görsel referanslar `games/<oyun-adi>/gorsel/` klasörüne kopyalanır. Araca özgü yönergeler `agents/_dis-araclar/` altındadır.
4. **Aşama 4 - Web Prototip (M5-Web):** A5 (Web) kahraman anı oynanabilir web prototipte kurar ve 15 sn oynanış kaydını alır (efor tavanı: [ops/esikler.md](ops/esikler.md)). Web yığını oyun reposunda seçilir ve oyunun mimari belgesine yazılır; fabrika yığın dayatmaz.
5. **Aşama 5 - Uzman Review ve İnsan Testi:** A10–A16 içinden ilgili uzmanlar review dosyalarını `games/<oyun>/reviews/` altına bırakır. A5 build/QA paketini tamamlar; Nazım web prototipi bizzat oynar, game-feel kapısını ve gerekiyorsa tek polish kapsamını kaydeder.
6. **Aşama 6 - Kreatif test (M6-Web):** İnsan his kapısı geçerse A6, A14–A16 desteğiyle 15 sn kayıttan kreatif test brief'ini ve test planını hazırlar. Bütçe ve kanal onayı olmadan kampanya başlatılmaz.
7. **Aşama 7 - Unity Geliştirmelerine Geçiş (M5-Unity):** M6-Web sinyali geçerse döngünün kalanı web'de yazılır; ardından Unity Port Kapısı (insan onayı + M6 sinyali) geçilince Unity oyun reposunda Unity dosyaları oluşturulur (web prototip aynı repoda yaşıyorsa o repo kullanılır), `templates/game-docs/` seti kopyalanır ve Unity portu/geliştirmesi tetiklenir (efor tavanı: [ops/esikler.md](ops/esikler.md)).
8. `games/README.md` kayıt defterine satır eklenir; CONTEXT.md aktif oyunu gösterir.
9. `ops/hat-durumu.json`'a oyun kaydı eklenir (yeşil ışık tarihi, skor, öldürme koşulu, ilk kapı) ve pano üretilir.
   Oyun reposunun CLAUDE.md / AGENTS.md dosyaları şablondaki "Fabrikaya geri besleme" bölümüyle açılır.

Claude Code kısayolu: `/new-game <isim>` (bkz. [.claude/commands/new-game.md](.claude/commands/new-game.md))

## 4. Haftalık ritim (Faz 1–2)

Fabrikada tek insan vardır ([ADR-0012](docs/decisions/ADR-0012-tek-insan-ajan-operator.md), taslak): ajan hazırlar, Nazım karar verir. Günler yönlendiricidir.

- **Pzt:** Önce hat panosu (§6): en uzun bekleyen insan kapısı. Sonra A2 pazar radarı taramasını çalıştırır (`/radar`); ad library ve TikTok taraması tarama aracıyla yapılıp `radar/taramalar/` klasörüne aktarılır; Nazım 10 aday kartını inceler.
- **Salı–Çar:** A5 (Web) kahraman anı ve 15 sn kaydı üretir (M5-Web); görsel üretim aracı çıktıları entegre edilir.
- **Per–Cuma:** Nazım web prototipi oynar, ajanla yazışarak iyileştirilir. M6-Web sinyali ([eşikler](ops/esikler.md)) ve Nazım onayıyla Unity port (M5-Unity) başlatılır.
- **Cmt:** Hat panosu ve metrikler ajan raporuyla sunulur; Nazım game feel'i cihazda test eder (son söz Nazım); gerekiyorsa M7 karar oturumu.
- Yeşil ışık adaylarının referans oyunlarını Nazım indirir ve 10 dk oynar.

## 5. Geri besleme döngüsü (oyun → fabrika)

Gerekçe: [ADR-0008](docs/decisions/ADR-0008-geri-besleme-ve-hat-panosu.md) (taslak). Defter: [ops/geri-besleme.md](ops/geri-besleme.md).

| Adım | Ne zaman | Kim | Ne yapar |
|---|---|---|---|
| 1. Yakala | Her iş paketinin sonunda (oyun reposunda ya da burada) | İşi yapan ajan | Süzgeç sorusunu sorar: "bu bulgu farklı mekanikli bir oyunda da çıkar mı?" Çıkarsa deftere tek satır (`yeni`). Raporda "Fabrikaya: GB-0xx / yok" |
| 2. Ayıkla | Her insan kapısı kapanışında; oyun kapanırken (ÖLDÜR / BÜYÜT) | A9 hazırlar, **Nazım karar verir** | `/retro <oyun>`: `yeni` satırlar tek tek `kabul` (ACTIONS'a F-işi) ya da `red` (gerekçe) |
| 3. İşle | Kabul edilen işin sırası gelince | İlgili ajan | Ders → MEMORY.md · şablon/şema/spec → ADR ile · şasi → şasi işi · süreç → ADR ile. Satır `islendi` olur, işlendiği yere link verir |

Kurallar:
- Oyun reposundaki oturum fabrikanın şablon, şema, spec, eşik ve kural dosyalarını değiştirmez; yalnız deftere yazar.
- Satır silinmez. Kanıtı olmayan satır "izlenim" diye işaretlenir.
- Oyuna özgü denge sayısı, seviye ve tek seferlik hata deftere girmez.
- **Oyun kapanış kuralı:** defterinde `yeni` satırı kalan oyun kapanmış sayılmaz. Öldürülen oyun en çok ders bırakan oyundur.
- Defter üretimin yerine geçmez. Ayıklanmayan defter gürültüdür: oyun başına `yeni` satır sayısı panoda görünür.

## 6. Hat panosu (izleme ve raporlama)

Tek kaynak: [ops/hat-durumu.json](ops/hat-durumu.json). Üretilen görünümler: [ops/hat-panosu.md](ops/hat-panosu.md)
ve `website/pano.html`. Üretim: `node tools/pano.mjs` (denetim: `--kontrol`).

- **Ne gösterir:** her oyunun M0 → M8 üzerindeki yeri, açık insan kapısı (kapı kartı: §8) ve kaç gündür beklediği,
  sıradaki adım, öldürme koşulu, uyarılar, oyun başına geri besleme sayıları, override sayacı, cetvel kalibrasyonu
  (yeşil ışık skoru ile pazar sonucu yan yana).
- **Kim günceller:** aşamayı, kapıyı ya da sıradaki adımı değiştiren işi yapan ajan, aynı oturumda.
- **Tekrar yok:** hat verisinde kaydı olan oyunun aşama durumu `games/README.md`, durum kartları, CONTEXT ya da
  oyun reposunda tekrarlanmaz; oralar panoya link verir. Çelişki görülürse hat verisi düzeltilir ve çelişen
  satır silinir.
- **Kapsam:** pano yalnız hat verisinde kaydı olan oyunu gösterir. Kaydı yeni oyunda `/new-game`, mevcut oyunda
  o oyunun kendi oturumu açar; o zamana kadar oyunun durum kartı geçerlidir.
- **Eşik yok:** pano eşik kopyalamaz, karar vermez; eşikler [ops/esikler.md](ops/esikler.md)'dedir.
- **Okuma sırası:** önce "Kapı kartları" bölümü (bekleyen insan kapıları, en uzun bekleyen üstte). En uzun bekleyen kapı o haftanın ilk işidir.
- Kısayol: `/durum`.

## 7. İstasyon çıkış koşulları

Bir istasyon, çıkış kanıtı varsa ve denetimi yeşilse kapanır. Kanıtın dosyası §1'deki "Çıktı dokümanı" sütunundadır, insan kapısı "İnsan kapısı" sütunundadır; burada yalnız denetim, ek kanıt ve kapı kapanınca ne olduğu yazılır. Şemalı çıktılar `node tools/dogrula.mjs <dosya>` (hepsi: `--hepsi`) ile, hat verisi `node tools/pano.mjs --kontrol` ile doğrulanır. Eşik sayıları burada yoktur: [ops/esikler.md](ops/esikler.md).

| İstasyon | Çıkış kanıtı (dosya §1'de; burada denetim ve ek kanıt) | Sonraki otomatik iş |
|---|---|---|
| M1 | Her aday kartı aday kartı şemasına uygun ve kanıtlı (yoksa "doğrulanamadı"); kapanış paragrafı en güçlü 2 adayı söyler | A1, Nazım'ın seçtiği kartları cetvelle skorlar |
| M2 | Skor tablosu: `node tools/karar.mjs --cetvel <kriter=puan,...>` (cetvel toplamı + veto); GameBrief: `node tools/dogrula.mjs games/<oyun>/brief.md` (completion) | Yeşil ışıkta `/new-game`: oyun kaydı + hat kaydı (§3) |
| M3 | `gdd.md` şablona uygun; psikoloji spesifikasyonu madde madde denetlenmiş ([GAME_FACTORY.md](GAME_FACTORY.md) §6) | GDD onayından sonra A4 görsel paketini hazırlar |
| M4 | Stil rehberi, asset listesi ve juice checklist tamam; görsel referanslar `gorsel/` altında | A5 kahraman an prototipine başlar (M5-Web) |
| M5-Web | His onaylı kahraman an + 15 sn oynanış kaydı; build ve teknik QA sonucu; uzman review paketi; efor tavanı karşılaştırması ([ops/esikler.md](ops/esikler.md)); web prototip belgesi ([şablon](templates/game-docs/16-WEB_PROTOTYPE.md)) | A6 kreatif brief ve test planını hazırlar (tahmin, metrikler, karar değeri testten önce) |
| M6-Web | Test planı + test sonucu `games/<oyun>/test/<YYYY-AA-GG>-<nokta>.test.json`; `node tools/karar.mjs <test-sonucu.json>` (eşik karşılaştırma + öneri) | Sinyal geçerse döngünün kalanı web'de yazılır ve Unity Port Kapısı kartı hazırlanır; geçmezse karar paketi (§2, M7 mantığı) |
| M5-Unity | Oyun reposunda cihaz build'i; QA çeklisti; web ↔ Unity parite testleri ([ADR-0007](docs/decisions/ADR-0007-web-unity-eszamanlilik.md), [şablon](templates/game-docs/17-WEB_UNITY_PARITE.md)) | Cihazda game feel kartı; geçince A6 gameplay kaydından kreatifleri hazırlar |
| M6-Unity | Test sonucu dosyası + `node tools/karar.mjs <test-sonucu.json>` | A7 karar paketini hazırlar |
| M7 | Karar raporu (`karar-raporu.v1`, `games/<oyun>/test/`): sayılar `node tools/karar.mjs <test-sonucu.json> --json` çıktısından gelir; rapor ayrı bağlamda `a7-infaz` alt ajanıyla yazılır. Eşik okuma kuralı (aralıklı eşik, kırmızı sayımı, eksik metrik): [ops/esikler.md](ops/esikler.md) | ÖLDÜR → `ops/kill-log.md` + `/retro`; DÜZELT → M6-Unity; BÜYÜT → A8 store paketi |
| M8 | `games/<oyun>/aso/` + release checklist ([şablon](templates/game-docs/15-RELEASE_CHECKLIST.md)) | Yayın onayı kartı hazırlanır; yayını ajan başlatmaz |

**Durum adları.** Otonomi modelindeki durum makinesi ([tarihî kaynak](docs/strategy/game-factory-autonomous-operating-model.md) §4) yeni bir durum alanı değildir; hat verisindeki (konum, kapı) çiftine şöyle karşılık gelir. Aşama durumunun tek kaynağı pano olarak kalır.

| Eski durum adı | Hat verisinde (konum · kapı) |
|---|---|
| RADAR · CANDIDATE_READY | M1 |
| GREENLIGHT_PENDING | M2 · Yeşil ışık |
| BRIEF_READY · GDD_PENDING | M3 · GDD onayı |
| WEB_BUILDING · HUMAN_FEEL_TEST · WEB_PASS | M5-Web · sürüyor · Web his onayı · bitti |
| CREATIVE_TEST_PENDING | M6-Web · bütçe ve kanal onayı |
| UNITY_GATE_PENDING | M6-Web bitti · Unity Port Kapısı |
| UNITY_BUILDING · MOBILE_TEST_PENDING | M5-Unity · cihazda game feel — M6-Unity · bütçe onayı |
| KILL / FIX / SCALE | M7 · nihai karar |
| ASO_READY · RELEASE_PENDING · LIVE_LEARNING | M8 · sürüyor · yayın onayı · bitti |

## 8. Otonom çalışma kuralları

Kaynak: [otonomi modeli](docs/strategy/game-factory-autonomous-operating-model.md) §3, §5, §10 ve [ADR-0009](docs/decisions/ADR-0009-otonomi-kademeleri.md) (taslak). İlke: **para harcayan ya da yayına giden hiçbir adımı ajan başlatmaz.**

### Kademeler

Otonomi istasyona göre değil, geri alınabilirliğe ve paraya göre dört kademede tanımlanır:

| Kademe | Kural | Ne girer |
|---|---|---|
| 0 — Otomatik | Sormaz, kayıt düşer | Pano üretimi, tutarlılık denetimi, sözleşme doğrulama, eşik karşılaştırma, defter ön ayıklaması, radar taraması |
| 1 — Bildir ve ilerle | 48 saat itiraz yoksa yürür | Mimari, GDD ve stil onayı; ADR taslakları. **ONAYLI DEĞİL:** onay bekliyor; o zamana kadar bu onaylar insan kapısıdır |
| 2 — Hazırla, insan başlatır | Ajan hazırlar, başlatmaz | Test paketi ve kampanya taslağı belgesi; yayın paketi |
| 3 — Yalnız insan | Devredilmez | Cihazda his testi, yeşil ışık, bütçe ve kanal, ÖLDÜR / DÜZELT / BÜYÜT, eşik değişikliği, zamanlama |

Kademe 0 "soru sormaz" demektir, "kendiliğinden başlar" demek değil: bugün her koşu elle başlatılır; zamanlanmış çalışma kapalıdır ve zamanlamak Nazım'ın kararıdır. Tablonun dayanağı ADR-0009 taslaktır; yürürlük durumu için ADR'ye bakılır.

### Soru sormayan operasyon

Ajan rutin uygulama adımlarında insana soru sormaz. Varsayılan akış:

1. `CONTEXT.md` okunur (okuma sırası: [CLAUDE.md](CLAUDE.md)).
2. `ACTIONS.md`'den ilk uygulanabilir iş seçilir.
3. Girdi belgeleri ve şema okunur.
4. İş tamamlanır.
5. Test, build ve doğrulama komutları koşulur (§7).
6. Çıktı dosyaları ve hat verisi güncellenir.
7. Gerekiyorsa ilgili uzman review paketi oluşturulur ya da güncellenir.
8. Sonraki insan kapısı kapı kartı biçiminde hazırlanır.

Ajan yalnız şu durumlarda durur:
- Para harcama veya dış kampanya başlatma izni gerekiyorsa.
- Store, hesap, satın alma veya üçüncü taraf iletişimi gerekiyorsa.
- İnsan game-feel testi olmadan ilerlenemiyorsa.
- Birbiriyle çelişen insan kararı varsa.
- Değişmez eşik veya şema değişikliği gerekiyorsa.
- Güvenli ve geri alınabilir varsayım yapılamıyorsa.

Durduğunda açık uçlu soru sormaz; kapı kartını verir.

### Ajan raporu standardı

Her görev sonu raporu şu altı başlığı kullanır:

```text
## Tamamlanan iş
## Kanıt ve test
## Değiştirilen dosyalar
## İnsan kapısı
## Açık riskler
## Sonraki otomatik iş
```

Rapor başarı ilan etmez: "oyun başarılı" değil, "build geçti; insan game-feel testi bekleniyor" der ve açık riski yazar. Oturum kapanış satırları ("Fabrikaya: …", commit önerisi) [CLAUDE.md](CLAUDE.md)'dedir.

### Kapı kartı

İnsan kapısında ajan şu biçimi verir:

```text
KAPI: M5-Web game-feel
YAPILACAK: URL'yi aç, 3 senaryoyu oyna.
SÜRE: 10 dakika.
KAYIT: A / B / C seçeneği + kısa gözlem.
SONRAKİ İŞ: Seçime göre otomatik yürütülecek.
```

Kartın verisi [ops/hat-durumu.json](ops/hat-durumu.json)'dadır: `kapi.yapilacak`, `kapi.sure`, `kapi.kayit` (KAPI kapı adından, SONRAKİ İŞ oyunun `sonraki_adim` alanından gelir). Kartı pano üretir ([ops/hat-panosu.md](ops/hat-panosu.md)); elle yazılmaz.

### Hat bekçisi

`/bekci` komutudur ([.claude/commands/bekci.md](.claude/commands/bekci.md)): hat verisini okur, denetimleri koşar, Kademe 0 işlerini çalıştırır ve en çok 3 maddelik bir karar kuyruğu çıkarır; her madde tek ekran ve kapı kartı biçimindedir. **Elle çalışır, zamanlanmaz.** Bekçi karar vermez, para ya da yayın adımı başlatmaz.
