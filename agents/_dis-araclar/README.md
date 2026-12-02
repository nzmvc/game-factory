# Dış Araç Talimatları — Manus · ChatGPT · Claude Desktop

**Son güncelleme:** 2026-12-02 · İlgili kural: [AGENTS.md](../../AGENTS.md) §4 "Dış oturum kuralı"

Faz 1–2'de ajanlar Claude Code alt ajanları olarak çalışır ([agents/README.md](../README.md)); fabrika dışındaki araçlar yalnız taslak ve araştırma
yardımcısıdır. Bu klasör, o araçlarda oturum açarken kullanılacak **yapıştırılmaya hazır talimatların ve araca özgü yönergelerin tek kaynağıdır**.
Araç ve yığın adları (görsel üretim aracı, otonom görev aracı, sayfa çıkarım aracı) **yalnız bu klasörde** geçer; spec'ler ve komutlar nötr dille
("görsel üretim aracı", "web prototip") yazılır.

## Araç → görev eşlemesi

| Araç | Dosya | Uygun işler | İşleten |
|---|---|---|---|
| Claude Desktop (Proje) | [claude-desktop.md](claude-desktop.md) | A1 Producer şapkası: seçim, GDD, görsel, karar paketi taslağı sohbetleri; repo erişimli ana sohbet oturumu | Nazım |
| ChatGPT (Proje / Custom GPT) | [chatgpt.md](chatgpt.md) | Taslak atölyesi: GDD eskizi, kreatif brief, ASO metni, rakip özeti | Nazım |
| Manus (otonom görev ajanı) | [manus.md](manus.md) | Web araştırması: M1 radar taraması, rakip kreatif analizi, kısıt doğrulama | Nazım başlatır; çıktı Claude Code'da denetlenir |
| Sayfa çıkarım aracı olan oturumlar | [webpage-extract-protocol.md](webpage-extract-protocol.md) | A2 radar için sayfa çıkarımı yönergesi (Claude Code alt ajanı bunu kullanmaz; o WebSearch / WebFetch ile çalışır) | Nazım |

## Ortak değişmez kurallar

1. **Dış çıktı doğrudan repoya girmez.** Önce fabrika terminolojisine ve şemalara
   uygunluk denetlenir (M/A katmanları, şema alanları); denetim A9 / Claude Code
   oturumunda yapılır. Gerekçe: [MEMORY.md](../../MEMORY.md) "Machine 0 çakışması" dersi.
2. **Eşik kopyası yok; oturuma yapıştırılır.** Dış araçlar repo linkini izleyemediği için her oturumun başında
   [ops/esikler.md](../../ops/esikler.md) içeriği oturuma yapıştırılır (ya da proje dosyası olarak yüklenir ve tazelenir). Talimat blokları eşik sayısı
   taşımaz; yapıştırılmadıysa araç sayı yazmaz, "eşik bilgisi yok" der. Böylece `esikler.md` değiştiğinde bu klasörde güncellenecek bir kopya kalmaz
   ([ADR-0003](../../docs/decisions/ADR-0003-dogruluk-hiyerarsisi.md), [ADR-0010](../../docs/decisions/ADR-0010-makinece-okunur-esik-ve-sozlesme.md)).
3. **Karar ve para bu araçlarda yaşamaz.** Hiçbir dış oturum kampanya başlatamaz,
   hesap açamaz, harcama yapamaz, insan kapısını "geçildi" sayamaz.
4. **Tek insan Nazım'dır.** Dış araçlar hazırlık yapar; imza, onay ve bütçe Nazım'ındır ([ADR-0012](../../docs/decisions/ADR-0012-tek-insan-ajan-operator.md)).

## Bakım

- `agents/A1-producer/instruction.md` (eski Claude Projesi talimatı) 2026-07-14'te
  güncellenerek [claude-desktop.md](claude-desktop.md)'ye taşındı; eski dosya işaretçi olarak durur.
- A2 sayfa çıkarımı protokolü 2026-12-02'de `agents/A2-radar/`'dan bu klasöre taşındı; eski yol işaretçidir.
- Talimat metni değişikliği standart değişikliği değildir (ADR gerekmez); ancak değişmez kural
  bölümüne dokunan her düzenleme [GAME_FACTORY.md](../../GAME_FACTORY.md) §4 ile senkron olmak zorundadır.
