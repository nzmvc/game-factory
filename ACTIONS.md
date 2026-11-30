# ACTIONS — Aktif Eylem Kuyruğu

> Fabrika seviyesi iş kuyruğu. Oyun-içi görevler oyun reposundaki BACKLOG'da yaşar
> (Toy Pile: `game-toy-pile/docs/14-BACKLOG.md`); burada yalnız hat/kapı seviyesi işler tutulur.
> Durumlar: ⬜ TODO · ⏳ IN_PROGRESS · ✅ DONE · ⛔ BLOKE (insan kapısı bekliyor)

**Son güncelleme:** 2026-11-28 · Büyük resim ve kapıda bekleme süreleri: [ops/hat-panosu.md](ops/hat-panosu.md)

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

## Kural

- Her satırın tek sorumlusu vardır; ⛔ satırları hangi kapıyı beklediğini yazar.
- İş bittiğinde ✅ işaretle + tarihi ekle; hafta kapanışında ✅ satırları silinir
  (öğrenilen varsa MEMORY.md'ye taşınır).
- Yeni iş eklerken makine ve sorumlu boş bırakılamaz.
