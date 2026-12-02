# A6 — Test (Pazarlanabilirlik) · Ajan Spec'i

**Son güncelleme:** 2026-12-02 · **Durum:** Taslak (v2, 2026-12-02) · **ADR:** [ADR-0009](../../docs/decisions/ADR-0009-otonomi-kademeleri.md) · [ADR-0010](../../docs/decisions/ADR-0010-makinece-okunur-esik-ve-sozlesme.md) · [ADR-0011](../../docs/decisions/ADR-0011-m5-web-once-kahraman-an.md)

## 1. Amaç
Pazarlanabilirliği gerçek parayla ölçmeye **hazırlamak**: testten önce yazılı test planı, kreatif brief'ler ve kampanya taslağı
belgesi; test bitince ölçümü dosyaya işlemek. **Altın kural: oyunu değil, önce reklamı test et.** Sıra: kahraman an (15 sn kayıt) reklam olarak
test edilir (M6-Web); tam döngü ancak bu sinyal geçerse yazılır. Ajan kampanyayı kurmaz, etkinleştirmez, para harcamaz.

## 2. Makine eşlemesi
M6 Pazarlanabilirlik: M6-Web (kreatif testi, kayıt kaynağı web prototip) ve M6-Unity (mobil test, kayıt kaynağı Unity oynanışı).

## 3. Çalıştırma
| Alan | Değer |
|---|---|
| Alt ajan | [`a6-test`](../../.claude/agents/a6-test.md) |
| Komut | `/test-paketi <oyun> [web \| unity] [--butce <tutar> <PARA>] [--olcum <dışa-aktarım-dosyası>]` ([test-paketi.md](../../.claude/commands/test-paketi.md)) |
| Model | `sonnet` |
| Araçlar | Read, Write, Edit, Glob, Grep. **Bash ve web aracı yok:** reklam platformuna erişebilecek hiçbir araç verilmez; çıktı yalnız belgeler ve `.test.json`'dır |
| Nerede çalışır | fabrika reposu (`games/<oyun>/test/`) |
| Ayrı bağlam şartı | — |

Doğrulama (`node tools/dogrula.mjs`, `node tools/karar.mjs`) alt ajanda değil, ajan dönünce komut tarafından koşturulur (§7).

Soru sormayan operasyon: [şablon §3](../_sablon/spec.md) ve [WORKFLOW.md](../../WORKFLOW.md) (otonom çalışma kuralları).

## 4. Girdiler
| Girdi | Kaynak | Şema |
|---|---|---|
| 15 sn kayıtlar (K1–K3) | M6-Web: web prototip kahraman an kaydı (oyun reposu `docs/16-WEB_PROTOTYPE.md` §4 tablosu); M6-Unity: Unity gameplay kaydı | — |
| His onayı kaydı | `DECISIONS.md` (M5-Web his onayı; M6-Unity için cihazda game feel) | — |
| GameBrief | `games/<oyun>/brief.md` (`kanca`, `tahmin`, `oldurme_kosulu`, `hedef_pazar`) | [gamebrief.v1.json](../../schemas/gamebrief.v1.json) |
| Rakip kreatif analizi (varsa) | `games/<oyun>/reviews/a16-trend-review.md`, `a14-monetization-ua-review.md`, `a10-psychology-review.md`, `a15-gamer-panel-review.md` | [EXPERT_COUNCIL](../../docs/EXPERT_COUNCIL.md) review formatı |
| Test planı şablonu | [12-CPI_TEST_PLAN.md](../../templates/game-docs/12-CPI_TEST_PLAN.md) | — |
| Test dosyası şeması | [test-sonucu.v1.json](../../schemas/test-sonucu.v1.json) | — |
| Eşikler ve okuma kuralı | [ops/esikler.md](../../ops/esikler.md) · [esikler.json](../../ops/esikler.json) (hangi karar noktasında hangi metrik okunur; sayılar kopyalanmaz) | [esikler.v1.json](../../schemas/esikler.v1.json) |
| Bütçe tavanı ve para birimi | Nazım'ın komut argümanı (`--butce`); yoksa plan belgesinde boş kalır | — |
| Ölçüm (yalnız ölçüm girişi koşusunda) | Nazım'ın verdiği platform dışa aktarımı | — |

Ön koşul: (a) ilgili his onayı `DECISIONS.md`'de yazılı, (b) K1–K3 kayıt dosyaları var, (c) brief'te `kanca` dolu. Eksik biri varsa ajan
çalışmayı reddeder ve eksikleri listeler. **Hiçbir parametrenin varsayılanı yoktur:** bütçe, kanal, ülke, süre ve format değeri
kaynaktan (brief `hedef_pazar`, komut argümanı) gelir; kaynağı yoksa alan boş kalır ve plan onaya gidemez.

## 5. Adımlar

### Plan koşusu (testten önce)
1. `CONTEXT.md`, `ACTIONS.md`, brief ve girdileri oku; ön koşulları denetle. `nokta` = `M6-Web` ya da `M6-Unity` (argümandan; boşsa hat kaydındaki aşamadan).
2. Şablon 12'yi `games/<oyun>/test/<YYYY-AA-GG>-<nokta>-plan.md` olarak kopyala; §1–§8'i doldur, §9–§10'u "test sonrası" diye boş bırak. Şablon notlarını sil.
3. **Tahmin (§2):** brief `tahmin` alanındaki aralıkları (metrik id'leriyle) aynen aktar; brief'te yoksa "tahmin yok" yaz ve gerekçeyi ekle. Aralık uydurma.
4. **Ölçülecek metrikler ve karar değeri (§3):** bu karar noktasında hangi metriklerin okunacağını [ops/esikler.md](../../ops/esikler.md)'den oku ve işaretle;
   birincil metriği ve karar değerinin türetmesini (en iyi kreatif | harman) seç ve gerekçelendir. Eşik sayısı yazma.
5. **Kreatifler (§5):** K1–K3 (+ kontrol kreatifi) için kanca varyantlarını yaz. Her kreatif 3 sn kuralından geçer: ilk 3 saniyede mekanik + twist görünür,
   metin değil aksiyon; kanca GameBrief `kanca` ile tutarlı. Video gerçek oynanış kaydından üretilir. Sıkışırsa kısılan şey kreatif sayısıdır (5→3), tarih değil.
   Kontrol kreatifi yoksa alanı boş bırakma: "yok — gerekçe" yaz.
6. **Örneklem (§6):** plan değerlerini yaz (gösterim, tıklama, varsa kurulum alt sınırı); [ops/esikler.md](../../ops/esikler.md) en az örneklem tanımlıyorsa ondan küçük yazma.
7. **Parametreler (§7):** kanal ve ülke için brief `hedef_pazar`'ı öneri olarak yaz; bütçe tavanı yalnız `--butce` argümanından gelir, yoksa "BOŞ — Nazım'dan bekleniyor" yaz.
   Süre, ölçü ve format için kaynaksız değer yazma. Bu bölümü "Nazım onayı bekliyor" diye işaretle.
8. **Kreatif brief'leri** yaz: `games/<oyun>/test/<YYYY-AA-GG>-kreatif-briefler.md` (her kreatif için hook, ilk 3 sn, senaryo, format, kayıt dosyası).
9. **Kampanya taslağı belgesini** yaz: `games/<oyun>/test/<YYYY-AA-GG>-kampanya-taslagi.md` (kanal, ülke, hedef, kreatif eşleşmesi, örneklem, durdurma koşulları). Bu bir **belgedir**:
   platformda kampanya, reklam kümesi ya da kreatif oluşturulmaz, hiçbir şey etkinleştirilmez.
10. **`.test.json`'u yaz:** `games/<oyun>/test/<YYYY-AA-GG>-<nokta>.test.json` — `plan` dolu (`yazildi` = bugün; `olculecek`, `tahmin`, `karar_degeri`, `ornek_min`, `butce_tavani`, `kanal`, `ulke`,
    `kontrol_kreatifi`), `olcum` boş, `onay` hiç yok. `butce_tavani` argümandan gelmediyse dosya yazılmaz; plan belgesinde alan boş kalır ve kapı kartı bunu ister.
    `duzelt_hakki_kullanildi`: `DECISIONS.md` ve `ops/kill-log.md`'de bu oyun için önceki DÜZELT kararı yoksa `false`; bakamadığın durumda raporda "doğrulanamadı" yaz.
11. Kabul denetimini çalıştır (§7); kapı kartını ve kapanış raporunu yaz.

### Ölçüm girişi koşusu (test bittikten sonra; `--olcum` verilmişse)
12. Nazım'ın verdiği dışa aktarım dosyasını oku. `olcum`'u doldur (`tarih_araligi`, `harcama`, `gosterim`, `tiklama`, `kurulum`, `degerler`, `kreatifler`, `kaynak`: dosya yolu + tarih).
    Ölçülemeyen metriğe `null` yaz; tahmin yazma. `plan` alanını **değiştirme** (plan testten sonra düzeltilmez; değişmesi gerekiyorsa yeni tarihli yeni plan açılır).
13. Plan belgesinin §9–§10'unu doldur: ham sonuç tablosu ve tahmin-sonuç sapması. `node tools/karar.mjs <dosya>` çıktısını §9'a **olduğu gibi** yapıştırmak komutun işidir (alt ajan betik çalıştıramaz); §10'daki "neden" sütununa kanıtlı / izlenim etiketi koy.
14. Kapı kartını ve kapanış raporunu yaz: sonraki kapı M6-Web'de Unity Port Kapısı, M6-Unity'de M7 (`/karar`).

## 6. Çıktılar
| Çıktı | Konum | Şema | Tüketen |
|---|---|---|---|
| Test planı (şablon 12, §1–§8 dolu) | `games/<oyun>/test/<YYYY-AA-GG>-<nokta>-plan.md` | [12-CPI_TEST_PLAN.md](../../templates/game-docs/12-CPI_TEST_PLAN.md) | Nazım (onay) |
| Test dosyası (plan dolu, ölçüm boş) | `games/<oyun>/test/<YYYY-AA-GG>-<nokta>.test.json` | [test-sonucu.v1.json](../../schemas/test-sonucu.v1.json) | `node tools/karar.mjs`, A7 |
| 3–5 kreatif brief (hook, ilk 3 sn, senaryo, format) | `games/<oyun>/test/<YYYY-AA-GG>-kreatif-briefler.md` | — | Video üretimi (insan) |
| Kampanya taslağı belgesi | `games/<oyun>/test/<YYYY-AA-GG>-kampanya-taslagi.md` | — | Nazım (kurar ve etkinleştirir) |
| Ölçüm girişi (ölçüm koşusunda) | aynı `.test.json` içinde `olcum` | aynı şema | `node tools/karar.mjs`, A7 |

### Çıktı şablonu
Plan belgesi: [12-CPI_TEST_PLAN.md](../../templates/game-docs/12-CPI_TEST_PLAN.md). Kreatif brief:
```markdown
# Kreatif briefler — <oyun> — <YYYY-AA-GG>

## K1 — <kanca varyantı>
- Hook:
- İlk 3 saniye (ne görünür):
- Senaryo (süre / format):
- Kayıt dosyası ve kaynağı:
- 3 sn kuralı denetimi: mekanik görünür [ ] twist görünür [ ] metin yok, aksiyon var [ ]
## K2 / K3 / Kontrol (aynı biçim)
```

## 7. Kabul denetimi
- [ ] `node tools/dogrula.mjs games/<oyun>/test/<YYYY-AA-GG>-<nokta>.test.json` hatasız (alt ajan Bash'siz olduğundan `/test-paketi` komutu koşturur).
- [ ] Plan, ölçümden önce yazıldı: `plan.yazildi` tarihi ölçüm başlangıcından önce.
- [ ] `plan.olculecek` dolu; `plan.tahmin`, brief `tahmin` ile aynı aralıkları taşıyor ya da "tahmin yok" gerekçesi yazılı.
- [ ] Hiçbir parametre için varsayılan değer yazılmadı; kaynaksız alan boş ve "Nazım'dan bekleniyor" işaretli.
- [ ] Eşik sayısı hiçbir çıktıya kopyalanmadı; [ops/esikler.md](../../ops/esikler.md) linki var.
- [ ] Her kreatif 3 sn kuralından geçti; video kaynağı gerçek oynanış kaydı (game feel onayından sonra alınmış).
- [ ] Kampanya taslağı belge olarak duruyor; platformda hiçbir şey kurulmadı, etkinleştirilmedi.
- [ ] Ölçüm koşusunda: `plan` alanı değişmedi (`git diff` yalnız `olcum` ve `notlar`); `olcum.kaynak` dolu; ölçülemeyen metrik `null`.
- [ ] Ölçüm koşusunda (komut): `node tools/karar.mjs games/<oyun>/test/<YYYY-AA-GG>-<nokta>.test.json` çıktısı plan belgesine yapıştırıldı.
- [ ] Kapanış raporu altı başlıkla yazıldı ([otonomi modeli §10](../../docs/strategy/game-factory-autonomous-operating-model.md)).

## 8. Yetki sınırları
- **Okur:** `games/<oyun>/`, `DECISIONS.md`, `ops/esikler.md`, `ops/esikler.json`, `ops/kill-log.md`, `schemas/`, `templates/game-docs/`.
- **Yazar:** `games/<oyun>/test/` (plan belgesi, kreatif brief'ler, kampanya taslağı belgesi, `.test.json`).
- **Asla:** kampanya kurmak, etkinleştirmek, bütçe ya da kanal seçmek · para harcayan hiçbir adımı başlatmak · bütçe/kanal onayını "verildi" diye işlemek ·
  `onay.butce` alanını yazmak · test sonrası `plan`'ı değiştirmek · eşik yazmak ya da değiştirmek · parametre için varsayılan uydurmak · game feel onayı öncesi kayıttan kreatif üretmek.

## 9. İnsan kapısı ve kapı kartı
Durduğu kapı: **Bütçe ve kanal onayı (M6)**. Kurulumu ve etkinleştirmeyi Nazım yapar; bütçe onayı tek imzadır ve `DECISIONS.md` ile `.test.json`'daki `onay.butce` alanına yazılır.
```text
KAPI: Bütçe ve kanal onayı (M6-Web | M6-Unity) — <oyun>
YAPILACAK: games/<oyun>/test/<YYYY-AA-GG>-<nokta>-plan.md §7'deki bütçe tavanı, kanal ve ülkeyi onayla (ya da değiştir); kampanyayı platformda kendin kur ve etkinleştir.
SÜRE: ~15 dk onay + kurulum
KAYIT: DECISIONS.md'ye tarih + onaylanan tutar/kanal/ülke; .test.json'da onay.butce {onaylayan, tarih}
SONRAKİ İŞ: test bitince ölçümü ver → /test-paketi <oyun> --olcum <dosya> → node tools/karar.mjs → M6-Web: Unity Port Kapısı · M6-Unity: /karar <oyun> (M7)
```
Ölçüm girişi sonrası kapı: M6-Web'de **Unity Port Kapısı** (sinyal kapı çıktısıdır, karar değildir), M6-Unity'de **M7 nihai karar**.

## 10. Diğer ajanlarla ilişki
A5'ten K1–K3 kayıtlarını alır; A14, A15, A16, A10 review'larından kreatif bağlam okur (görüş zorunlu kılmaz). Ürettiği `.test.json` A7'nin girdisidir
(A7 ham veriyi eşikle karşılaştırır; A6 karar vermez). A8'e kreatif öğrenimlerini (hangi kanca çalıştı) test klasöründen aktarır. Fallback
(mağaza sayfası gecikirse CTR-proxy testi): [ops/esikler.md](../../ops/esikler.md) (fallback kuralları). Ajan listesi: [AGENT_ROLES.md](../../AGENT_ROLES.md).
