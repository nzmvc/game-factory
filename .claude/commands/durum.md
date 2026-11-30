---
description: Fabrika durum raporu + tutarlılık denetimi (A9 Doküman)
---

A9 Doküman ajanı olarak (agents/A9-dokuman/spec.md) durum koşusu yap:

1. Panoyu tazele: `node tools/pano.mjs` (önce `--kontrol`; veri hatası varsa raporla, düzeltmeyi uydurma).
   Sonra ops/hat-panosu.md, CONTEXT.md, ACTIONS.md ve aktif oyunların durum kartlarını oku.
2. Tek ekranlık durum raporu ver, şu sırayla:
   - **Bekleyen insan kapıları** — en uzun bekleyenden başla: oyun, kapı, kaç gün, ön koşul.
   - Her oyunun hat üzerindeki yeri ve sıradaki adımı (panodan; kendin yeniden türetme).
   - Geciken / bloke işler (ACTIONS).
   - Geri besleme defteri: oyun başına `yeni` satır sayısı; ayıklama bekleyen var mı.
3. Tutarlılık denetimi: hat verisi ile CONTEXT / durum kartları / oyun repolarının CONTEXT'i çelişiyor mu,
   hat verisinde kaydı olan oyunun aşama durumu panodan başka bir dosyada tekrarlanmış mı (kaydı olmayan
   oyun bu denetimin dışındadır), "son güncelleme" tarihleri bayat mı,
   kırık/mutlak link var mı, ✅ işler ACTIONS'ta birikmiş mi?
4. Mekanik düzeltmeleri (tarih, link, biten işleri temizleme) uygula; **anlamsal**
   çelişkileri (hangi doküman doğru?) düzeltme — raporla ve insana sor.
5. Değişiklik yaptıysan dosyaları listele + commit mesajı öner.
