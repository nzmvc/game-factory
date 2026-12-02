# <OyunAdı> — Geliştirme Akışı

**Son güncelleme:** <YYYY-AA-GG> · **Fabrika modeli:** GameFactory `GAME_FACTORY.md`, süreç: GameFactory `WORKFLOW.md` (burada anlatma, link ver)
<!-- ŞABLON sürümü: 2026-12-02 (web-önce düzeni) · kopyalarken bu yorumu sil -->

## 1. Hat durumu burada tutulmaz

Bu oyunun hangi aşamada olduğu, hangi insan kapısında kaç gündür beklediği ve sıradaki adım **yalnız** hat panosundadır:
GameFactory `ops/hat-panosu.md` (kaynak: `ops/hat-durumu.json`). Süreç tarifi: GameFactory `WORKFLOW.md`.
Bu belgede aşama diyagramı, "şu an" satırı ya da bekleyen kapı tablosu tutulmaz. Çelişki olursa hat verisi doğrudur.

## 2. Oyun reposundaki akış (web-önce)

Sayılar ve kapı kuralları GameFactory `ops/esikler.md`'dedir; burada sayı yazılmaz.

| # | Adım | Belge | Kapı / kanıt |
|---|---|---|---|
| 1 | **Kahraman an:** GameBrief `kanca` alanında yazılı, reklamın ilk 3 saniyesinde görünen an | [04-GDD.md](04-GDD.md) · [16-WEB_PROTOTYPE.md](16-WEB_PROTOTYPE.md) §1 | GDD onayı (insan) |
| 2 | **Web prototip (M5-Web):** yalnız kahraman an; ekonomi, ilerleme ve içerik yok | [16-WEB_PROTOTYPE.md](16-WEB_PROTOTYPE.md) · [05-GAME_MECHANICS.md](05-GAME_MECHANICS.md) | Efor tavanı: `ops/esikler.md` |
| 3 | **His onayı:** Nazım oynar, formu doldurur | [16-WEB_PROTOTYPE.md](16-WEB_PROTOTYPE.md) §5 | Web his onayı / tek polish hakkı (insan) |
| 4 | **Kayıt:** K1–K3, 15 sn oynanış kaydı (his onayından sonra) | [16-WEB_PROTOTYPE.md](16-WEB_PROTOTYPE.md) §4 | Kayıt dosyaları |
| 5 | **Kreatif testi (M6-Web):** plan testten önce yazılır | [12-CPI_TEST_PLAN.md](12-CPI_TEST_PLAN.md) | Bütçe ve kanal onayı (Nazım) |
| 6 | **Sinyal okuma:** eşik karşılaştırma, `node tools/karar.mjs` | GameFactory `ops/esikler.md` (Okuma kuralı) | Unity Port Kapısı (insan) |
| 7a | **Sinyal geçerse:** döngünün kalanı web'de yazılır (ekonomi, ilerleme, içerik); **Unity portu (M5-Unity)** başlar. O noktadan sonra **web önde, Unity izler** | [02](02-EVENT_SCHEMA.md) · [06](06-LEVELGEN.md) · [07](07-SCORING_AND_ECONOMY.md) · [08](08-SCREEN_FLOW.md) · [17-WEB_UNITY_PARITE.md](17-WEB_UNITY_PARITE.md) | Cihazda game feel (insan) |
| 7b | **Sinyal geçmezse:** döngünün kalanı yazılmaz, Unity açılmaz; karar M7'ye gider | GameFactory `ops/esikler.md` (Karar mantığı) | ÖLDÜR / DÜZELT (Nazım) |
| 8 | **M6-Unity mobil test → M7 → M8** | [12-CPI_TEST_PLAN.md](12-CPI_TEST_PLAN.md) (yeni plan) · [13-QA.md](13-QA.md) · [15-RELEASE_CHECKLIST.md](15-RELEASE_CHECKLIST.md) | Bütçe onayı · nihai karar · yayın onayı (insan) |

Hangi belgenin hangi istasyonda açıldığı: [README.md](README.md).

## 3. Makine × belge eşlemesi

Durum ve kalan işler bu tabloda tutulmaz: durum panoda, işler [14-BACKLOG.md](14-BACKLOG.md)'dedir.

| Makine | Belgeler |
|---|---|
| M0 Şasi (M5-Unity'de kurulur) | 01, 02, 03 |
| M3 GDD | 04, 05, 06, 07 |
| M4 Görsel | 08, 09, 10 |
| M5-Web Kod | 16 |
| M6-Web Test | 12 |
| M5-Unity Kod | 11, 17 |
| M6-Unity Test | 12 (yeni plan) |
| M7 Karar | 13 |
| M8 Yayın | 15 |

## 4. Paralel iş matrisi

| İş A | İş B | Paralel? | Not |
|---|---|---|---|
| Asset tedariği (M4) | Kahraman an kodu (M5-Web) | ✅ | |
| Web his onayı | K1–K3 kaydı | ❌ | Kayıt his onayından sonra, onaylanan oynanıştan |
| K1–K3 kaydı | Kreatif test planı ([12](12-CPI_TEST_PLAN.md) §1–§8) | ✅ | Plan testten önce yazılır; bütçe ve kanal onayı olmadan kampanya yok |
| Kreatif testi (M6-Web) | Döngünün kalanı / Unity portu | ❌ | Sinyal gerekli; kapı: Unity Port Kapısı |
| Kreatif testi (M6) | Karar (M7) | ❌ | Veri gerekli |
