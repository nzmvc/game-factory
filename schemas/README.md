# schemas/ — Veri Sözleşmeleri

**Son güncelleme:** 2026-12-02 · Karar: [ADR-0010](../docs/decisions/ADR-0010-makinece-okunur-esik-ve-sozlesme.md)

Ajanlar arası her teslim buradaki şemalara uyar; uymayan çıktı "tamamlandı" sayılmaz.
Şema değişikliği = standart değişikliği → **ADR + insan onayı** gerekir.

## Şemalar

| Şema | Ne taşır | Üreten → Tüketen | Nasıl doğrulanır | Durum |
|---|---|---|---|---|
| [gamebrief.v1.json](gamebrief.v1.json) | Aday kartı ⊕ tasarım çekirdeği ⊕ completion score (`games/<oyun>/brief.md` YAML ön bilgisi) | A1 → A3 | `node tools/dogrula.mjs games/<oyun>/brief.md` (şema + completion hesabı + override kuralı) | **Taslak**, F-103'te kilitlenir |
| [aday-karti.v1.yaml](aday-karti.v1.yaml) | Radar aday kartı **doldurma formu** | A2 → A1 | Form insan okumasıdır; makinece doğrulama yanındaki şemayla yapılır | Aktif |
| [aday-karti.v1.schema.json](aday-karti.v1.schema.json) | Aynı kartın makinece doğrulanan şeması | A2 → A1 | `node tools/dogrula.mjs <kart.yaml> --sema=aday-karti` | Aktif |
| [test-sonucu.v1.json](test-sonucu.v1.json) | Pazar testinin planı (testten önce) ve ölçümü; `games/<oyun>/test/<YYYY-AA-GG>-<nokta>.test.json` | İnsan / A7 → `karar.mjs` | `node tools/dogrula.mjs <dosya>` (şema + plan ölçümden önce yazılmış mı, bütçe onayı, kontrol kreatifi tutarlılığı) | Aktif |
| [karar-raporu.v1.json](karar-raporu.v1.json) | `karar.mjs --json` çıktısı: eşik anlık kopyası, metrik durumları, ÖNERİ | `karar.mjs` → Nazım, A7 | `node tools/dogrula.mjs <rapor.json>` | Aktif |
| [esikler.v1.json](esikler.v1.json) | `ops/esikler.json` biçimi: sayıların tek kaynağı (metrik, kapı, cetvel, okuma kuralı) | Nazım → `karar.mjs`, `dogrula.mjs` | `node tools/karar.mjs --kontrol` (şema + `esikler.md` tablolarıyla eşitlik) | Aktif |
| [event-schema.md](event-schema.md) | Analytics event standardı (tüm oyunlar) | A5 → A7 | İnsan okumasıdır; kodda tip güvenli sabitlerle zorlanır | Aktif |

[ornekler/](ornekler/) kurgusal örnekleri tutar. Örnek dosyaları `ornek_uyarisi` taşır, çıktıya "ÖRNEK" etiketi basılır ve
`--hepsi` bunlara bakmaz; `games/` altında gerçek veri sayılmazlar.

## Komutlar

```
node tools/dogrula.mjs <dosya>... [--sema=gamebrief|aday-karti|test-sonucu|karar-raporu|esikler]
node tools/dogrula.mjs --hepsi          # games/*/brief.md, games/*/test/*.test.json, ops/esikler.json
node tools/karar.mjs <test-sonucu.json> [--json]   # eşik karşılaştırması + ÖNERİ
node tools/karar.mjs --cetvel kriter=puan,...      # M2 cetveli (örn. okunabilirlik=5,maliyet=4,...)
node tools/karar.mjs --uret             # ops/esikler.json → ops/esikler.md tabloları
node tools/karar.mjs --kontrol          # tutarlılık: şema, tablolar, yerleşik senaryolar, örnek dosya
```

Dosya türü yoldan ya da alanlardan tanınır; tanınmazsa `--sema=` verilir. Hata varsa çıkış kodu 1, yalnız uyarı varsa 0.
Araçlar bağımlılıksızdır (Node ≥ 18) ve eşik değeri içermez; sayılar yalnız [ops/esikler.json](../ops/esikler.json)'dan okunur.

## Kurallar

- Versiyonlama: dosya adında (`.v1`, `.v2`). Kırıcı değişiklik = yeni versiyon; eski dosya silinmez.
- Sayıların tek kaynağı `ops/esikler.json`'dır; [ops/esikler.md](../ops/esikler.md) tabloları ondan üretilir, elle düzenlenmez.
- Şemalardaki `x-` ile başlayan anahtarlar açıklama notudur, doğrulayıcı yok sayar (`x-zorunlu-olacak`: şema kilitlenirken
  zorunlu olacak alan; `x-completion-bolumleri`: completion hesabına giren bölümler).
- `karar.mjs` çıktısı her zaman "ÖNERİ — nihai karar Nazım'ın" etiketini taşır; karar vermez.

### Completion score

`score = round(100 × dolu_zorunlu / toplam_zorunlu)` — eşik ≥ 90 ([ops/esikler.md](../ops/esikler.md)).
Skor 90'ın altındaysa M3 çalıştırılmaz; `dogrula.mjs` bunu hata sayar.

Zorunlu alanlar `gamebrief.v1.json`'daki `x-completion-bolumleri` ile belirlenir: `mekanik`, `skorlar`, `tasarim_cekirdegi`
ve `uretim` bölümlerinin `required` listeleri, toplam 15 alan. Alan "dolu" sayılır: değeri tanımlı, `null` olmayan ve boş
metin/liste olmayan; iç içe nesne için kendi zorunlu alanları da dolu olmalı. `dogrula.mjs` brief'teki `completion.score`, `zorunlu_alan` ve `dolu` değerlerini hesaplananla karşılaştırır;
uyuşmazlık hatadır. `kanca`, `tahmin`, `oldurme_kosulu` ve `hedef_pazar` alanları şimdilik isteğe bağlıdır (uyarı verir);
F-103'te şema kilitlenirken zorunlu olurlar.

- Oyun repoları event şemasını **kopyalamaz**, kendi `docs/02-EVENT_SCHEMA.md`'sinde
  bu standardın üstüne yalnız oyuna özgü event ekler.
