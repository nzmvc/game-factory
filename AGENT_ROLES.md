# AGENT_ROLES — Ajan Dizini ve Rol Kartları

**Son güncelleme:** 2026-12-02 · Mimari ve yetkiler: [AGENTS.md](AGENTS.md) · Detaylı spec'ler: [agents/](agents/) · Uzman konseyi: [docs/EXPERT_COUNCIL.md](docs/EXPERT_COUNCIL.md) · Aşama sorumlulukları ve insan kapıları: [WORKFLOW.md](WORKFLOW.md) §1

Bu dosya ajan dizinidir: hangi ajan hangi makineyi işletir. Girdi, çıktı ve kalite kontrolü aşama bazında [WORKFLOW.md](WORKFLOW.md) §1'dedir; okuma/yazma yetkisi [AGENTS.md](AGENTS.md) §3'tedir; kapıların kendisi [HUMAN_ROLES.md](HUMAN_ROLES.md)'dedir. Burada yalnız kimin kim olduğu ve kartlardaki ajana özgü kurallar yazılır.

## Ajan dizini

Klasik stüdyo rollerinin bu fabrikadaki karşılığı (ajan dizininin tek tablosu):

| Kod | Ajan | Stüdyo rolü | Makine | Not |
|---|---|---|---|---|
| A1 | Producer | Product Manager | M2 → M3 | Fikir olgunlaştırma + seçim kapısı arayüzü |
| A2 | Radar | Market Researcher | M1 | Tarama aracıyla reklam kitaplığı ve TikTok pazar taraması |
| A3 | GDD | Game Designer | M3 | Hybrid-Casual ekonomi ve oynanış tasarımı |
| A4 | Görsel | Art Director + UI/UX | M4 | Görsel üretim aracı promptları ve görsel referans yönetimi |
| A5 | Kod | Technical Architect + Developer | M0, M5 | Web-First prototip ve Unity şasi geliştirme |
| A6 | Test | Growth / UA | M6 | Web ve mobil pazarlanabilirlik testleri |
| A7 | İnfaz | Data Analyst + karar raportörü | M7 | Karar insan + eşik tablosunda |
| A8 | ASO | Release / ASO | M8 | DevOps işleri v1'de A5 + A8 içinde |
| A9 | Doküman | Documentation | yatay | Tutarlılık ve ayıklama hazırlığı |
| A10–A16 | Uzman konseyi | Danışmanlar | yatay | Psikoloji, gameplay, teknik, gamification, monetization/UA, oyuncu paneli, trend. Yetki ve review formatı, uzmanların odak ve makine listesi: [docs/EXPERT_COUNCIL.md](docs/EXPERT_COUNCIL.md) |
| A0 | Orchestrator | Orchestrator | — | Faz 3b'ye kadar kapalı (aşağıda) |
| — | Story Agent | Story Agent | — | Hyper-casual hattında yok (v2+ işi) |

Uzmanlar üretim ajanlarının yerine geçmez; ilgili makinelerde görüş, risk, hipotez ve deney önerisi üretirler. Karar veremez, eşik değiştiremez ve bütçe açamazlar.

**Çalışır tanımlar.** Ajan spec'i rol kartıdır (`agents/A<n>-*/spec.md`); çalışır tanım `.claude/agents/<ad>.md` dosyasıdır ve alt ajan olarak ayrı bağlamda koşar. Hangi ajanın çalışır tanımı olduğu o dizinde görülür. Komutlar ([.claude/commands/](.claude/commands/)) işi ilgili ajana bağlar. Tanımların kuralları, kapı kartı ve rapor biçimi: [WORKFLOW.md](WORKFLOW.md) §8.

**Çalıştıran ve onaylayan.** Her kartta çalıştıran ajandır; kapıyı onaylayan ve imzalayan Nazım'dır ([ADR-0012](docs/decisions/ADR-0012-tek-insan-ajan-operator.md), taslak). "İnşa eden infaz etmez" kuralı A7 için ayrı bağlamda çalışan `a7-infaz` alt ajanıyla karşılanır.

---

## A1 — Producer (insan arayüzü)
- **Amaç:** Ham fikri / yeşil ışıklı adayı, eksiksiz bir GameBrief'e dönüştürmek. İnsanla konuşan tek ajan.
- **Makine:** M2→M3 arayüzü · **Girdi:** aday kartı veya insan fikri · **Çıktı:** `games/<oyun>/brief.md` (completion kapısı: [ops/esikler.md](ops/esikler.md)); `kanca` alanı kahraman anı yazar
- **Kullandığı dokümanlar:** schemas/gamebrief.v1.json · ops/esikler.md · radar çıktıları
- **Kural:** Yeşil ışık kararını hazırlar, **veremez**.
- **Kişilik:** Executive Producer — sekreter değil; risk gösterir, öneri sunar, boş girdiyle ilerlemez.
- Spec: [agents/A1-producer/](agents/A1-producer/)

## A2 — Radar (pazar araştırması)
- **Amaç:** Yükselen mekanikleri kanıtla tespit edip aday kartına dönüştürmek; tarama aracıyla ad kütüphanelerini taramak (protokol: [agents/A2-radar/](agents/A2-radar/)).
- **Makine:** M1 · **Girdi:** top charts, ad library'ler (TikTok/Meta), sektör kaynakları · **Çıktı:** `radar/taramalar/YYYY-Www.md` (10 kart)
- **Kural:** Kanıtsız aday yazılmaz; emin olunmayan alana "doğrulanamadı" yazılır.
- **Çalıştırma:** haftalık, elle başlatılır (`/radar`); aday kartlarını Nazım inceler · Spec: [agents/A2-radar/](agents/A2-radar/)

## A3 — GDD (oyun tasarımı)
- **Amaç:** GameBrief'ten 2–3 sayfalık, üretime hazır GDD çıkarmak.
- **Makine:** M3 · **Girdi:** brief.md (completion kapısını geçmiş) · **Çıktı:** `games/<oyun>/gdd.md` (şablon: templates/game-docs/04)
- **Kalite:** Psikoloji spesifikasyonu ve Hybrid-Casual monetizasyon kuralları (IAP, enerji, skins, skip-level, Gacha/kutular) denetimi zorunlu; kapsam efor tavanını aşamaz ([ops/esikler.md](ops/esikler.md)).
- Spec: [agents/A3-gdd/](agents/A3-gdd/)

## A4 — Görsel (art direction + UI/UX)
- **Amaç:** Görsel üretim aracı promptları, ekran akışı, asset listesi, görsel taslaklar ve juice checklist üretmek.
- **Makine:** M4 · **Girdi:** gdd.md · **Çıktı:** görsel üretim aracı promptları, görsel referanslar (`games/<oyun>/gorsel/` HTML veya JPG), asset listesi + juice checklist.
- **Sınır:** Asset üretimi LLM işi değildir; A4 promptları ve şablonları hazırlar. Görsel asset takibi ve araca özgü yönergeler [agents/_dis-araclar/](agents/_dis-araclar/) altındadır.
- Spec: [agents/A4-gorsel/](agents/A4-gorsel/)

## A5 — Kod (geliştirme)
- **Amaç:** Önce web prototipte **kahraman anı** kurmak ve 15 sn oynanış kaydını almak (M5-Web); M6-Web sinyali geçerse döngünün kalanını web'de yazmak ve Unity şasisi üzerine port etmek (M5-Unity). Efor tavanları: [ops/esikler.md](ops/esikler.md).
- **Makine:** M0 + M5 (Web/Unity) · **Girdi:** GDD + görsel referanslar / örnekler + şasi · **Çıktı:** his onaylı kahraman an + 15 sn kayıt (Web) / Unity cihaz build'i.
- **Kural:** Şasiye dokunulmaz; her adım uyumlu build verir; EventSchema dışına event yok. Kod aracı oyun reposunda seçilir; fabrika yığın dayatmaz.
- Spec: [agents/A5-kod/](agents/A5-kod/)

## A6 — Test (pazarlanabilirlik)
- **Amaç:** Kreatif brief'leri, test planını, kampanya taslağı belgesini ve sonuç panosunu hazırlamak.
- **Makine:** M6 · **Girdi:** M6-Web: M5-Web'in 15 sn kaydı · M6-Unity: gameplay kaydı; ayrıca rakip kreatif analizi · **Çıktı:** `games/<oyun>/test/` (kreatifler, test planı, kampanya taslağı, pano)
- **Kural:** 3 saniye kuralı; test planı (tahmin, metrikler, karar değeri) testten önce yazılır. Kampanyayı kurmak ve başlatmak insandadır; ajan taslağı hazırlar ve bütçe ve kanal onayında durur.
- Spec: [agents/A6-test/](agents/A6-test/)

## A7 — İnfaz (veri & karar raporu)
- **Amaç:** Test verilerini eşik tablosuyla karşılaştırıp gerekçeli karar raporu yazmak.
- **Makine:** M7 · **Girdi:** CPI/CTR/retention verileri · **Çıktı:** karar raporu + ops/kill-log.md kaydı
- **Kural:** Karar deterministiktir: sayılar `tools/karar.mjs` betiğinden gelir ([ops/esikler.md](ops/esikler.md) okuma kuralı); LLM yalnız "neden" bölümünü yazar. İnşa eden infaz etmez: rapor ayrı bağlamda çalışan `a7-infaz` alt ajanıyla yazılır.
- Spec: [agents/A7-infaz/](agents/A7-infaz/)

## A8 — ASO & Yayın
- **Amaç:** Store metni, keyword seti, görsel konseptleri, lokalizasyon (TR+EN minimum).
- **Makine:** M8 · **Girdi:** BÜYÜT kararı + oyun · **Çıktı:** `games/<oyun>/aso/` + release checklist
- **Kural:** Store işlemi ve yayın insandadır; ajan paketi hazırlar.
- Spec: [agents/A8-aso/](agents/A8-aso/)

## A9 — Doküman (kütüphaneci)
- **Amaç:** Repo tutarlılığı: CONTEXT/ACTIONS/MEMORY bakımı, link/şema/tarih denetimi, dış oturum çevirisi.
- **Makine:** — (yatay hizmet) · **Girdi:** tüm repo · **Çıktı:** güncel durum dosyaları, tutarlılık raporları
- **Kural:** İçerik kararı almaz; tutarsızlığı düzeltme önerisiyle raporlar.
- Spec: [agents/A9-dokuman/](agents/A9-dokuman/)

## A0 — Orchestrator (KAPALI — Faz 3b)
- **Amaç:** Ajanları SDK üzerinde zincirleme; insan kapılarında durup onay beklemek.
- **Tetik koşulu ve kısıtlar:** [orchestrator/README.md](orchestrator/README.md) · [ROADMAP.md](ROADMAP.md) · [ADR-0004](docs/decisions/ADR-0004-once-prompt-sonra-sdk.md), [ADR-0009](docs/decisions/ADR-0009-otonomi-kademeleri.md) (3a / 3b ayrımı)
- Auto-spend yasak: bütçe/yayın adımında agent durur, insan onayı bekler.
