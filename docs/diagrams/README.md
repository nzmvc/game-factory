# Çerçeve paftaları

**Son güncelleme:** 2026-11-30

GameFactory'yi bir oyun yapma çerçevesi olarak anlatan çizim seti: bir özet, beş detay paftası.
Notlar, okuma anahtarı, açık/koyu tema ve "çerçeve kiti" tablosu tek sayfalık kaynakta durur:
[GameFactory — Oyun Yapma Çerçevesi](https://claude.ai/artifact/KUuVpK5aFoPGHbVFbof8A5) (claude.ai artifact; özel, paylaşım Nazım'da).
Buradaki SVG'ler o sayfadan açık temayla üretilmiş kopyalardır. Elle düzenleme; sayfayı güncelle, yeniden üret.

| Dosya | Ne gösterir |
|---|---|
| [gamefactory-1-ozet.svg](gamefactory-1-ozet.svg) | Özet: fabrika ve oyun reposu, aralarındaki iki yönlü akış, M1–M8 hattı ve insan kapıları |
| [gamefactory-2-hat.svg](gamefactory-2-hat.svg) | Hat detayı: 11 istasyon, ajan, yazılan dosya, kapı ve [eşik](../../ops/esikler.md); ÖLDÜR / DÜZELT döngüleri |
| [gamefactory-3-iki-repo.svg](gamefactory-3-iki-repo.svg) | İki repo: hangi dosyayı kim yazar, şablon kopyası, oyundan fabrikaya açılan yol |
| [gamefactory-4a-web-once.svg](gamefactory-4a-web-once.svg) | Web önde, Unity izler: bir değişikliğin altı adımı ve Unity borcu ([ADR-0007](../decisions/ADR-0007-web-unity-eszamanlilik.md), pilot) |
| [gamefactory-4b-sasi-sozlesmesi.svg](gamefactory-4b-sasi-sozlesmesi.svg) | Şasi sözleşmesi: mekanik modülü ⇄ EventBus ⇄ şasi; yasak doğrudan yol |
| [gamefactory-5-geri-besleme.svg](gamefactory-5-geri-besleme.svg) | Geri besleme döngüsü: süzgeç, defter, ayıklama, türe göre terfi ([ADR-0008](../decisions/ADR-0008-geri-besleme-ve-hat-panosu.md)) |
| [gamefactory-6-pano.svg](gamefactory-6-pano.svg) | Hat panosu: veri akışı ve oyun × istasyon tahtası |

- P5'teki sayılar ve P6'daki tahta 2026-11-30 anlık görüntüsüdür. Güncel durum için [hat panosu](../../ops/hat-panosu.md).
- Çelişki olursa kaynak dosya kazanır: [ops/esikler.md](../../ops/esikler.md) > GAME_FACTORY.md > WORKFLOW.md / AGENTS.md.
- Eski `game-factory-pipeline.mmd/.svg` kaldırıldı. M5/M6'nın web ve Unity turlarına ayrılmasından önceki hattı gösteriyordu.
