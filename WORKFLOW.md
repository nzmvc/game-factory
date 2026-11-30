# WORKFLOW — Fikirden Yayına Ana Akış

**Son güncelleme:** 2026-11-28 · Makine tanımları: [GAME_FACTORY.md](GAME_FACTORY.md) · Eşikler: [ops/esikler.md](ops/esikler.md) · Uzman konseyi: [docs/EXPERT_COUNCIL.md](docs/EXPERT_COUNCIL.md) · Oyunların hat üzerindeki yeri: [ops/hat-panosu.md](ops/hat-panosu.md)

```
Idea / Radar sinyali
   ↓  M1  (A2 Radar — haftalık tarama, 10 aday kartı)
Market Research
   ↓  M2  (A1 Producer — 70'lik cetvel)          ✔ KAPI: Yeşil ışık (Nazım)
Game Concept → GameBrief (completion ≥ 90)
   ↓  M3  (A3 GDD)                                ✔ KAPI: GDD onayı
GDD onaylandıktan sonra Google Stitch Arayüz Tasarımı ve prompt hazırlığı
Görsel referansların (HTML veya JPG/PNG) games/<oyun>/gorsel/ klasörüne atılması
   ↓  M4  (A4 Görsel — prompt hazırlar, örnekleri kopyalar) ✔ KAPI: Stil onayı
Web Prototip Geliştirme (M5-Web: Babylon.js + React ile 48 saat)
İnteraktif test + A10–A12 teknik/gameplay/psikoloji review paketi
   ↓  M5-Web  (A5 Kod — Web Game Developer)
İnsan Game-Feel Kapısı (Nazım oyunu bizzat oynar; mod seçimi ve kısa form)
   ↓  M5-Web                                ✔ KAPI: Web his onayı / tek polish hakkı
K1–K3 Capture + M6 kreatif brief hazırlığı (A6 + A14–A16 review)
   ↓  M6-Web  (A6 Test — web verisi)         ✔ KAPI: bütçe ve kanal onayı
Kreatif / CPI testi → eşik karşılaştırması (eşikler `ops/esikler.md`'den okunur)
   ↓  Unity Port Kapısı                       ✔ KAPI: insan onayı + M6 sinyali
Unity Şasi Üzerine Port Etme (M5-Unity: efor ≤ 2 hafta)
   ↓  M5-Unity (A5 Kod — Unity)                   ✔ KAPI: Cihazda game feel
Gameplay kaydı → 3–5 Reklam Kreatifi
   ↓  M6-Unity (A6 Test)                          ✔ KAPI: Bütçe onayı
Mobil Test Kampanyası (CPI/CTR/Retention ölçümü)
   ↓  M7  (A7 İnfaz — eşik karşılaştırma raporu)  ✔ KAPI: ÖLDÜR / DÜZELT / BÜYÜT (Nazım)
   ├─ ÖLDÜR → ops/kill-log.md + sıradaki aday (başa dön)
   ├─ DÜZELT → tek hak → M6-Unity'ye dön
   └─ BÜYÜT ↓
Gerçek şasi yatırımı (Firebase, mediation, IAP, consent) + soft launch
   ↓  M8  (A8 ASO)                                ✔ KAPI: Yayın onayı
Release → Post-Release → Analytics → Continuous Improvement
   ↓  (A7 kohort takibi · A2 radar döngüsü devam eder · MEMORY.md'ye dersler)

Her aşamadan fabrikaya geri: aktarılabilir bulgu → ops/geri-besleme.md (§5) · aşama durumu → ops/hat-durumu.json (§6)
```

---

## 1. Aşama × sorumluluk matrisi

| Aşama | Makine | Sorumlu ajan | Girdi dokümanı | Çıktı dokümanı | Kalite kontrolü | İnsan kapısı |
|---|---|---|---|---|---|---|
| Pazar taraması | M1 | A2 | [tarama promptları](agents/A2-radar/tarama-promptlari.md) | `radar/taramalar/YYYY-Www.md` (aday kartları) | Kanıtsız aday yazılmaz; "doğrulanamadı" işaretlenir | — |
| Seçim | M2 | A1 | Aday kartları | Skor tablosu + GameBrief taslağı | ≥ 50/70 + veto kuralı; completion score | ✔ Yeşil ışık |
| Tasarım | M3 | A3 | GameBrief (≥ 90) | `games/<oyun>/gdd.md` | Psikoloji spesifikasyonu denetimi | GDD onayı |
| Görsel | M4 | A4 | GDD | Google Stitch promptu + Görsel Örnekler | Stil rehberi, asset listesi, Stitch tasarımı | Stil onayı |
| Uzman review paketi | Yatay | A10–A16 | Makine çıktısı + GDD + capture/test | `games/<oyun>/reviews/<uzman>-review.md` | Kanıt / gözlem / hipotez / risk ayrımı | İlgili insan kapısına girdi |
| Web Geliştirme | M5-Web | A5 (Web) | GDD + Stitch Prompt | Web Prototip (Babylon.js + React, 48s) | Build + teknik QA + uzman review | ✔ İnsan game-feel |
| Unity Geliştirme | M5-Unity | A5 (Unity) | Web Prototip + GDD + M6 sinyali | Oyun reposunda oynanabilir build | Cihaz build uyumluluğu; QA çeklisti | Cihazda game feel |
| Pazarlanabilirlik | M6 | A6 | Capture + kreatif analiz + uzman review | Kreatif brief'ler + kampanya + pano | 3 sn kuralı; kreatif matris | ✔ Bütçe ve kanal onayı |
| Karar | M7 | A7 | Test verileri | Karar raporu (eşik karşılaştırmalı) | Deterministik eşik tablosu — LLM karar vermez | ✔ Nihai karar |
| Yayın | M8 | A8 | BÜYÜT kararı | Store metni + keyword + görsel konseptleri | Release checklist | Yayın onayı |
| Sürekli iyileştirme | Tüm hat | İşi yapan ajan (satır) · A9 (ayıklama hazırlığı) · A7 (kill-log) | Oyun oturumları + analytics + retrolar | [ops/geri-besleme.md](ops/geri-besleme.md) satırları → MEMORY.md, şablon, şasi işi; kill-log | Defterinde `yeni` satırı kalan oyun kapanmaz (§5) | Ayıklama: Nazım |

## 2. Aşama geçiş kuralları

- Bir aşama, çıktı dokümanı **şemaya/şablona uygun ve eksiksiz** olmadan kapanmaz.
- İnsan kapısı olan aşamalarda onay kaydı DECISIONS.md'ye düşülür (tarih + karar + tek imza).
- DÜZELT hakkı **oyun başına 1'dir**; ikinci zayıf sonuç otomatik ÖLDÜR tartışması açar.
- **Web-First Prototipleme:** GDD onayının ardından Google Stitch promptları hazırlanır ve görsel örnekler (HTML/CSS kodu veya JPG) `games/<oyun>/gorsel/` klasörüne kopyalanır. M5-Web aşamasında web prototipi çıkarılır; A10–A12 teknik/gameplay/psikoloji review paketi hazırlanır ve ardından insan game-feel testi yapılır.
- **M6 sırası:** İnsan game-feel kapısı kapanmadan K1–K3 capture değerlendirmesi ve kreatif brief hazırlığı tamamlanabilir; ancak bütçe/kanal onayı olmadan kampanya başlatılamaz.
- **Unity'ye Geçiş:** Web-playable prototip insan tarafından onaylanır ve M6 kreatif sinyali/insan kapısı sağlanırsa Unity projesi oluşturulur ve şasi geliştirmelerine başlanır.
- Her aşama sonunda CONTEXT.md and ACTIONS.md güncellenir (bkz. CLAUDE.md kapanış ritüeli).
- Aşama ya da kapı değişince `ops/hat-durumu.json` güncellenir ve pano yeniden üretilir (§6).
- İnsan kapısı kapanırken o oyunun geri besleme satırları ayıklanır (§5).

## 3. Yeni oyun başlatma

Tetik: M2'den yeşil ışık almış bir GameBrief.

1. **Aşama 1 - Dokümantasyon:** `games/<oyun-adi>/` klasörü açılır ve `brief.md` (GameBrief v1) oluşturulur. Ardından A3 GDD, oyun mekanikleri, ekran tasarımları ve akışını içeren `gdd.md` dokümanını hazırlar.
2. **Aşama 2 - GDD Onayı:** Dokümanlar insan (Nazım) tarafından incelenir ve onaylanır.
3. **Aşama 3 - Google Stitch Tasarımı:** Onaylanan dokümanlar doğrultusunda A4 ajanı Google Stitch arayüz tasarım promptunu hazırlar. Tasarım çıktı tipi (HTML/CSS kodu mu yoksa JPG/PNG mockupları mı olacağı belirlenir) ve görsel örnekler `games/<oyun-adi>/gorsel/` klasörüne kopyalanır.
4. **Aşama 4 - Web Prototip Geliştirme (M5-Web):** Tüm dokümanlar ve tasarımlar oluştuktan sonra, A5 (Web) Babylon.js + React tabanlı veya basit HTML/JS modunda oynanabilir web prototipini geliştirir.
5. **Aşama 5 - Uzman Review ve İnsan Testi:** A10–A16 içinden ilgili uzmanlar review dosyalarını `games/<oyun>/reviews/` altına bırakır. A5 build/QA paketini tamamlar; Nazım web prototipini bizzat oynar, game-feel kapısını ve gerekiyorsa tek polish kapsamını kaydeder.
6. **Aşama 6 - Capture ve M6 Hazırlığı:** İnsan his kapısı geçerse K1–K3 gameplay capture'ları değerlendirilir ve A6, A14–A16 desteğiyle kreatif test brief'i hazırlar. Bütçe ve kanal onayı olmadan kampanya başlatılmaz.
7. **Aşama 7 - Unity Geliştirmelerine Geçiş (M5-Unity):** Web oyunu insan tarafından onaylanıp M6 kreatif kapısı geçildikten sonra Unity geliştirmelerine başlanır. Bu onay ile birlikte Unity oyun reposunda Unity dosyaları oluşturulur, `templates/game-docs/` seti kopyalanır ve Unity portu/geliştirmesi tetiklenir (efor ≤ 2 hafta).
8. `games/README.md` kayıt defterine satır eklenir; CONTEXT.md aktif oyunu gösterir.
9. `ops/hat-durumu.json`'a oyun kaydı eklenir (yeşil ışık tarihi, skor, öldürme koşulu, ilk kapı) ve pano üretilir.
   Oyun reposunun CLAUDE.md / AGENTS.md dosyaları şablondaki "Fabrikaya geri besleme" bölümüyle açılır.

Claude Code kısayolu: `/new-game <isim>` (bkz. [.claude/commands/new-game.md](.claude/commands/new-game.md))

## 4. Haftalık ritim (Faz 1–2)

- **Pzt:** Analist pazar radarı taraması (60–90 dk) → webpage_extract kullanarak ad library ve TikTok taraması yapılıp `radar/taramalar/` klasörüne aktarılır.
- **Salı–Çar:** A5 (Web) web prototipi üretimi (M5-Web) ve Google Stitch entegrasyonu.
- **Per–Cuma:** Web prototipi testinin yürütülmesi ve insanla karşılıklı yazışarak iyileştirilmesi. CPI < $0.40 doğrulanırsa Unity port (M5-Unity) başlatılması.
- **Cmt:** Metrik panosu sunumu; game feel'i ikisi de cihazda test eder (son söz Nazım); gerekiyorsa M7 karar oturumu.
- Yeşil ışık adaylarının referans oyunlarını **ikisi de** indirir ve 10'ar dk oynar.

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

- **Ne gösterir:** her oyunun M0 → M8 üzerindeki yeri, açık insan kapısı ve kaç gündür beklediği, sıradaki adım,
  öldürme koşulu, uyarılar, oyun başına geri besleme sayıları.
- **Kim günceller:** aşamayı, kapıyı ya da sıradaki adımı değiştiren işi yapan ajan, aynı oturumda.
- **Tekrar yok:** hat verisinde kaydı olan oyunun aşama durumu `games/README.md`, durum kartları, CONTEXT ya da
  oyun reposunda tekrarlanmaz; oralar panoya link verir. Çelişki görülürse hat verisi düzeltilir ve çelişen
  satır silinir.
- **Kapsam:** pano yalnız hat verisinde kaydı olan oyunu gösterir. Kaydı yeni oyunda `/new-game`, mevcut oyunda
  o oyunun kendi oturumu açar; o zamana kadar oyunun durum kartı geçerlidir.
- **Eşik yok:** pano eşik kopyalamaz, karar vermez; eşikler [ops/esikler.md](ops/esikler.md)'dedir.
- **Okuma sırası:** önce "Bekleyen insan kapıları" tablosu. En uzun bekleyen kapı o haftanın ilk işidir.
- Kısayol: `/durum`.
