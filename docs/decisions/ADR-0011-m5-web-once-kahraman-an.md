# ADR-0011 — M5-Web çıkışı: önce kahraman an

**Tarih:** 2026-12-02 · **Durum:** Taslak (yön: Nazım'ın 2026-12-02 seçenekli oturum yanıtı, "önce kahraman an"; ayrıntı onay bekliyor) · **Karar sahibi:** Nazım

## Bağlam
Fabrika yapısının incelemesinde üç bulgu:
- **M5-Web'in çıkış ölçütü yazılı değildi.** Süreç belgesi istasyonu "web prototip" diye tanımlıyordu. Tam döngü (ekonomi, ilerleme, içerik) yazıldıktan sonra test edilirse, pazar sinyali en pahalı noktada alınır. A6 spec'inin altın kuralı ise "oyunu değil, önce reklamı test et" diyordu.
- **Test planı şablonu sonucu önceden bağlamıyordu.** Tahmin, kontrol kreatifi, örneklem alt sınırı ve karşılaştırılacak değerin nasıl türetileceği yoktu; bütçe, kanal ve ülke için sabit varsayılanlar vardı.
- **Şablonlar Unity-önce düzenindeydi.** Web prototip ve web ↔ Unity parite belgeleri için şablon yoktu ([ADR-0007](ADR-0007-web-unity-eszamanlilik.md) pilotu oyun reposunda kalmıştı).

## Seçenekler
1. Olduğu gibi: tam döngü yazılır, sonra test edilir. — Eksi: ölen fikrin maliyeti en yüksek noktada ödenir.
2. **M5-Web'in çıkışı kahraman an olur; test onunla yapılır.** — Artı: istasyonlar ve pano değişmez; fikir ucuzken sınanır. Eksi: test edilen şey oyun değil, kancadır; elde tutma (D1) bu noktada ölçülmez.
3. Hatta yeni bir "ön test" istasyonu eklenir. — Eksi: `hat` dizisi, pano ve bütün belgeler değişir; aynı sonucu 2 daha ucuza verir.

## Karar
**Seçenek 2.** M5-Web'in çıkışı tam döngü değildir: his onaylı kahraman an + 15 sn oynanış kaydı (efor tavanı: [ops/esikler.md](../../ops/esikler.md)). Kreatif testi (M6-Web) bu kayıtla yapılır. Döngünün kalanı (ekonomi, ilerleme, içerik) yalnız M6-Web sinyali geçerse yazılır; o noktadan sonra "web önde, Unity izler" (ADR-0007).

- **Kahraman an** = GameBrief `kanca` alanında yazılı, reklamın ilk 3 saniyesinde görünen an.
- **Test planı testten önce yazılır:** tahmin, ölçülecek metrikler, karar değeri, örneklem alt sınırı, kontrol kreatifi. Bütçe, kanal ve ülke için varsayılan yoktur; her testte Nazım onaylar.
- İstasyon id'leri ve adları değişmez. Unity port kapısı ve sonrası aynı kalır.

## Gerekçe
- Değişmez kural 3 (pazar-öncelikli seçim) üretime de uzanır: pazar sinyali, üretimin en ucuz noktasında alınır.
- Değişmez kural 6 (eşikler tartışılmaz; oyuna âşık olmak bir numaralı ölüm nedenidir): tahmin ve öldürme koşulu testten önce yazılınca sonuç sonradan yorumlanamaz.
- Kaynak pratik: kural bir oyunda Nazım'ın 2026-11-25 kararıyla uygulandı (ACTIONS F-115); bu ADR onu fabrika standardına taşır.

## Sonuçlar
- **Değişen belgeler:** [WORKFLOW](../../WORKFLOW.md) (akış, matris, çıkış koşulları), [GAME_FACTORY](../../GAME_FACTORY.md) §3, A5 ve A6 spec'leri, `templates/game-docs/00-DEVFLOW.md` ve `12-CPI_TEST_PLAN.md`.
- **Yeni şablonlar:** `templates/game-docs/16-WEB_PROTOTYPE.md`, `17-WEB_UNITY_PARITE.md`; `templates/game-repo-CLAUDE.md`'ye "Web önde, Unity izler" ve "Kapsam kilidi" bölümleri.
- **Sözleşme:** GameBrief'e `kanca`, `tahmin`, `oldurme_kosulu`, `hedef_pazar` alanları girer; test planı ve sonucu `schemas/test-sonucu.v1.json`'a uyar ([ADR-0010](ADR-0010-makinece-okunur-esik-ve-sozlesme.md)).
- **Mevcut oyunlar:** hat verisindeki kayıtlar bu ADR ile değiştirilmedi. Açık kapısı olan oyuna kuralın nasıl uygulanacağı o kapıda kararlaştırılır.
- **Bilinen sınır:** kahraman an testi kancayı ölçer, oyunu değil. Elde tutma ve gelir M6-Unity ve M7'de ölçülür; eşikleri aynıdır.
- **Geri alma:** ucuz. Belgeler eski tarife döner; yazılmış kayıt ve test verisi geçerli kalır.
