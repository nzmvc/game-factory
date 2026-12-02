# ADR-0012 — Tek insan + ajan operatör modeli

**Tarih:** 2026-12-02 · **Durum:** Taslak (yön: Nazım'ın 2026-12-02 seçenekli oturum yanıtı, "boş: ajan hazırlar, ben imzalarım"; ayrıntı onay bekliyor) · **Karar sahibi:** Nazım

## Bağlam
Belgeler iki kişilik ekibi varsayıyordu: Nazım ve "Analist" ([DECISIONS](../../DECISIONS.md), 2026-07-12 satırı). Fabrika yapısının incelemesinde:
- **Dört istasyonun operatörü fiilen yoktu.** M1 (radar), M6 (test), M7 (infaz) ve M8 (yayın) belgelerde "Analist"e bağlıydı. Role atanmış işler [ACTIONS](../../ACTIONS.md)'ta Temmuz'dan beri açık.
- **"İnşa eden infaz etmez" kuralı iki insan varsayıyordu.** Tek insanla kural ya boş kalır ya da sessizce çiğnenir.
- Rol adı yirmi canlı dosyada geçiyordu; yeni bir oturum bu role iş bırakabiliyordu.

## Seçenekler
1. Rol kalır, kişi beklenir. — Eksi: dört istasyon sahipsiz kalır.
2. Rolün işlerini Nazım elle üstlenir. — Eksi: insan kuyruğu büyür; inşa eden ile infaz eden aynı kişi olur.
3. **Rol boşaltılır: ajan hazırlar, Nazım imzalar.** — Artı: işin sahibi bellidir; imza tek yerdedir. Eksi: ayrılığı sağlayan artık ikinci bir insan değil, süreçtir.

## Karar
**Seçenek 3.** Fabrikada tek insan vardır: Nazım. "Analist" rolü canlı belgelerden kalkar.
- M1, M6, M7 ve M8'i ajan hazırlar, Nazım onaylar. Yazım: "Çalıştıran: ajan · Onaylayan: Nazım".
- "İnşa eden infaz etmez" kuralı süreçle karşılanır: karşılaştırmayı betik yapar ([ADR-0010](ADR-0010-makinece-okunur-esik-ve-sozlesme.md)); infaz raporunu inşa oturumundan ayrı bağlamda çalışan `a7-infaz` alt ajanı yazar; nihai karar Nazım'ındır.
- Devredilemez insan görevleri aynı kalır: his testi, yeşil ışık, bütçe ve kanal, nihai infaz kararı, yayın onayı.

## Gerekçe
- Sahipsiz iş yok kuralı ([ACTIONS](../../ACTIONS.md): "her satırın tek sorumlusu vardır").
- "Para tek imzada" ([HUMAN_ROLES](../../HUMAN_ROLES.md)) ve değişmez kural 4: tek insanla imza zaten tek yerdedir; ajan harcama ya da yayın başlatmaz.
- Tek insanın kendi oyununa bağlanma riski (değişmez kural 6) ikinci bir gözle değil, önceden yazılmış kayıtla karşılanır: GameBrief'teki öldürme koşulu, test planındaki tahmin ve karar kuralı, panodaki override sayacı.

## Sonuçlar
- **Değişen belgeler:** [HUMAN_ROLES](../../HUMAN_ROLES.md), `ops/roller.md`, [AGENT_ROLES](../../AGENT_ROLES.md), [WORKFLOW](../../WORKFLOW.md) haftalık ritim, ajan spec'leri, CLAUDE.md yetki matrisi.
- **Eski kayıtlar:** 2026-07-12 tarihli "2 kişilik ekip, RACI" kararı tarihî kayıt olarak durur; bu ADR onu daraltır. [docs/strategy/](../strategy/) altındaki belgeler değiştirilmedi.
- **Eski iş satırları:** ACTIONS'ta 2026-12-02'den önce açılmış satırlardaki "Analist" sorumlusu "ajan hazırlar, Nazım onaylar" diye okunur. İki insan arasındaki mutabakata bağlı satırların kapatılması Nazım'ın kararıdır.
- **Bilinen sınır:** ayrı bağlam, ayrı insan değildir. İnfaz raporunu yazan ajan ile oyunu yazan ajan aynı modeldir; karşı önlem, rapordaki sayıların betikten gelmesi ve ajanın yalnız yorum bölümünü yazmasıdır.
- **Geri alma:** ucuz. İkinci bir insan katılırsa rol yeni bir ADR ile geri açılır.
