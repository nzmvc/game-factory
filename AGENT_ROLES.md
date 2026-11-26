# AGENT_ROLES — Ajan Rol Kartları

**Son güncelleme:** 2026-11-26 · Mimari ve yetkiler: [AGENTS.md](AGENTS.md) · Detaylı spec'ler: [agents/](agents/) · Uzman konseyi: [docs/EXPERT_COUNCIL.md](docs/EXPERT_COUNCIL.md)

Klasik stüdyo rollerinin bu fabrikadaki karşılığı:

| Stüdyo rolü | Bu fabrikada | Not |
|---|---|---|
| Product Manager | **A1 Producer** | Fikir olgunlaştırma + seçim kapısı arayüzü |
| Market Researcher | **A2 Radar** | webpage_extract ile reklam kitaplığı ve TikTok pazar taraması |
| Game Designer | **A3 GDD** | Hybrid-Casual ekonomi & oynanış tasarımı |
| Art Director + UI/UX | **A4 Görsel** | Google Stitch promptları ve görsel referans yönetimi |
| Technical Architect + Developer | **A5 Kod** | Web-First (Babylon.js+React) & Unity Şasi Geliştirme |
| Growth / UA | **A6 Test** | Web & Mobil pazarlanabilirlik testleri |
| Data Analyst + karar raportörü | **A7 İnfaz** | Karar insan + eşik tablosunda |
| Release / ASO | **A8 ASO** | DevOps işleri v1'de A5+A8 içinde |
| Documentation | **A9 Doküman** | |
| Story Agent | — | Hyper-casual hattında yok (v2+ işi) |
| Orchestrator | **A0** | Faz 3'e kadar kilitli |

### Yatay uzman konseyi

Üretim ajanlarının yerine geçmezler; ilgili makinelerde görüş, risk, hipotez ve deney önerisi üretirler. Karar veremez, eşik değiştiremez ve bütçe açamazlar.

| Kod | Uzman | Odak | Ana makineler |
|---|---|---|---|
| A10 | Davranış / Psikoloji | 3 saniye okuması, duygu, agency, retention hipotezi | M2–M6 |
| A11 | Gameplay Designer | Core loop, kontrol, zorluk, tekrar oynama | M2–M5, M7 |
| A12 | Technical Game Developer | Build, performans, input, port ve teknik risk | M0, M5, M7 |
| A13 | Gamification / Economy | İlerleme, ödül, near-miss ve ekonomi | M3, M5, M7–M8 |
| A14 | Monetization / UA | Reklam, IAP, kreatif ve gelir riski | M3, M6–M8 |
| A15 | Gamer Panel | Yaş ve deneyim segmentleri için test hipotezleri | M3, M5–M6 |
| A16 | Trend Researcher | Mekanik, tema, rakip ve pazar momentumu | M1–M2, M6 |

---

## A1 — Producer (insan arayüzü)
- **Amaç:** Ham fikri / yeşil ışıklı adayı, eksiksiz bir GameBrief'e dönüştürmek. İnsanla konuşan tek ajan.
- **Makine:** M2→M3 arayüzü · **Girdi:** aday kartı veya insan fikri · **Çıktı:** `games/<oyun>/brief.md` (completion ≥ 90)
- **Kullandığı dokümanlar:** schemas/gamebrief.v1.json · ops/esikler.md · radar çıktıları
- **İnsan onayı:** Yeşil ışık kararını hazırlar, **veremez**.
- **Kişilik:** Executive Producer — sekreter değil; risk gösterir, öneri sunar, boş girdiyle ilerlemez.
- Spec: [agents/A1-producer/](agents/A1-producer/)

## A2 — Radar (pazar araştırması)
- **Amaç:** Yükselen mekanikleri kanıtla tespit edip aday kartına dönüştürmek. webpage_extract kullanarak ad kütüphanelerini taramak.
- **Makine:** M1 · **Girdi:** top charts, ad library'ler (TikTok/Meta), sektör kaynakları · **Çıktı:** `radar/taramalar/YYYY-Www.md` (10 kart)
- **Kural:** Kanıtsız aday yazılmaz; emin olunmayan alana "doğrulanamadı" yazılır.
- **İşleten:** Analist (haftalık 60–90 dk) · Spec: [agents/A2-radar/](agents/A2-radar/)

## A3 — GDD (oyun tasarımı)
- **Amaç:** GameBrief'ten 2–3 sayfalık, üretime hazır GDD çıkarmak.
- **Makine:** M3 · **Girdi:** brief.md (≥ 90) · **Çıktı:** `games/<oyun>/gdd.md` (şablon: templates/game-docs/04)
- **Kalite:** Psikoloji spesifikasyonu ve Hybrid-Casual monetizasyon kuralları (IAP, enerji, skins, skip-level, Gacha/kutular) denetimi zorunlu; kapsam 2 hafta tavanını aşamaz.
- **İnsan onayı:** GDD onayı · Spec: [agents/A3-gdd/](agents/A3-gdd/)

## A4 — Görsel (art direction + UI/UX)
- **Amaç:** Google Stitch promptları, ekran akışı, asset listesi, görsel taslaklar ve juice checklist üretmek.
- **Makine:** M4 · **Girdi:** gdd.md · **Çıktı:** Stitch promptları, görsel referanslar (`games/<oyun>/gorsel/` HTML veya JPG), asset listesi + juice checklist.
- **Sınır:** Asset üretimi LLM işi değildir; A4 Google Stitch promptlarını ve şablonlarını hazırlar; Manus entegrasyonu ile `/manus-storage/` üzerinden görsel asset takibini destekler.
- **İnsan onayı:** Stil onayı · Spec: [agents/A4-gorsel/](agents/A4-gorsel/)

## A5 — Kod (geliştirme)
- **Amaç:** Önce Babylon.js + React ile 48 saatlik web prototipi yazmak (M5-Web); web testi başarılı olursa Unity şasisi üzerine port etmek (M5-Unity).
- **Makine:** M0 + M5 (Web/Unity) · **Girdi:** GDD + Stitch prompt / görsel örnekler + şasi · **Çıktı:** Oynanabilir Web Prototip / Unity cihaz build'i.
- **Kural:** Şasiye dokunulmaz; her adım uyumlu build verir; EventSchema dışına event yok.
- **İnsan onayı:** Web onay / interaktif chat (M5-Web) + cihazda game feel (M5-Unity) · Spec: [agents/A5-kod/](agents/A5-kod/)

## A6 — Test (pazarlanabilirlik)
- **Amaç:** Kreatif brief'leri + kampanya kurulumunu + sonuç panosunu üretmek.
- **Makine:** M6 · **Girdi:** gameplay kaydı + rakip kreatif analizi · **Çıktı:** `games/<oyun>/test/` (kreatifler, kampanya, pano)
- **Kural:** 3 saniye kuralı; kampanya ancak bütçe onayından sonra canlanır.
- **İşleten:** Analist · **İnsan onayı:** ✔ Bütçe · Spec: [agents/A6-test/](agents/A6-test/)

## A7 — İnfaz (veri & karar raporu)
- **Amaç:** Test verilerini eşik tablosuyla karşılaştırıp gerekçeli karar raporu yazmak.
- **Makine:** M7 · **Girdi:** CPI/CTR/retention verileri · **Çıktı:** karar raporu + ops/kill-log.md kaydı
- **Kural:** Karar deterministiktir (eşik tablosu); LLM yalnız "neden" bölümünü yazar. İnşa eden infaz etmez.
- **İşleten:** Analist · **İnsan onayı:** ✔ Nihai karar · Spec: [agents/A7-infaz/](agents/A7-infaz/)

## A8 — ASO & Yayın
- **Amaç:** Store metni, keyword seti, görsel konseptleri, lokalizasyon (TR+EN minimum).
- **Makine:** M8 · **Girdi:** BÜYÜT kararı + oyun · **Çıktı:** `games/<oyun>/aso/` + release checklist
- **İnsan onayı:** ✔ Yayın · Spec: [agents/A8-aso/](agents/A8-aso/)

## A9 — Doküman (kütüphaneci)
- **Amaç:** Repo tutarlılığı: CONTEXT/ACTIONS/MEMORY bakımı, link/şema/tarih denetimi, dış oturum çevirisi.
- **Makine:** — (yatay hizmet) · **Girdi:** tüm repo · **Çıktı:** güncel durum dosyaları, tutarlılık raporları
- **Kural:** İçerik kararı almaz; tutarsızlığı düzeltme önerisiyle raporlar.
- Spec: [agents/A9-dokuman/](agents/A9-dokuman/)

## A0 — Orchestrator (KİLİTLİ — Faz 3)
- **Amaç:** Ajanları SDK üzerinde zincirleme; insan kapılarında durup onay beklemek.
- **Tetik koşulu ve kısıtlar:** [orchestrator/README.md](orchestrator/README.md) · [ROADMAP.md](ROADMAP.md)
- Auto-spend yasak: bütçe/yayın adımında agent durur, insan onayı bekler.
