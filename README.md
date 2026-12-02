# GameFactory 🏭

**Son güncelleme:** 2026-12-02

**Agent-First oyun üretim fabrikası.** Tek insan (Nazım) ve AI ajan katmanıyla çalışan hyper/hybrid-casual mobil oyun üretim hattının **karar hafızası ve işletim sistemi**.

Her oyun bir ürün denemesidir: hızlı üret → gerçek parayla test et → **ÖLDÜR ya da BÜYÜT**.
Mobil oyun bir "oyun yapma" işi değil, kullanıcı edinme işidir; tek denklem: **LTV > CPI**.

> **Durum:** güncel durum için tek kaynak → [CONTEXT.md](CONTEXT.md) · tüm oyunların hat üzerindeki yeri → [ops/hat-panosu.md](ops/hat-panosu.md)

---

## Bu repo nedir, ne değildir?

| Budur | Bu değildir |
|---|---|
| Fabrikanın işletim sistemi: süreç, ajanlar, kararlar, şemalar, şablonlar | Bir oyun projesi (oyunlar kendi Unity repolarında yaşar) |
| Claude Code ve diğer ajanların çalışma anayasası | Kod deposu (orchestrator Faz 3b'ye kadar kapalı; 3a'nın betik ve alt ajanları `tools/` ve `.claude/` içinde yaşar) |
| Onlarca oyunun aynı standartla üretileceği altyapı | Tek oyunluk dokümantasyon |

## 60 saniyede fabrika

Pazar radarı kanıtlı aday üretir → 70 puanlık cetvel + insan yeşil ışığı → GameBrief (completion kapısı) → GDD → web prototipte **kahraman an** + 15 sn oynanış kaydı (insan his onayı, devredilemez) → kreatif test (bütçe ve kanal onayı) → sinyal geçerse şasi + **tek mekanik modülü** ile Unity portu → cihazda game feel → mobil kampanya testi → eşikler karar verir. Eşikler ve efor tavanları: [ops/esikler.md](ops/esikler.md). %80–90 kill oranı normaldir; fikri kod yazmadan öldürmek fabrikanın en kârlı işlemidir.

## Hızlı başlangıç

**İnsan için:**
1. [CONTEXT.md](CONTEXT.md) — şu an neredeyiz, sıradaki kapı ne?
2. [GAME_FACTORY.md](GAME_FACTORY.md) — fabrika modeli (makineler + ajanlar)
3. [WORKFLOW.md](WORKFLOW.md) — fikirden yayına akış ve onay kapıları

**Claude Code / ajan için:**
[CLAUDE.md](CLAUDE.md) her oturumda otomatik yüklenir; okuma sırası ve kurallar orada.
Claude dışı kod ajanları için giriş noktası: [AGENTS.md](AGENTS.md).

## Bu yapı nasıl kullanılır? (senaryolar)

### S1 — Günlük çalışma oturumu (Claude Code)
1. Repo kökünde Claude Code aç — CLAUDE.md otomatik yüklenir.
2. Claude önce [CONTEXT.md](CONTEXT.md) + [ACTIONS.md](ACTIONS.md)'yi okur, işin hangi
   ajana ait olduğunu bulur ve o spec'le çalışır.
3. Oturum sonunda kapanış ritüeli: CONTEXT/ACTIONS güncellenir, karar varsa
   DECISIONS.md'ye satır düşülür, commit mesajı önerilir.

### S2 — Haftalık radar taraması (Pzt, elle başlatılır)
`/radar` yaz → A2 web taramasıyla 10 kanıtlı aday kartını `radar/taramalar/`e üretir
→ Pzt senkronunda Nazım'a sunulur → beğenilen kart M2 skorlamasına gider.

### S3 — Yeni oyun başlatma (yeşil ışık sonrası)
1. Yeşil ışık kararını DECISIONS.md'ye işle (insan).
2. `/new-game <isim>` → `games/<isim>/` kaydı + brief iskeleti + görev listesi açılır.
3. Oyun reposunu kur (`game-<isim>`; web prototip ve Unity aynı repoda yaşayabilir),
   [templates/](templates/) setini kopyala (game-docs → `docs/`, game-repo-CLAUDE/AGENTS → köke).
4. A3 GDD üretir → GDD onayı → A5 web prototipte kahraman anı kurar (M5-Web; efor tavanı
   [ops/esikler.md](ops/esikler.md)'de) → his onayı → kreatif test; Unity yalnız M6-Web sinyali geçerse.

### S4 — Karar kapısı (CPI testi sonrası)
`/karar <oyun> <metrikler>` → A7 (ayrı bağlamda), [ops/esikler.md](ops/esikler.md) ile deterministik
karşılaştırma raporu üretir (sayılar `tools/karar.mjs`'ten) → nihai kararı Nazım verir → ÖLDÜR ise kill-log + ders MEMORY'ye.

### S5 — Durum kontrolü / bakım
`/durum` → hat panosunu tazeler (`node tools/pano.mjs`), tek ekran durum raporu verir (önce en uzun
bekleyen insan kapısı) + tutarlılık denetimi (kırık link, bayat tarih, çelişen durum dosyaları).
Büyük resim: [ops/hat-panosu.md](ops/hat-panosu.md) · görsel sürüm `website/pano.html`.

`/bekci` → hat bekçisi: denetimleri koşar, Kademe 0 işlerini çalıştırır, en çok 3 maddelik karar kuyruğu çıkarır.
Elle çalışır, zamanlanmaz ([WORKFLOW.md](WORKFLOW.md) §8).

### S5b — Oyundan fabrikaya geri besleme
Oyun reposundaki oturum, başka oyunda da işe yarayacak her bulguyu [ops/geri-besleme.md](ops/geri-besleme.md)
defterine tek satır yazar. İnsan kapısı kapanırken `/retro <oyun>` → satırlar ayıklanır, Nazım `kabul` / `red`
der; kabul edilen ders MEMORY'ye, şablon ve şasi bulgusu kendi işine gider ([WORKFLOW.md](WORKFLOW.md) §5).

### S6 — Süreç/standart değiştirmek
Eşik, şema, şablon veya kural değişikliği = ADR: [docs/decisions/_sablon.md](docs/decisions/_sablon.md)
kopyala → doldur → [DECISIONS.md](DECISIONS.md)'ye satır → Nazım onayı. Onaysız değişmez.

### S7 — Claude dışı bir AI ajanıyla çalışmak
Ajanın giriş dosyası [AGENTS.md](AGENTS.md)'dir (yetki matrisi + haberleşme kuralları);
operasyonel kurallar için CLAUDE.md'deki anayasa geçerlidir. Dış oturum (ChatGPT/Gemini)
çıktıları entegre edilmeden önce fabrika terminolojisine çevrilir.

**Yeni oyun başlatmanın el ile tam prosedürü:** [WORKFLOW.md](WORKFLOW.md) §3

## Depo yapısı (her klasör neden var?)

```
GameFactory/
├── README.md            # vitrin — bu dosya
├── CLAUDE.md            # Claude Code çalışma anayasası (her oturumda otomatik okunur)
├── CONTEXT.md           # ANLIK DURUM — aktif oyun, faz, sıradaki kapı (her oturum sonunda güncellenir)
├── GAME_FACTORY.md      # fabrika modeli: katmanlar, makine kataloğu, değişmez kurallar
├── WORKFLOW.md          # fikir → yayın ana akışı; aşama × ajan × kapı matrisi; çıkış koşulları; otonom çalışma kuralları
├── AGENTS.md            # ajan mimarisi: haberleşme, yetki sınırları, doğrulama
├── AGENT_ROLES.md       # ajan dizini ve rol kartları (detay: agents/)
├── HUMAN_ROLES.md       # insan görevleri, devredilemezler, onay mekanizmaları
├── ACTIONS.md           # aktif eylem kuyruğu — kim, ne, hangi makinede
├── DECISIONS.md         # karar günlüğü + ADR süreci (kayıtlar: docs/decisions/)
├── MEMORY.md            # fabrikanın kalıcı hafızası: öğrenilenler, retro notları
├── ROADMAP.md           # 3 faz planı ve tetik koşulları
├── CONTRIBUTING.md      # insan + ajan katkı kuralları, commit standartları
│
├── .claude/             # Claude Code entegrasyonu: slash-komutlar + çalışır alt ajan tanımları
├── agents/              # ajan spec'leri (A1–A9, uzman konseyi): amaç, girdi/çıktı, dosya yetkileri, promptlar
├── schemas/             # veri sözleşmeleri: GameBrief v1, aday kartı, test sonucu, karar raporu, event şeması
├── templates/           # yeni oyun doküman şablonları — standardın kaynağı
├── games/               # oyun kayıt defteri; oyun başına brief + durum (kod ayrı repoda)
├── radar/               # M1 haftalık tarama çıktıları + aday kartları (A2 yazar)
├── ops/                 # esikler.md (TARTIŞILMAZ) · roller.md (RACI) · kill-log.md
│                        # hat-durumu.json (hat durumunun TEK kaynağı) → hat-panosu.md (üretilir)
│                        # geri-besleme.md (oyunlardan fabrikaya gelen bulgular; gelen kutusu)
├── tools/               # bağımlılıksız Node betikleri: pano.mjs (hat panosu), karar.mjs (eşik karşılaştırma),
│                        # dogrula.mjs (şema doğrulama) — ADR-0008, ADR-0010
├── website/             # metodoloji sitesi + pano.html (üretilir)
├── docs/                # strateji dokümanları, ADR kayıtları, standartlar
├── orchestrator/        # Faz 3b'ye kadar KAPALI — yalnız README + tetik koşulları
└── archive/             # kullanılmayan orijinaller, gerekçeli README'lerle
```

## Tek insan ve tek imza ilkesi

Fabrikada tek insan vardır: Nazım. Ajanlar hazırlar, Nazım onaylar ve imzalar ([ADR-0012](docs/decisions/ADR-0012-tek-insan-ajan-operator.md), taslak).
**Tüm ✔ kapıları** (yeşil ışık · bütçe ve kanal · nihai infaz · yayın), game feel son sözü ve şasi + kod sahipliği onundur.

İlke: **inşa eden infaz etmez** — karşılaştırmayı betik yapar, infaz raporunu ayrı bağlamdaki `a7-infaz` alt ajanı yazar.
Ayrıntı: [HUMAN_ROLES.md](HUMAN_ROLES.md) · [ops/roller.md](ops/roller.md)

## Değişmez kurallar (özet)

1. **Önce üret, sonra otomatikleştir** — darboğazı üretim gösterir, hayal değil.
2. **Geliştirme efor tavanı** — prototip başına ([GAME_FACTORY.md](GAME_FACTORY.md) §4; sayılar [ops/esikler.md](ops/esikler.md)).
3. **Pazar-öncelikli seçim** — insan fikri de aynı cetvelden geçer; yan kapı yok.
4. **Para harcanan / yayına giden her adım = açık insan onayı.**
5. **Game feel devredilemez** — her prototip cihazda bizzat oynanır.
6. **Eşikler tartışılmaz** → [ops/esikler.md](ops/esikler.md)
7. Veri yoksa uydurulmaz; "doğrulanamadı" yazılır.
8. Her kapının **tek karar sahibi** vardır — danışılır, oylanmaz.

Tam liste ve gerekçeler: [GAME_FACTORY.md](GAME_FACTORY.md)
