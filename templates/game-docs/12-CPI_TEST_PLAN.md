# <OyunAdı> — Kreatif / CPI Test Planı

**Son güncelleme:** <YYYY-AA-GG> · **Hazırlar:** A6 · **Onaylar:** Nazım · **Eşikler ve okuma kuralı:** GameFactory `ops/esikler.md` (buraya kopyalama)
<!-- ŞABLON sürümü: 2026-12-02 (web-önce düzeni) · kopyalarken bu yorumu sil -->

**Altın kural:** Oyunu değil, önce reklamı test et. **Plan testten ÖNCE yazılır** (§1–§8); sonuç ve sapma testten sonra eklenir (§9–§10).
Onaylanan plan (§2–§7) sonuç görüldükten sonra değiştirilmez; değişmesi gerekiyorsa yeni tarihli yeni plan açılır.
⛔ Kampanya, bütçe ve kanal onayı olmadan canlanamaz.

Bu planın alanları fabrikadaki test dosyasının alanlarıdır: GameFactory `games/<oyun>/test/<YYYY-AA-GG>-<nokta>.test.json`
(şema: GameFactory `schemas/test-sonucu.v1.json`; doğrulama: `node tools/dogrula.mjs <dosya>`).

| Bölüm | `.test.json` alanı |
|---|---|
| §1 | `plan.yazildi` · `duzelt_hakki_kullanildi` |
| §2 | `plan.tahmin` |
| §3 | `plan.olculecek` · `plan.karar_degeri` |
| §5 | `plan.kontrol_kreatifi` |
| §6 | `plan.ornek_min` |
| §7 | `plan.kanal` · `plan.ulke` · `plan.butce_tavani` |
| §8 | `onay.butce` |
| §9 | `olcum.*` |

## 1. Amaç ve karar noktası

- **Bu test neyi karara bağlar:** <tek cümle>
- **Karar noktası** (birini işaretle):
  - [ ] **M6-Web kreatif testi** — kayıt kaynağı web prototipteki kahraman an kaydıdır ([16-WEB_PROTOTYPE.md](16-WEB_PROTOTYPE.md)); sonuç Unity Port Kapısı'nın dayanağıdır.
  - [ ] **M6-Unity mobil test** — kayıt kaynağı Unity oynanış kaydıdır; sonuç M7 karar paketinin girdisidir.
- **Plan tarihi** (`plan.yazildi`): <YYYY-AA-GG> — testten önce.
- **DÜZELT hakkı** (`duzelt_hakki_kullanildi`): [ ] kullanıldı · [ ] kullanılmadı — hak sayısı ve sonucu: GameFactory `ops/esikler.md` (Karar mantığı).

## 2. Tahmin (testten önce)

Bu bölüm testten önce yazılır. Bilinmeyene aralık uydurma: tahmin yoksa "tahmin yok" yaz ve gerekçeyi ekle.

| Metrik (id) | Alt | Üst | Gerekçe (kanıt linki; kanıt yoksa "izlenim") |
|---|---|---|---|
| <metrik id> | | | |
| <metrik id> | | | |

Tahmin eşik değildir ve eşiğe göre ayarlanmaz; sonuçla karşılaştırması §10'dadır.

## 3. Ölçülecek metrikler ve karar değeri

Bu testte ölçülecekleri işaretle. Hangi karar noktasında hangi metriğin okunacağı ve eşik değerleri GameFactory `ops/esikler.md`'dedir; burada yalnız ölçülecekler seçilir.

| Metrik id | Ne | Bu testte ölçülür | Not |
|---|---|---|---|
| `cpi` | CPI (mobil test) | [ ] | |
| `web_cpi` | Web prototip CPI | [ ] | |
| `ctr` | Reklam CTR | [ ] | Mağaza sayfası yokken CTR-proxy: yedek kural GameFactory `ops/esikler.md` (Fallback kuralları) |
| `d1` | D1 retention | [ ] | |
| `d7` | D7 retention | [ ] | |
| `playtime` | İlk gün playtime | [ ] | |
| `ltv` | LTV | [ ] | Gerçek gelir kohortu yoksa sonuç `doğrulanamadı` yazılır |
| `arpu` | ARPU | [ ] | Aynı |
| `iap_orani` | IAP gelir oranı | [ ] | Aynı |

### Karar değeri (`plan.karar_degeri`)

Eşikle karşılaştırılacak **tek değerin** nasıl türetileceği testten önce seçilir; sonuç görüldükten sonra değiştirilmez.

- **Birincil metrik:** <metrik id>
- **Türetme** (birini işaretle):
  - [ ] **en iyi kreatif** — K1–K3 içinde birincil metrikte en iyi olanın değeri.
  - [ ] **harman** — K1–K3 verisi birleştirilip tek değer çıkarılır. Birleştirme yöntemi: <yaz>
- **Kontrol kreatifi karar değerine:** [ ] girer · [ ] girmez
- **Gerekçe:** <neden bu türetme>

## 4. Karar kuralı

- Okuma kuralı ve eşikler: GameFactory `ops/esikler.md` (Okuma kuralı). **Sayı bu planda yazılmaz.**
- Karşılaştırma: `node tools/karar.mjs <test-sonucu.json>` (eşik karşılaştırma + öneri). Çıktısı §9'a olduğu gibi yapıştırılır.
- Karar insanındır (Unity Port Kapısı / M7). Betik öneri üretir, karar vermez.
- Eşik değişikliği bu planın işi değildir; yalnız Nazım onayıyla fabrikada yapılır.

## 5. Kreatifler

İlk 3 saniye kuralı: metin değil aksiyon; mekanik + twist ilk karede görünür. Kanca, GameBrief `kanca` alanıyla tutarlı olmalıdır.
Sıkışırsa kısılan şey kreatif sayısıdır, tarih değil.

| Kod | Kanca (kahraman an) | İlk 3 saniye (ne görünür) | Süre / format | Kayıt kaynağı | Dosya |
|---|---|---|---|---|---|
| K1 | <...> | <...> | <...> | <...> | <yol> |
| K2 | <...> | <...> | <...> | <...> | <yol> |
| K3 | <...> | <...> | <...> | <...> | <yol> |
| Kontrol | <...> | <...> | <...> | <...> | <yol> |

- **Kayıt kaynağı, M6-Web'de:** kahraman an kaydı (his onayından sonra alınan K1–K3; kayıt modu ve belirlenimlilik: [16-WEB_PROTOTYPE.md](16-WEB_PROTOTYPE.md) §4). M6-Unity'de: Unity oynanış kaydı. Her ikisi de gerçek oynanıştan üretilir.
- **Kontrol kreatifi** (`plan.kontrol_kreatifi`): ne olduğu ve neden kontrol seçildiği burada yazılır. Yoksa "yok — gerekçe" yaz; alan boş geçilmez.
- K1–K3 arasındaki tek fark sütunlarda açıkça yazılır.

## 6. Örneklem

Dolmadan karar yok.

| Birim | En az (`plan.ornek_min`) |
|---|---|
| Kreatif başına gösterim | <...> |
| Kreatif başına tıklama | <...> |

- Değerleri bu testin planı yazar; GameFactory `ops/esikler.md` en az örneklem tanımlıyorsa plan ondan küçük olamaz.
- Bütçe tavanı (§7) örneklem dolmadan dolarsa test durur, sonuç `doğrulanamadı` yazılır ve karar insana gider. Tavanı aşmak yeni onay ister (§8).

## 7. Parametreler

Hiçbir alanın varsayılanı yoktur; boş alan boş kalır, doldurulana kadar plan onaya gidemez.

| Parametre | Değer | Alan |
|---|---|---|
| Kanal | <...> | `plan.kanal` |
| Ülke | <...> | `plan.ulke` |
| Bütçe tavanı | <...> | `plan.butce_tavani` |
| Süre | <...> | |
| Ölçü / kampanya hedefi | <...> | |
| Format | <...> | |

**Bütçe ve kanal onayı Nazım'ındır; ajan kampanya kurmaz, etkinleştirmez.**

## 8. Onay kaydı

Her onay hem burada hem DECISIONS.md'de kayıtlıdır; bütçe onayı ayrıca `.test.json`'da (`onay.butce`).

| Onay | Kim | Tarih | Nereye yazıldı |
|---|---|---|---|
| Plan (§2–§7 kilitlendi) | | | <DECISIONS.md satırı / link> |
| Bütçe ve kanal | | | <DECISIONS.md satırı> · `onay.butce` |
| Kampanyanın etkinleştirilmesi (insan) | | | <...> |

## 9. Sonuç (testten sonra)

- **Test dosyası:** GameFactory `games/<oyun>/test/<YYYY-AA-GG>-<nokta>.test.json` (`<nokta>`: §1'deki karar noktası)
- **Doğrulama:** `node tools/dogrula.mjs <dosya>` → <çıktı>
- **Karşılaştırma:** `node tools/karar.mjs <dosya>` çıktısı, olduğu gibi:

```text
<çıktıyı buraya yapıştır; yorum ekleme>
```

- **Karar raporu:** <link>
- **Ham sonuç:**

| Kreatif | Harcama | Gösterim | Tıklama | Metrikler (id: değer) | Not |
|---|---|---|---|---|---|
| | | | | | |

## 10. Sapma

Tahmin (§2) ile sonuç arasındaki fark ve çıkan ders. Sonuç aralığın dışındaysa satır zorunludur; içindeyse "içinde" yaz.

| Metrik (id) | Tahmin aralığı | Sonuç | Fark | Neden (kanıtlı / izlenim) |
|---|---|---|---|---|
| | | | | |

**Ders → fabrika defteri:** süzgeç sorusu: bu bulgu farklı mekanikli bir oyunda da çıkar mı? Çıkarsa GameFactory `ops/geri-besleme.md`'ye tek satır (GB-0xx: <numara>); çıkmazsa yalnız burada kalır.
