---
description: M4 görsel paketi — ekran akışı, ekran tasarımı, juice rehberi ve görsel üretim promptları (A4 Görsel). Stil onayı Nazım'ındır.
argument-hint: <oyun>
---

Görsel paketi `a4-gorsel` alt ajanına devret ([spec](../../agents/A4-gorsel/spec.md)). Oyun: $ARGUMENTS

Ana oturum yalnız ön koşulu denetler, alt ajanı çalıştırır, kabul denetimini koşar ve kapı kartını gösterir.

1. **Ön koşul (sağlanmıyorsa dur, kapı kartı ver):** `games/<oyun>/gdd.md` var ve `DECISIONS.md`'de bu oyun için "GDD onayı" satırı var (Grep). Onay yoksa M4 başlamaz; GDD onayı (M3) kartını göster.
2. **Alt ajanı çalıştırır** (Agent aracı, `subagent_type: a4-gorsel`). Brife: oyun adı, GDD ve brief yolları (kanca), varsa `reviews/` linkleri. Web önde kapsamı: kahraman an ekranları ve juice önce.
3. **Dönüşte doğrula** (alt ajanın Bash'i yok; denetimi sen koş):
   - `ls games/<oyun>/gorsel/`: ekran akışı, ekran tasarımı, juice rehberi, `ekran-promptlari.md`, `asset-promptlari.md` var.
   - `grep -n '<.*>' games/<oyun>/gorsel/*.md`: kalan yer tutucu yalnız "M6-Web sinyali sonrası" etiketli kapsamda olabilir.
   - `grep -rin 'store\|mağaza görseli' games/<oyun>/gorsel/`: "M8'e ertelendi" dışında bir şey söylememeli.
   - Asset listesi kalem sayısı spec'teki aralığı aşıyorsa kapsam alarmı raporda mı.
4. **Göster:** stil kuralları + asset listesi özeti, paused kare denetimi sonucu + **Stil onayı (M4) kapı kartı**. Stil onayını "verildi" diye işleme.
5. Kapanış ritüeli (CLAUDE.md): kapı/sıradaki adım değiştiyse `ops/hat-durumu.json` + `node tools/pano.mjs`; CONTEXT/ACTIONS güncelle. Değişen dosyaları listele, commit mesajı öner.

Sonraki adım: onay → oyun reposunda A5 kahraman an prototipine başlar (M5-Web; prompt: [web-prototip-promptu.md](../../agents/A5-kod/web-prototip-promptu.md)) · düzeltme → `/gorsel <oyun>` (tek tur).
