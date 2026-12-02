# ACTIONS — Aktif Eylem Kuyruğu

> Fabrika seviyesi iş kuyruğu. Oyun-içi görevler oyun reposundaki BACKLOG'da yaşar
> (Toy Pile: `game-toy-pile/docs/14-BACKLOG.md`); burada yalnız hat/kapı seviyesi işler tutulur.
> Durumlar: ⬜ açık · ⏳ sürüyor · ⛔ insan kararı bekliyor · 🔒 ön koşul bekliyor · ✅ bitti (+ tarih). Satır biçimi: aşağıda "Kural".

**Son güncelleme:** 2026-12-02 · Büyük resim ve kapıda bekleme süreleri: [ops/hat-panosu.md](ops/hat-panosu.md)

---

## Şimdi (Faz 1 kritik yolu — hat tasarım revizyonu için durdu)

| ID | İş | Makine | Sorumlu | Durum | Son tarih |
|---|---|---|---|---|---|
| F-000 | **Tasarım revizyonu:** kök neden analizi tamam (bar disiplini + görsel kimlik). Kod tarafı: T-501/502 ✅ DONE. İnsan tarafı: T-503/504/505/506 ✅ DONE (2026-07-14 doğrulandı) — bkz. `game-toy-pile/docs/14-BACKLOG.md` §E. Yeni açık madde: T-507 (TileBar/kamera FOV Play Mode doğrulaması) ⬜ | M3 | Nazım (+A3/A5) | ⏳ | — |
| F-001 | Toy Pile asset kaplama + juice (3D modeller ✅, SFX ✅, partikül ⏳ T-203) | M4 | Nazım (+A4) | ⏳ | 18 Tem |
| F-001b | Kombo pitch testi (T-204) + şok dalgası/kamera game feel ince ayarı (T-205) | M5 | Nazım | ✅ | 19 Tem |
| F-002 | Rakip kreatif analizi (Zen Match, Triple Match 3D, Match Factory!, Tile Busters) | M1/M6 | Analist (+A2) | ⏳ | 19 Tem |
| F-003 | Test altyapısı: kampanya taslağı (harcamasız) + sonuç panosu iskeleti | M6 | Analist (+A6) | ⬜ | 20 Tem |
| F-004 | Google Play yeni hesap kısıtı doğrulaması (CTR-proxy fallback kararı) | M6 | Analist | ⬜ | 19 Tem |
| F-005 | Game feel günü: cihazda oynama + düzeltme listesi + scope freeze | M5 | Nazım + Analist | ✅ | 19 Tem |
| F-006 | Gameplay kaydı → 3–5 reklam kreatifi (3 sn kuralı) | M6 | Nazım (+A6) | ✅ (T-301/302) | 21 Tem |
| F-007 | İmza mutabakatı (kim ödüyor + gelir modeli taahhüdü) — yazılı | Kapı | Nazım + Analist | ⬜ | 21 Tem |
| F-008 | Pazarlanabilirlik testi canlıya alma ($100–200) | M6 | Analist | ⛔ **F-000 + F-007 ön koşul** — tasarımı beğenmediğin haliyle test için para harcama | 22 Tem (kayabilir) |
| F-009 | **Arrow Puzzle GDD Tasarımı:** GDD v1.1 revize taslak hazır (2026-07-14: kalp modeli pivotu + mekanik düzeltmeler, `game-arrow-puzzle/docs/04+05+02+09`). Kalan: Nazım M3 onayı (ön koşul: F-109) | M3 | A3 GDD (+Nazım) | ⏳ | 21 Tem |

## Sırada (Faz 1 sonrası)

| ID | İş | Makine | Sorumlu | Durum |
|---|---|---|---|---|
| F-101 | İlk 48 saat test okuması + pano raporu | M6 | Analist (+A6) | ⬜ |
| F-102 | M7 karar paketi: eşik karşılaştırma raporu | M7 | Analist (+A7) | ⬜ |
| F-103 | GameBrief v1 şemasının kilitlenmesi (schemas/gamebrief.v1.json) | — | A1 + Nazım | ⬜ |
| F-104 | İlk tam radar taraması (10 aday kartı) → [radar/taramalar/2026-W29.md](radar/taramalar/2026-W29.md) | M1 | Analist (+A2) | ✅ 2026-07-14 |
| F-107 | W29 M2 skorlaması + yeşil ışık kapısı — Arrow Puzzle 63/70 (kayıt: [DECISIONS.md](DECISIONS.md) + [brief](games/arrow-puzzle/brief.md)) | M2 | A1 + Nazım | ✅ 2026-07-14 |
| F-109 | Yeşil ışık ritüelinin insan adımı: referans oyunları bizzat indir + 10'ar dk oyna (Arrow Puzzle ailesi; All in Hole kıyas için) + TikTok CC reklamlarını izle — M3 GDD onayından ÖNCE | M2 | Nazım + Analist | ⬜ |
| F-108 | W29 tamamlama taraması: R-01 publisher/indirme + R-10 Magic Sort mekanik doğrulaması (arama limiti sonrası) | M1 | Analist (+A2) | ⬜ |
| F-105 | Antigravity vs Claude Code A/B kararı (`uretim.arac` varsayılanı) | — | Nazım | ⬜ |
| F-106 | Dış araç kurulumları: Claude Desktop projesi + ChatGPT projesi + ilk Manus görev denemesi (talimatlar: `agents/_dis-araclar/`) | — | Nazım + Analist | ⬜ |
| F-110 | Toy Pile M5-Web proof-of-concept: Babylon.js + React dikey dilim oluşturuldu; pointer pick/state ref akışı düzeltildi, seçili oyuncak outline'ı eklendi, FTUE yalnız ilk level'a sınırlandı ve near-miss sonrası bar geneli üçlü taraması yapıldı. Tarayıcıda insan game-feel kontrolü bekliyor | M5-Web | A5 + Nazım | ⏳ |
| F-111 | Toy Pile Hybrid-Casual ekonomi sözleşmesi + LTV/ARPU/IAP ölçüm notları | M3/M7 | A3/A9 + Nazım | ✅ 2026-11-23 |
| F-112 | A2 `webpage_extract` işletim protokolü ve radar komut entegrasyonu | M1 | A2/A9 | ✅ 2026-11-23 |
| F-113 | **Çekçek kayıt mutabakatı:** [DECISIONS.md](DECISIONS.md)'deki yeşil ışık satırına (59/70, rekabet vetosu override) "onaylı" işareti; override'ın [ops/esikler.md](ops/esikler.md) "Kayıtlı istisnalar"a işlenip işlenmeyeceği (dosya yalnız Nazım'ın). Kayıt: [games/cleaner/](games/cleaner/) | M2 | Nazım | ⛔ insan işareti bekliyor |
| F-114 | Çekçek GDD: v0.1 taslak + 2026-11-25 karar eki oyun reposunda (`game-cleaner/docs/04-GDD-v0.1.md`). Kalan: açık sorular + araç modu seçimi → v1.0 onayı (`game-cleaner` GC-004, GC-015) | M3 | A3 GDD (+Nazım) | ⏳ |
| F-115 | Çekçek M5-Web: "kahraman an + 15 sn video" kapsamı (Nazım kararı 2026-11-25); iki dilim (`game-cleaner` GC-014, GC-016) → web his onayı | M5-Web | A5 (+Nazım) | ⏳ iki dilimin kodu tamam (2026-11-26); araç seçimi `manual` (2026-11-27); görsel geçiş + ıslak-kuru makine kodu (2026-11-28); kapı F-119 |
| F-116 | Çekçek kreatif testi: web'den çekilen 15 sn video ile. Ölçü ve kanal (CTR-proxy / web prototip CPI) ile bütçe test günü ayrıca onaylanır; sonuç Unity Port Kapısı'nın dayanağı. F-004 sonucu girdidir | M6-Web | Nazım (+A6) | ⛔ F-115 + bütçe onayı ön koşul |
| F-117 | Çekçek Unity hazırlığı: şasi dağıtım biçimi (kopya / Unity package) ve sözleşme uyumu — şasi `game-toy-pile/Assets/_Chassis` altında, farklar [durum kartında](games/cleaner/README.md); oyun reposunda git + Unity projesi; eksik `templates/game-docs` dokümanları | M0/M5-Unity | Nazım (+A5) | ⏳ 2026-11-28 kısmi override (`game-cleaner/DECISIONS.md`): şasi kopya d10cc4b, Unity projesi + P1 çekirdek portu ✅ (EditMode 41/41); tam port F-116 sonucuna bağlı |
| F-118 | Çekçek Hybrid-Casual ekonomi sözleşmesi ([Toy Pile örneği](games/toy-pile/hybrid-casual-economy-v1.md)) — Unity kapısı geçilince, port başlamadan önce | M3/M7 | A3 (+Nazım) | ✅ 2026-11-28 tasarım onaylı, öne alındı (`game-cleaner/docs/08-EKONOMI-SOZLESMESI.md`, D1–D6); kod Unity P2+ |
| F-119 | **M5-Web human feel gate:** public URL'de `contextual`, `auto-phase`, `manual` modlarını karşılaştır; K1–K3 capture'larını izle; sonucu `game-cleaner/DECISIONS.md`'ye kaydet. *2026-11-27: mod seçildi (`manual`); kart yalnız `manual` + çekçek boyları için doldurulur. Girdi: uzman review paketi [games/cleaner/reviews/](games/cleaner/reviews/)* | M5-Web | Nazım | ⛔ insan oynama testi bekliyor |
| F-120 | İnsan sonucu olumluysa K1–K3 üzerinden M6 kreatif/CPI test brief'i hazırla; bütçe ve kanal onayı olmadan kampanya başlatma | M6-Web | A6 + Nazım | 🔒 F-119 + bütçe onayı |
| F-121 | M6 kreatif testi geçerse Unity Port Kapısı'nı değerlendir; aksi halde tek polish/kill raporu | M5-Unity | A5/A7 + Nazım | 🔒 F-120 sonucu |
| F-122 | **Web ↔ Unity eşzamanlılık** ([ADR-0007](docs/decisions/ADR-0007-web-unity-eszamanlilik.md), taslak): Çekçek pilotu (web önde, Unity izler; `game-cleaner` GC-022, `docs/09`). Pilot sonucu → WORKFLOW Aşama 7 alt bölümü + şablon belgesi | M5-Web / M5-Unity | A5 + Nazım | ⏳ pilot (2026-11-28); değerlendirme Çekçek Unity P4 ya da ilk 5 ortak iş |
| F-123 | **Geri besleme döngüsü + hat panosu onayı** ([ADR-0008](docs/decisions/ADR-0008-geri-besleme-ve-hat-panosu.md), taslak): yön Nazım'ın 2026-11-28 talimatı; mekanizma (defter, süzgeç, ayıklama ritüeli, tek veri dosyası + `tools/pano.mjs`) onay bekliyor. Onayla ya da değişiklik iste | Tüm hat | Nazım | ⛔ insan onayı bekliyor |
| F-124 | Geri besleme kuralını `game-arrow-puzzle` klasörüne işle (CLAUDE.md / AGENTS.md "Fabrikaya geri besleme" bölümü; şablon: [templates/game-repo-CLAUDE.md](templates/game-repo-CLAUDE.md)). Aynı oturumda `arrow-puzzle` hat kaydı denetlenir (bugünkü kayıt yalnız fabrika kayıtlarından aktarıldı). Genel kural: hat verisinde kaydı olmayan oyunun kaydını ve kural kopyasını o oyunun kendi oturumu açar | Tüm hat | A9 (+Nazım) | ⬜ F-123 sonrası |
| F-125 | **İlk geri besleme ayıklaması:** Çekçek'in 14 satırı (GB-001…GB-014) — `/retro cleaner`. Zaman: web his kapısı (F-119) kapanırken | Tüm hat | Nazım (+A9) | ⬜ F-119 ile birlikte |
| F-126 | Hat verisinde kaydı olan oyunların durum kartlarındaki "Hat konumu" tablolarını panoya indir (`games/cleaner/README.md`, `games/arrow-puzzle/README.md`): aşama zinciri karttan çıkar, oyuna özgü notlar kalır. Bugün bu iki karta yalnız pano işareti kondu | — | A9 | ⬜ |
| F-127 | Hat verisine efor kaydı: aşama başına harcanan saat (web tavanı ve Unity tavanıyla karşılaştırma için; tavanlar [ops/esikler.md](ops/esikler.md)). Alan adı ve kimin, ne zaman yazacağı kararı; defter satırı GB-013 | M5 | Nazım (+A9) | ⬜ F-125'te kararlaştırılır |
| F-128 | Metodoloji sitesinin ana stili eksik: `website/styles.css` yalnız `.experts-*` kurallarını içeriyor (1,4 KB; git geçmişinde de öyle), `index.html`'de satır içi stil yok. Sayfanın tarayıcıda nasıl göründüğü doğrulanmadı | — | Nazım | ⬜ bulgu (2026-11-28, pano üretimi sırasında) |

## Fabrika incelemesi (2026-11-30) ve uygulaması (2026-12-02)

Kaynak: Nazım'ın istediği inceleme oturumu (2026-11-30) ve "uygula" talimatı (2026-12-02). Dört yön kararı Nazım'ın
2026-12-02 seçenekli yanıtlarıdır ([DECISIONS.md](DECISIONS.md)); yazılanların hepsi taslaktır, "onaylı" işareti
Nazım'dadır (F-142). Çekçek'in 2026-11-30 kararı (kreatif test web videosuyla, P3–P4 paralel) oyun reposundadır:
`game-cleaner/DECISIONS.md` ¹². Bu bölüm yeni satır biçimini kullanır (aşağıda "Kural").

| ID | İş | Makine | Sahip | Durum | Engel | Çıkış kanıtı |
|---|---|---|---|---|---|---|
| F-129 | **Otonomi kademeleri + Faz 3a / 3b ayrımı** ([ADR-0009](docs/decisions/ADR-0009-otonomi-kademeleri.md), taslak). 2026-12-02 yönü: "ajanlar şimdi, rutin kapalı". Kademe tablosu [WORKFLOW §8](WORKFLOW.md)'e yazıldı. Kademe 1 (mimari, GDD ve stil onayının 48 saatlik itiraz penceresine dönmesi) tabloda "ONAYLI DEĞİL" işaretiyle duruyor; ayrı karar ister | Tüm hat | Nazım | ⛔ insan kararı bekliyor | Kademe 1 kararı | DECISIONS satırı; WORKFLOW §8'de Kademe 1 işareti kalkar ya da satır silinir |
| F-130 | Faz 3a betikleri ([ADR-0010](docs/decisions/ADR-0010-makinece-okunur-esik-ve-sozlesme.md), taslak): `tools/karar.mjs` (eşik karşılaştırma, cetvel, tablo üretimi, denetim), `tools/dogrula.mjs` (sözleşme doğrulama), `tools/ortak.mjs`; sayılar `ops/esikler.json`'da, beş sözleşme `schemas/` altında. Efor kaydı yazılmadı (F-127) | M2 / M6 / M7 | A7 | ✅ bitti 2026-12-02 (taslak; onay F-142) | — | `node tools/karar.mjs --kontrol` ve `node tools/dogrula.mjs --hepsi` hatasız |
| F-131 | Faz 3a ajanları ve komutları ([ADR-0009](docs/decisions/ADR-0009-otonomi-kademeleri.md), taslak): dokuz alt ajan `.claude/agents/` altında (a1-producer, a2-radar, a3-gdd, a4-gorsel, a6-test, a7-infaz, a8-aso, a9-dokuman, konsey); on iki komut `.claude/commands/` altında, işi alt ajana devreder ve dönüşte betikle doğrular. A1–A9 spec'leri şablon v2'ye taşındı. A0 ve A5 için alt ajan yok (A5 oyun reposunda çalışır). a6-test kampanya kurmaz, bütçe yazmaz; a7-infaz ayrı bağlamda çalışır, karar vermez. Akış gerçek test verisiyle denenmedi | Tüm hat | A9 | ✅ bitti 2026-12-02 (taslak; onay F-142) | — | `.claude/agents/` ve `.claude/commands/` dosyaları; her tanım kendi `agents/Ax-*/spec.md` dosyasına bağlı |
| F-132 | Hat bekçisi: `/bekci` elle çalışan komut olarak yazıldı (hat verisini okur, kapı kartlarını ve en çok 3 maddelik karar kuyruğunu verir). Zamanlanmadı; zamanlama F-144 | Tüm hat | A1 | ✅ bitti 2026-12-02 (taslak; onay F-142) | — | `.claude/commands/bekci.md`; [WORKFLOW §8](WORKFLOW.md) "Hat bekçisi" |
| F-133 | **Hat sırası "önce kahraman an"** ([ADR-0011](docs/decisions/ADR-0011-m5-web-once-kahraman-an.md), taslak): M5-Web çıkışı his onaylı kahraman an + 15 sn kayıt; M6-Web testi o kayıtla; döngünün kalanı yalnız sinyal geçerse. WORKFLOW, şablonlar ve test planı buna göre yazıldı. İstasyon adları ve kimlikleri değişmedi | M5-Web / M6-Web | Nazım | ✅ bitti 2026-12-02 (taslak; onay F-142) | — | [WORKFLOW §3 ve §7](WORKFLOW.md); `templates/game-docs/16-WEB_PROTOTYPE.md`, `12-CPI_TEST_PLAN.md` |
| F-134 | **Öneri: kapı süresi.** Belirli bir günü geçen insan kapısı için otomatik "park / ÖLDÜR" paketi; sessizlik = park. Pano bugün yalnız kapı yaşını gösterir, sınır uygulamaz | Tüm hat | Nazım | ⛔ insan kararı bekliyor | — | DECISIONS satırı; kabul edilirse sınır `ops/esikler.json`'a ve pano uyarısına işlenir |
| F-135 | **Override kuralı.** Yapılan (2026-12-02): panoda oyun başına override sayacı ve "Cetvel kalibrasyonu" bölümü. Bugünkü toplam 4 = Çekçek'te üç Unity kapısı kaydı + bir rekabet vetosu. Açık kalan öneri: oyun başına 1 override, ikincisi için "test geçmezse boşa gidecek emek" satırı; iki ölçü ("ayda pazar sinyali alan fikir", "yeşil ışıktan ilk sinyale gün") panoda yok | Tüm hat | Nazım | ⛔ insan kararı bekliyor | — | DECISIONS satırı; kabul edilirse kural [WORKFLOW](WORKFLOW.md)'a, ölçüler panoya |
| F-136 | **Kreatif test protokolü.** Yapılan (2026-12-02): `templates/game-docs/12-CPI_TEST_PLAN.md` yeniden yazıldı (plan testten önce; alanlar test sonucu dosyasıyla eşli; varsayılan değer yok). Açık kalan öneri: tam örneklemde gri bölge tanımı; eşiğin ülke + kanal + ölçü başına ayrılması. Eşik dosyası değişikliği yalnız Nazım'ın | M6 | Nazım | ⛔ insan kararı bekliyor | — | DECISIONS satırı; kabul edilirse `ops/esikler.json` + `node tools/karar.mjs --uret` |
| F-137 | **Öneri: Arrow Puzzle kararı.** Park et + [ops/kill-log.md](ops/kill-log.md)'ye ilk kayıt, ya da "kahraman an" + kreatif testine sok. Panodaki en uzun bekleyen kapı budur (GDD onayı); karar F-009 ve F-109'u kapatır | M3 | Nazım | ⛔ insan kararı bekliyor | — | DECISIONS satırı + hat verisinde `arrow-puzzle` kaydı |
| F-138 | **ADR-0001…0008 toplu onay oturumu:** sekizi de taslak; seçenekli soruyla tek oturum. F-142 ile aynı oturumda yapılabilir | — | Nazım | ⛔ insan kararı bekliyor | — | ADR dosyalarında durum satırı + DECISIONS ADR tablosu |
| F-139 | **Öneri: defter toplu ayıklama.** 67 `yeni` satır (kabul 0, red 0) için A9 kabul / red önerir, Nazım toplu onaylar; oyun başına açık satır tavanı. F-125'i genişletir | Tüm hat | Nazım | ⛔ insan kararı bekliyor | — | Panoda "Geri besleme" sayımı: `yeni` 0 |
| F-140 | **Öneri: CONTEXT.md'yi hat verisi + ACTIONS'tan üret**, elle yazma. Yapılan (2026-12-02): ROADMAP'te Faz 3, 3a / 3b olarak ayrıldı. Açık kalan: ROADMAP faz tarihleri ve "AKTİF" işareti, CONTEXT'in eski bölümleri (ikisi de Temmuz'u anlatıyor) | — | Nazım | ⛔ insan kararı bekliyor | — | DECISIONS satırı; kabul edilirse üretici betik için ADR |
| F-141 | **Rol ve cetvel.** (a) Yapılan (2026-12-02; [ADR-0012](docs/decisions/ADR-0012-tek-insan-ajan-operator.md), taslak): Analist koltuğu boş, "ajan hazırlar, Nazım onaylar"; [HUMAN_ROLES](HUMAN_ROLES.md) tek insan modeline göre yazıldı. (b) Kısmen: GameBrief'te seçmeli `tahmin` alanı ve panoda "Cetvel kalibrasyonu" bölümü var; veri yok (pazar sonucu olan oyun 0 / 2). İlk yeşil ışıkta tahmin yazılınca kapanır | M2 / M7 | A1 | 🔒 ön koşul bekliyor | Sıradaki yeşil ışık | Bir GameBrief'te dolu `tahmin` alanı + panoda karşılaştırma satırı |
| F-142 | **ADR-0009…0012 onayı.** Dört yön kararı Nazım'ın 2026-12-02 seçenekli yanıtıdır; satırları ajan girdi ([DECISIONS.md](DECISIONS.md)). Belgeler taslaktır; "onaylı" işareti Nazım'dadır. Reddedilen ADR'nin yazdıkları geri alınır | Tüm hat | Nazım | ⛔ insan kararı bekliyor | — | DECISIONS'ta dört satırda "onaylı" + ADR durum satırları |
| F-143 | **Okuma kuralındaki ajan yorumları** ([ops/esikler.md](ops/esikler.md) "Okuma kuralı"). Yön yanıtının kapsamadığı, betiğin bugün uyguladığı okumalar: (a) LTV'de "veya > CPI"; (b) sayılan metrik kümesini test planı belirler; (c) M6-Web'de en az bir kırmızı "sinyal yok"; (d) tek kırmızı + eksik metrik "doğrulanamadı"; (e) GameBrief completion puanı dört bölümün 15 zorunlu alanından, 90 altı hata | M2 / M6 / M7 | Nazım | ⛔ insan kararı bekliyor | — | DECISIONS satırı; esikler.md'deki "ajan yorumu" notu kalkar ya da kural düzeltilir |
| F-144 | **Zamanlama:** günlük `/bekci` ve haftalık `/radar`. Ajan zamanlamaz; yalnız Nazım başlatır ([WORKFLOW §8](WORKFLOW.md)) | Tüm hat / M1 | Nazım | 🔒 ön koşul bekliyor | İlk kreatif testin yayına girmesi (2026-11-30 yanıtı) | Zamanlanmış görev kaydı + DECISIONS satırı |
| F-145 | **Kurulum kalanları:** (a) açık iki kapının tahmini süresi hat verisinde yok (`kapi.sure`; pano denetimi 2 uyarı verir); (b) `.claude/settings.json` yalnız "reddet" ve "sor" kuralları içerir; izin kuralı (ör. `node tools/*.mjs`) eklenip eklenmeyeceği Nazım'ın kararı. Ayar dosyası yeni oluştuğu için oturumun yeniden açılması gerekebilir; (c) mevcut W29 taramasının 10 aday kartı yeni doğrulayıcıdan geçmiyor (çok satırlı tırnaklı değer): ya doğrulayıcı genişler ya kart yazımı "her değer tek satır" olarak sabitlenir (`/radar` bugün tek satır ister) | Tüm hat | Nazım | ⬜ açık | — | `node tools/pano.mjs --kontrol` uyarısız; ayar dosyasında karar |
| F-146 | **Açık çelişkiler (uygulama sırasında bulundu):** (a) [GAME_FACTORY §4](GAME_FACTORY.md) kural 2 "≤ 2 hafta / 48 saat" sayılarını taşıyor; eşik dosyasıyla çift kaynak (değişmez kural, yalnız Nazım değiştirir); (b) imza ve ortaklık mutabakatı (G9, F-007) tek insan modelinde belirsiz; (c) oyun reposunun açılış anı: WORKFLOW §3'e "web prototip aynı repoda yaşıyorsa o repo kullanılır" yazıldı, ajan yorumudur; (d) WORKFLOW §3'ün tetiği "yeşil ışık almış GameBrief" der, 1. adımı ise klasörün ve `brief.md`'nin o anda açıldığını söyler; `/secim` brief'i yeşil ışıktan önce yazar, `/new-game` var olan klasörü korur; (e) [AGENTS](AGENTS.md) matrisi A7'ye `ops/kill-log.md` yazma yetkisi verir, a7-infaz alt ajanı ise kaydı raporda taslak bırakır ve defteri karardan sonra ana oturum işler; (f) hat verisi kapı kartı, override, cetvel ve pazar alanlarıyla genişledi; ADR-0008'e not düşülmedi ([ADR-0009](docs/decisions/ADR-0009-otonomi-kademeleri.md) içinde yazılı) | Tüm hat | Nazım | ⛔ insan kararı bekliyor | — | Her madde için DECISIONS satırı ya da ilgili dosyada düzeltme |
| F-147 | **Çekçek hat kaydı** (oyun reposu oturumunun işi): 2026-12-01 "mağaza hazırlığı (M8), kısmi override" kaydı hat verisinde yok; M5-Unity notunda P5a kreatif testi beklemeden ilerliyor, override tarihi yok. Yeşil ışık override'ının "Kayıtlı istisnalar"a işlenmesi F-113'te | M5-Unity / M8 | A5 | ⬜ açık | — | Hat verisinde `cleaner.override[]` kayıtları + `node tools/pano.mjs` |
| F-148 | **Şablona taşınmayanlar:** Çekçek reposunda olup şablonda olmayan bölümler (AGENTS: makine eşlemesi, yetki sınırları, dosya tabanlı haberleşme; CLAUDE: oturum başı okuma, ajan ve makine sınırı, Editor'de doğrulama). Şablonlar fabrika dosyalarına bağlantı yerine metin olarak atıf veriyor ([templates/README.md](templates/README.md)); standart olarak onaylanmadı | — | Nazım | ⛔ insan kararı bekliyor | — | DECISIONS satırı; kabul edilenler şablona ADR ile işlenir |

## Kural

- Her satırın tek sorumlusu vardır; ⛔ satırları hangi kapıyı beklediğini yazar.
- İş bittiğinde ✅ işaretle + tarihi ekle; hafta kapanışında ✅ satırları silinir
  (öğrenilen varsa MEMORY.md'ye taşınır).
- Yeni iş eklerken makine ve sorumlu boş bırakılamaz.
- **Satır biçimi (2026-12-02'den sonra açılan satırlar):** `ID | İş | Makine | Sahip | Durum | Engel | Çıkış kanıtı`.
  Eski satırlar beş sütunla kalır; bir satıra dokunulduğunda yeni biçime çevrilir.
- **Durum** beş değerden biridir: ⬜ açık · ⏳ sürüyor · ⛔ insan kararı bekliyor · 🔒 ön koşul bekliyor · ✅ bitti (+ tarih).
  Açıklama Durum'a değil İş'e ya da Engel'e yazılır.
- **Engel:** satırı bekleten tek şey (kapı, karar ya da başka bir satırın kimliği). Yoksa "—".
- **Çıkış kanıtı:** satır kapanırken gösterilecek şey (dosya, komut çıktısı ya da DECISIONS satırı). "Yapıldı" kanıt değildir.
- **"Analist" yazan eski satırlar:** koltuk boştur ([ADR-0012](docs/decisions/ADR-0012-tek-insan-ajan-operator.md), taslak).
  Bu satırlarda işi ajan hazırlar, Nazım onaylar; satırlar yeniden yazılmadı.
