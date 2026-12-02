---
description: M6 kreatif test paketi (plan, .test.json, kreatif briefler, kampanya taslağı) ya da ölçüm girişi (A6 Test). Kampanyayı Nazım kurar.
argument-hint: <oyun> [web | unity] [--butce <tutar> <PARA>] [--olcum <dışa-aktarım-dosyası>]
---

Test paketini `a6-test` alt ajanına devret ([spec](../../agents/A6-test/spec.md)). Girdi: $ARGUMENTS

Ana oturum girdiyi toplar, alt ajanı çalıştırır, **doğrulama betiklerini kendisi koşar** (alt ajanın Bash'i ve web aracı yoktur) ve kapı kartını gösterir. Para harcayan hiçbir adımı başlatma.

1. **Nokta:** `web` → `M6-Web`, `unity` → `M6-Unity`; boşsa `ops/hat-durumu.json`'daki oyun konumundan. Çözülemiyorsa dur ve kapı kartı ver.
2. **Koşuyu seç:** `--olcum` yoksa **plan koşusu**; varsa **ölçüm girişi**.
3. **Plan koşusu — ön koşul:** M5-Web için his onayı DECISIONS.md'de kayıtlı (Grep) ve kayıtlar onaydan sonra alınmış; yoksa dur ve eksik his onayı kartını ver. Bütçe yalnız `--butce` argümanından gelir; argüman yoksa
   alt ajana bütçeyi **boş** ver (plan alanı "BOŞ — Nazım'dan bekleniyor", `.test.json` yazılmaz); bütçe, kanal ya da ülke uydurma.
4. **Alt ajanı çalıştır** (Agent aracı, `subagent_type: a6-test`). Brife: oyun, nokta, brief (`kanca`, `tahmin`, `oldurme_kosulu`, `hedef_pazar`), kayıt dosyalarının yolu, `--butce` değeri (varsa), ölçüm koşusunda dışa aktarım dosyası.
5. **Dönüşte doğrula (ana oturum):**
   - `node tools/dogrula.mjs games/<oyun>/test/<YYYY-AA-GG>-<nokta>.test.json` hatasız.
   - Plan koşusunda `olcum` boş, `plan.yazildi` bugün; `onay.butce` yazılmamış.
   - Ölçüm koşusunda: `plan` değişmedi (`git diff games/<oyun>/test/*.test.json` yalnız `olcum` ve `notlar`); ardından
     `node tools/karar.mjs games/<oyun>/test/<YYYY-AA-GG>-<nokta>.test.json` çıktısını plan belgesinin §9'una (Sonuç, testten sonra) yapıştır. Bu çıktı öneridir; karar için `/karar <oyun>`.
   - Hiçbir çıktıda eşik sayısı kopyası yok (`ops/esikler.md` linki var); kampanya taslağı yalnız belge.
6. **Göster:** plan özeti (tahmin, ölçülecek metrikler, örneklem alt sınırı, kontrol kreatifi) + **Bütçe ve kanal onayı (M6-Web | M6-Unity) kapı kartı**. Kampanyayı Nazım platformda kendi kurar ve etkinleştirir.
7. Kapanış ritüeli (CLAUDE.md): kapı değiştiyse `ops/hat-durumu.json` + `node tools/pano.mjs`; CONTEXT/ACTIONS güncelle. Değişen dosyaları listele, commit mesajı öner.

Sonraki adım: test bitince ölçüm dışa aktarımı → `/test-paketi <oyun> <nokta> --olcum <dosya>` → `/karar <oyun>`. M6-Web sonucu karar değil, **Unity Port Kapısı** sinyalidir.
