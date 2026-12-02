---
description: Fabrika durum raporu + tutarlılık denetimi (A9 Doküman, salt okunur alt ajan + ana oturum)
---

Durum koşusu yap ([A9 spec](../../agents/A9-dokuman/spec.md)). Hızlı bakış için bu komut yeterlidir; zararsız hazırlıkları da koşturan tam tur için `/bekci`.

1. **Betikler:** `node tools/pano.mjs --kontrol` (veri hatası varsa raporla, düzeltmeyi uydurma); hatasızsa `node tools/pano.mjs`.
   Sonra [ops/hat-panosu.md](../../ops/hat-panosu.md), CONTEXT.md, ACTIONS.md ve aktif oyunların durum kartlarını oku.
2. **Denetimi alt ajana ver:** `subagent_type: a9-dokuman` (salt okunur). Rapor ana oturuma döner; ajan dosya değiştirmez. Brife: "tutarlılık denetimi; üç betiği (`pano.mjs --kontrol`, `dogrula.mjs --hepsi`, `karar.mjs --kontrol`) koş, anlamsal çelişkileri raporla."
3. **Tek ekranlık durum raporu ver, şu sırayla:**
   - **Bekleyen insan kapıları** (panonun "Kapı kartları" bölümü): en uzun bekleyenden başla: oyun, kapı, kaç gün, ön koşul (kartı panodan al, yeniden yazma).
   - Her oyunun hat üzerindeki yeri ve sıradaki adımı (panodan; kendin yeniden türetme).
   - Geciken / bloke işler (ACTIONS).
   - Geri besleme defteri: oyun başına `yeni` satır sayısı; ayıklama bekleyen var mı.
4. **Tutarlılık:** hat verisi ile CONTEXT / durum kartları / oyun repolarının CONTEXT'i çelişiyor mu; hat verisinde kaydı olan oyunun aşama durumu panodan başka bir dosyada tekrarlanmış mı (kaydı olmayan oyun bu denetimin dışındadır); "son güncelleme" tarihleri bayat mı; kırık/mutlak link var mı; ✅ işler ACTIONS'ta birikmiş mi.
5. **Düzeltme ayrımı (ana oturum yapar, alt ajan değil):** mekanik düzeltmeleri (tarih, link, biten işleri temizleme) uygula; **anlamsal** çelişkileri (hangi doküman doğru?) düzeltme, raporla ve insana sor.
6. Değişiklik yaptıysan dosyaları listele + commit mesajı öner.

Sonuç sade bir bildirimdir. Kararı gereken bir kapı varsa `/bekci` kuyruğu daha kısa bir karar listesi verir.
