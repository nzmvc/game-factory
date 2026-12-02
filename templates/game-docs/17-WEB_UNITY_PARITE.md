# <OyunAdı> — Web ↔ Unity Eşzamanlılığı ve Parite

**Son güncelleme:** <YYYY-AA-GG> · **Üreten:** A5 · **Kural kaynağı:** GameFactory ADR-0007 (web önde, Unity izler)
<!-- ŞABLON sürümü: 2026-12-02 (web-önce düzeni) · kopyalarken bu yorumu sil -->

Bu belge M6-Web sinyali geçip Unity Port Kapısı aşıldığında açılır. Öncesinde Unity yoktur ve web tek başınadır ([16-WEB_PROTOTYPE.md](16-WEB_PROTOTYPE.md)).
Aşama durumu burada tutulmaz (GameFactory `ops/hat-panosu.md`); bu belge yalnız özellik düzeyindeki pariteyi ve borcu kaydeder.

## 1. Kural: web önde, Unity izler

- Oynanış, ekonomi ve içerik değişikliği **önce web'de**, testleriyle yazılır.
- Aynı iş **C# portu ve parite testiyle** kapanır.
- Web, oynanabilir spec ve kreatif testin kaynağıdır; Unity mağaza sürümüdür.
- Unity'nin ilgili aşaması açık değilse iş web'de biter ve §4'e **Unity borcu** olarak yazılır.

## 2. Ne iki tarafta, ne tek tarafta

| Katman | Web | Unity | Eşitlik nasıl ölçülür |
|---|---|---|---|
| Oyun kuralları (arayüzden ayrı çekirdek) | önce | port | Parite fikstürleri |
| Ayar değerleri | <yapılandırma dosyası> | <ayar varlığı> | Ayar paritesi testi |
| Ekonomi, ilerleme, içerik | önce | port | <aynı girdi, aynı çıktı> |
| Görsel ve ses | <web çizimi> | <Unity çizimi> | Yan yana video; piksel eşitliği aranmaz |
| UI akışı | ✅ | ✅ | Ekran listesi ve geçişler aynı |
| Analytics olayları | <konsol> | <şasi sağlayıcısı> | Aynı şema: [02-EVENT_SCHEMA.md](02-EVENT_SCHEMA.md) |
| Yerel kayıt | <web depolaması> | <şasi kayıt API'si> | Aynı alanlar; mekanizma platformun |
| **Yalnız web** | <geliştirme bayrakları, önizleme adresi> | — | — |
| **Yalnız Unity** | — | <şasi, cihaz build'i, gerçek SDK (BÜYÜT sonrası)> | — |

## 3. Bir değişikliğin akışı ("bitti" tanımı)

1. **Karar:** gerekiyorsa tasarım belgesine satır (ADR-0006 değişiklik geçmişi). Yeni analytics olayı varsa önce şemaya girer.
2. **Web:** çekirdek ve testler yazılır; `<web test komutu>` ve `<web derleme komutu>` yeşil.
3. **Fikstür:** `<fikstür üretme komutu>` çalışır; Unity tarafındaki fikstürler güncellenir.
4. **Unity:** C# portu ve EditMode testleri, parite dahil: `<Unity test komutu>`.
5. **Görsel / ses / UI:** önce web'de; Unity'nin o aşaması açıksa aynı işte Unity'de de.
6. **Kayıt:** §4 tablosu ve [14-BACKLOG.md](14-BACKLOG.md) güncellenir.

**Kapanış kuralı:** iş ancak 2–4 yeşilse ✅ olur. Unity aşaması açık değilse iş web'de ✅ olur ve §5'e borç satırı eklenir.
Parite testi kırmızıysa iş açık kalır. Fikstür kontrolü (`<fikstür kontrol komutu>`) web değişip fikstür yenilenmediyse hata vermelidir.
Her iş raporu iki tarafın durumunu tek satırla yazar: "web ✅ / Unity ✅ | borç".

## 4. Parite tablosu

✅ tamam · 🟡 kısmi · ⬜ yok / borç · — geçerli değil

| Özellik | Web durumu | Unity durumu | Fixture / test | Not |
|---|---|---|---|---|
| <özellik> | ⬜ | ⬜ | <fikstür adı / test adı> | |

## 5. Unity borcu

Web'de biten ama Unity aşaması açılmadığı için yazılmamış işler. Borçlar ilgili aşama açılınca sırayla kapanır.

| # | Borç (özellik) | Web'de bitti | Kapanacağı Unity aşaması | Not |
|---|---|---|---|---|
| UB-001 | <...> | <YYYY-AA-GG> | <...> | |

## 6. Kasıtlı farklar

Fark yasak değildir ama kayıtlı olmalıdır (şablondan sapmada olduğu gibi "**Bilinçli sapma:**").

| Konu | Web | Unity | Neden |
|---|---|---|---|
| <konu> | <...> | <...> | <platform gereği / kararla> |

## 7. Pilot ölçütleri (fabrikaya geri besleme girdisi)

Her ortak işte kaydedilir; süzgeçten geçenler GameFactory `ops/geri-besleme.md`'ye satır olur.

| İş | Web süresi | Unity süresi | Parite hatası (nerede yakalandı: test / insan) | Kasıtlı fark |
|---|---|---|---|---|
| | | | | |

Borcun en uzun açık kaldığı süre: <...>

## 8. Kapanış

- **Borç kapanışı:** §5'teki her satır ya kapanır ya da §6'ya kasıtlı fark olarak taşınır. Açık borç kalırken M5-Unity "bitti" sayılmaz.
- **Web'in dondurulması** (ADR-0007 seçenek 4) Nazım kararıdır. Dondurulursa bu belge kapanır, açık borçlar "iptal" notuyla kalır ve karar DECISIONS.md'ye yazılır.
