---
description: M8 ASO ve yayın paketi — TR + EN store metni, keyword seti, görsel konseptleri, release checklist (A8 ASO). Yayını Nazım başlatır.
argument-hint: <oyun>
---

Yayın paketini `a8-aso` alt ajanına devret ([spec](../../agents/A8-aso/spec.md)). Oyun: $ARGUMENTS

Ana oturum yalnız ön koşulu denetler, alt ajanı çalıştırır, kabul denetimini koşar ve kapı kartını gösterir. **Yayına giden hiçbir adımı başlatma; store console'da işlem yok.**

1. **Ön koşul (sağlanmıyorsa dur, kapı kartı ver):** `DECISIONS.md`'de bu oyun için M7 **BÜYÜT** kararı var (Grep) ve `games/<oyun>/test/karar-raporu-*.md` mevcut. Yoksa M8 çalışmaz.
   Tam ortaklık anlaşması (gelir/gider/IP) ajanın doğrulayamayacağı bir koşuldur: kartta Nazım'a bırak.
2. **Alt ajanı çalıştır** (Agent aracı, `subagent_type: a8-aso`). Brife: oyun, karar raporu linki, `kanca` ve `hedef_pazar`, test klasöründeki kreatif öğrenimleri, varsa `reviews/` (A14–A16).
3. **Dönüşte doğrula** (alt ajanın Bash'i yok; denetimi sen koş):
   - `ls games/<oyun>/aso/`: `store-metni-tr.md`, `store-metni-en.md`, `keywords.md`, `gorsel-konseptleri.md`, `release-checklist.md` var.
   - `grep -c '\[x\]' games/<oyun>/aso/release-checklist.md` ile işaretli satır sayısını raporla; teknik, hesap ve yayın onayı satırları işaretsiz olmalı.
   - `grep -rin 'yayınlandı\|yayında' games/<oyun>/aso/`: hiçbir dosya yayını tamamlanmış göstermemeli.
   - Keyword'lerde kaynak URL + erişim tarihi var; kaynaksız olan "doğrulanamadı".
4. **Göster:** paket özeti, açık (insan işi) checklist satırlarının listesi + **Yayın onayı (M8) kapı kartı**. Rapor "paket hazır; yayın onayı bekleniyor" der.
5. Kapanış ritüeli (CLAUDE.md): kapı değiştiyse `ops/hat-durumu.json` + `node tools/pano.mjs`; CONTEXT/ACTIONS güncelle. Değişen dosyaları listele, commit mesajı öner.

Sonraki adım: onay → yayını Nazım store console'dan başlatır · ret → eksik satırlar ve düzeltme listesi.
