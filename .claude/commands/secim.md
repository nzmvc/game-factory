---
description: M2 Seçim Kapısı hazırlığı — cetvel + GameBrief taslağı + karar paketi (A1 Producer). Yeşil ışık Nazım'ındır.
argument-hint: <aday-kart-id | fikir> [oyun-adi]
---

M2 hazırlığını `a1-producer` alt ajanına devret ([spec](../../agents/A1-producer/spec.md)). Girdi: $ARGUMENTS

Ana oturum yalnız girdiyi toplar, alt ajanı çalıştırır, betik denetimini koşar ve kapı kartını gösterir; paketi kendin yazma.

1. **Girdiyi çöz.** İlk argüman `R-YYYY-AA-GG-NN` biçimindeyse kartı `radar/taramalar/` altında ara (Grep) ve `yaml` bloğunu al; bulunamazsa dur ve "kart bulunamadı" raporla.
   Değilse metin bir **insan fikridir**: aynı kart biçimine (`origin: insan`) çevrilir, [şemaya](../../schemas/aday-karti.v1.schema.json) uymayan alan "doğrulanamadı" yazılır. Yan kapı yok.
2. **Oyun adı:** ikinci argüman yoksa kartın `mekanik_adi` alanından küçük harfli, tireli bir ad öner ve raporda belirt (açık soru sorma).
3. **Alt ajanı çalıştır** (Agent aracı, `subagent_type: a1-producer`). Brife şunlar girer: kart içeriği, oyun adı, `games/<oyun>/` yolu, varsa `games/<oyun>/reviews/` linkleri.
   Ajan kendi başına `node tools/karar.mjs --cetvel kriter=puan,...` ve `node tools/dogrula.mjs games/<oyun>/brief.md` koşar.
4. **Dönüşte doğrula (ana oturum, bağımsız):**
   - `node tools/dogrula.mjs games/<oyun>/brief.md` hatasız mı (completion skoru raporda).
   - Paketteki cetvel toplamı: aynı puanlarla `node tools/karar.mjs --cetvel ...` yeniden koş; paketteki tablo ve veto aynen aynı olmalı. Farklıysa paketi geçersiz say ve alt ajanı farkla yeniden çalıştır.
   - Pakette eşik, cetvel ağırlığı ya da efor tavanı sayısı kopyası var mı (yalnız `karar.mjs --cetvel` çıktısı kendi tablosunda sayı taşıyabilir; kalan metinde sayı yerine [ops/esikler.md](../../ops/esikler.md) linki olmalı); varsa düzelttir.
5. **Göster:** `games/<oyun>/m2-karar-paketi.md` özeti (skor, veto, kanca, öneri) + **Yeşil ışık (M2) kapı kartı**. Yeşil ışığı verme, "verildi" diye işleme.
6. Kapanış ritüeli (CLAUDE.md): CONTEXT/ACTIONS güncelle; hat verisinde kaydı olmayan oyun için kayıt `/new-game` ile Nazım'ın yeşil ışığından sonra açılır. Değişen dosyaları listele, commit mesajı öner.

Sonraki adım: yeşil ışık → `/new-game <oyun>` → `/gdd <oyun>` · ret → `ops/kill-log.md` M2 kaydı taslağı (paketin içinde).
