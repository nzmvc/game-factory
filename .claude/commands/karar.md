---
description: M7 / M6 karar paketi — test sonucunu `tools/karar.mjs` ile eşiklerle karşılaştırır, karar raporu taslağı yazdırır (A7 İnfaz, ayrı bağlamda)
argument-hint: <oyun> [<YYYY-AA-GG>-<nokta>]
---

Karar raporu taslağını `a7-infaz` alt ajanına devret ([spec](../../agents/A7-infaz/spec.md)). Oyun: $ARGUMENTS

**İnşa eden infaz etmez:** bu komut aynı oturumda oyunu üreten bağlamla çalışmaz; `a7-infaz` ayrı bağlamda koşar. Eşikler yalnız [ops/esikler.md](../../ops/esikler.md) ve `ops/esikler.json`'dan okunur; hiçbir yere sayı kopyalanmaz, yumuşatılmaz.

1. **Girdiyi bul.** İkinci argüman yoksa `games/<oyun>/test/` altındaki en yeni `*.test.json`'u al. Dosya yoksa dur: "test sonucu yok; önce `/test-paketi <oyun>`" de ve `kapı kartı` ver.
2. **Doğrula (ana oturum, alt ajandan önce):** `node tools/dogrula.mjs games/<oyun>/test/<dosya>.test.json`. Hata varsa dur ve hatayı göster. `plan.olculecek` testten **önce** yazılmamışsa (`plan.yazildi` ölçüm tarihinden sonra ya da boş) raporun başına uyarı koyulur; kararı yine betik verir, ama bu uyarı Nazım'a gösterilir.
3. **Alt ajanı çalıştır** (Agent aracı, `subagent_type: a7-infaz`). Brife: oyun, `.test.json` yolu, `nokta`, bu oyunun önceki karar raporları (DÜZELT hakkı kontrolü için), `DECISIONS.md` ilgili satırlar. Ajan `node tools/karar.mjs <dosya> --json` çıktısını raporun deterministik bölümlerine aktarır; **LLM yalnız "Yorum / bağlam" yazar.**
4. **Dönüşte doğrula (ana oturum, bağımsız):**
   - `node tools/karar.mjs games/<oyun>/test/<dosya>.test.json --json` yeniden koş; raporun tablo ve öneri satırları bu çıktıyla birebir aynı olmalı. Farklıysa raporu geçersiz say ve alt ajanı farkla yeniden çalıştır.
   - `ls games/<oyun>/test/karar-raporu-<YYYY-AA-GG>.md` var; [karar-raporu şemasındaki](../../schemas/karar-raporu.v1.json) bölümler eksiksiz; "veri yok" metrikler "doğrulanamadı, insan kararı" diye geçiyor.
   - Rapor `nokta: M6-Web` ise sonuç **Unity Port Kapısı sinyali** (sinyal var / yok / doğrulanamadı) olarak sunulmuş, BÜYÜT/DÜZELT/ÖLDÜR kararı olarak değil.
5. **Göster:** raporun öneri satırı, kırmızı metrikler, yorum bölümü ve **nihai karar M7 (ya da Unity Port Kapısı) kapı kartı**. Bu bir ÖNERİDİR; nihai karar Nazım'ındır. `DECISIONS.md`'ye satır **taslak** olarak raporun içinde durur; onay işaretini insan koyar.
6. **ÖLDÜR yönlüyse:** `ops/kill-log.md` kayıt taslağı raporun içinde hazırdır; defteri kapanış ritüelinde Nazım'ın kararından **sonra** işle. Kullanıcı oyuna âşık olma belirtisi gösterirse bunu açıkça söyle. **DÜZELT yönlüyse** bu oyunun tek DÜZELT hakkını kullanıp kullanmadığını söyle.
7. Kapanış ritüeli (CLAUDE.md): `ops/hat-durumu.json` + `node tools/pano.mjs`; CONTEXT/ACTIONS güncelle. Değişen dosyaları listele, commit mesajı öner.
