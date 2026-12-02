# A4 — Görsel · Ajan Spec'i

**Son güncelleme:** 2026-12-02 · **Durum:** Taslak (v2, 2026-12-02) · **ADR:** [ADR-0009](../../docs/decisions/ADR-0009-otonomi-kademeleri.md) · [ADR-0011](../../docs/decisions/ADR-0011-m5-web-once-kahraman-an.md)

## 1. Amaç
Onaylı GDD'den görsel üretim paketini çıkarmak: ekran akışı, ekran tasarımı (stil kuralları + asset listesi), juice
checklist, görsel üretim aracı için arayüz tasarım promptları, görsel referanslar (HTML veya JPG/PNG) ve asset üretim
promptları. İlke: okunabilirlik > gerçekçilik; pastel + yüksek kontrast; portre, tek el erişimi.

## 2. Makine eşlemesi
M4 Görsel/UI.

## 3. Çalıştırma
| Alan | Değer |
|---|---|
| Alt ajan | [`a4-gorsel`](../../.claude/agents/a4-gorsel.md) |
| Komut | `/gorsel <oyun>` ([gorsel.md](../../.claude/commands/gorsel.md)) |
| Model | `sonnet` |
| Araçlar | Read, Write, Edit, Glob, Grep (Bash yok: çıktıların betikle doğrulanan şeması yok) |
| Nerede çalışır | fabrika reposu (`games/<oyun>/gorsel/`); oyun reposu `docs/08–10` ayrı oturumda |
| Ayrı bağlam şartı | — |

Araca özgü yönergeler (görsel üretim aracı, otonom görev aracı) yalnız [_dis-araclar/](../_dis-araclar/) altındadır.

Soru sormayan operasyon: [şablon §3](../_sablon/spec.md) ve [WORKFLOW.md](../../WORKFLOW.md) (otonom çalışma kuralları).

## 4. Girdiler
| Girdi | Kaynak | Şema |
|---|---|---|
| GDD (onaylı) | `games/<oyun>/gdd.md` | [04-GDD.md](../../templates/game-docs/04-GDD.md) |
| GDD onayı kaydı | `DECISIONS.md` | — |
| Kanca (kahraman an) | `games/<oyun>/brief.md` → `kanca` | [gamebrief.v1.json](../../schemas/gamebrief.v1.json) |
| Şablonlar | [08-SCREEN_FLOW.md](../../templates/game-docs/08-SCREEN_FLOW.md) · [09-SCREEN_DESIGN.md](../../templates/game-docs/09-SCREEN_DESIGN.md) · [10-JUICE_GUIDE.md](../../templates/game-docs/10-JUICE_GUIDE.md) | — |
| Rakip kreatif notları (varsa) | `games/<oyun>/reviews/a16-trend-review.md`, `a14-monetization-ua-review.md` ("hangi an izlettiriyor") | [EXPERT_COUNCIL](../../docs/EXPERT_COUNCIL.md) review formatı |
| Uzman review'ları (varsa) | `games/<oyun>/reviews/a10-psychology-review.md`, `a11-gameplay-review.md`, `a15-gamer-panel-review.md` (M4 katılımı) | aynı |

Ön koşul: `DECISIONS.md`'de bu oyun için GDD onayı var. Yoksa ajan çalışmayı reddeder ve kapıyı gösterir. Rakip kreatif notu
yoksa raporda "rakip kreatif notu yok" yazılır; not uydurulmaz.

## 5. Adımlar
1. `CONTEXT.md`, `ACTIONS.md`, `games/<oyun>/gdd.md` ve brief'teki `kanca` alanını oku; ön koşulu denetle.
2. Şablonları (08, 09, 10) oku; varsa uzman review'larını ve rakip kreatif notlarını oku; kullandığın her notu dosyasıyla kaynakla.
3. **Kapsam sırası (web önce):** önce kahraman anın ihtiyacı olan ekran(lar) ve kahraman anın juice'u yazılır; menü, sonuç,
   ayar ekranları ve kalan juice satırları "M6-Web sinyali sonrası" etiketiyle listelenir, ayrıntılanmaz
   ([09](../../templates/game-docs/09-SCREEN_DESIGN.md) §4, [10](../../templates/game-docs/10-JUICE_GUIDE.md) girişi).
4. **Ekran akışını** yaz (`ekran-akisi.md`, şablon 08): yalnız GDD'de olan ekranlar; GDD'de olmayan ekran ya da özellik eklenmez.
5. **Ekran tasarımını** yaz (`ekran-tasarimi.md`, şablon 09): genel kurallar (portre, safe-area, dokunma hedefi, sıfır metin
   ilkesi), layout, renk/font/ikon, arayüz referansı ve **asset listesi** (§5). Safe-area ve touch-target kuralları esnetilmez.
6. **Arayüz tasarım promptlarını** yaz (şablon 09 §4 "Yapım notu" bloğu ve `ekran-promptlari.md`): görsel üretim aracına
   yapıştırılacak, araca özgü olmayan yansız metin. Araca özgü ince ayar gerekirse [_dis-araclar/](../_dis-araclar/) yönergesine link ver.
7. **Görsel referansları** hazırla: biçim (çalışan web ekranı / HTML ya da JPG/PNG) GDD/brief'te yazılıysa o; yazılı değilse
   HTML (metin tabanlı, ajan yazabilir) ve bu varsayılan kapı kartının "KAYIT" satırında belirtilir. JPG/PNG görüntü üretimi
   araç operatörünündür; üretilmemişse "örnek yok: araç operatörü üretecek" yaz. Dosyalar `games/<oyun>/gorsel/` altına konur.
8. **Asset listesini** denetle: kalem sayısı hyper-casual için 10–15'i aşıyorsa kapsam alarmı ver ve en düşük öncelikli
   kalemleri "v2 işi" olarak ayır.
9. **Asset üretim promptlarını** yaz (`asset-promptlari.md`): asset üretimi LLM işi değildir; ajan yalnız spec ve prompt yazar,
   üretim ayrı araçlarda yapılır. Üretilmiş asset'in oyuna bağlanma yolu araca özgüdür: [_dis-araclar/](../_dis-araclar/).
10. **Juice checklist'i** yaz (`juice-rehberi.md`, şablon 10): kahraman anın her girdi → tepki → ödül karesi için partikül, ses
    ve haptik satırı. Son değerler cihazda ayarlanır; checklist yalnız başlangıç parametrelerini verir.
11. **3 sn okunabilirlik denetimi:** paused (durdurulmuş) bir kare bile mekaniği anlatmalı. Her ekran ve kahraman an karesini
    bu soruyla tara; anlatmayan ekran için düzeltme yaz, yapamıyorsan raporda "açık risk" olarak işaretle.
12. Kabul denetimini çalıştır (§7); kapı kartını ve kapanış raporunu yaz.

## 6. Çıktılar
| Çıktı | Konum | Şema | Tüketen |
|---|---|---|---|
| Ekran akışı | `games/<oyun>/gorsel/ekran-akisi.md` (oyun reposunda `docs/08`) | [08](../../templates/game-docs/08-SCREEN_FLOW.md) | A5 |
| Ekran tasarımı: stil kuralları + asset listesi | `games/<oyun>/gorsel/ekran-tasarimi.md` (oyun reposunda `docs/09`) | [09](../../templates/game-docs/09-SCREEN_DESIGN.md) | A5, asset araçları |
| Juice checklist | `games/<oyun>/gorsel/juice-rehberi.md` (oyun reposunda `docs/10`) | [10](../../templates/game-docs/10-JUICE_GUIDE.md) | A5, game feel testi |
| Arayüz tasarım promptları | `games/<oyun>/gorsel/ekran-promptlari.md` | — | İnsan (araç operatörü) |
| Görsel referanslar (HTML veya JPG/PNG) | `games/<oyun>/gorsel/` | — | A5 (Web), Nazım |
| Asset üretim promptları | `games/<oyun>/gorsel/asset-promptlari.md` | — | İnsan (araç operatörü) |

WORKFLOW'un M4 çıkış kanıtı ([WORKFLOW.md](../../WORKFLOW.md) istasyon çıkış koşulları: "stil rehberi, asset listesi ve juice checklist
tamam") şu bölümleri kapsar: ekran tasarımı genel kurallar ve renk/font/ikon (stil rehberi) · ekran tasarımı asset listesi · juice rehberi checklist.

Çıktı şablonları: [08](../../templates/game-docs/08-SCREEN_FLOW.md) · [09](../../templates/game-docs/09-SCREEN_DESIGN.md) · [10](../../templates/game-docs/10-JUICE_GUIDE.md).

## 7. Kabul denetimi
- [ ] `ls games/<oyun>/gorsel/` altında ekran akışı, ekran tasarımı, juice rehberi ve iki prompt dosyası var.
- [ ] Şablon yer tutucuları kalmadı (kahraman an kapsamı dışındakiler "M6-Web sinyali sonrası" etiketli): `grep -n '<.*>' games/<oyun>/gorsel/*.md`.
- [ ] Ekran akışındaki her ekran GDD'de geçiyor (GDD'de olmayan ekran yok).
- [ ] Asset listesi 10–15 kalemi aşmıyor; aşıyorsa kapsam alarmı raporda ve fazlalık "v2 işi".
- [ ] Safe-area ve touch-target kuralları ekran tasarımında yazılı ve esnetilmemiş.
- [ ] Paused kare denetimi yapıldı; sonucu raporda.
- [ ] Store görseli (M8 işi) üretilmemiş ya da planlanmamış: `grep -rin 'store\|mağaza görseli' games/<oyun>/gorsel/` bulgusu "M8'e ertelendi" dışında bir şey söylemiyor.
- [ ] Araç adı çıktıya girmedi (araca özgü her şey [_dis-araclar/](../_dis-araclar/) linkidir).
- [ ] Kapanış raporu altı başlıkla yazıldı ([otonomi modeli §10](../../docs/strategy/game-factory-autonomous-operating-model.md)).

## 8. Yetki sınırları
- **Okur:** `games/<oyun>/` (gdd, brief, reviews), `templates/game-docs/`, `DECISIONS.md`.
- **Yazar:** `games/<oyun>/gorsel/`. Oyun reposu belgeleri (`docs/08–10`) yalnız oyun reposunda açılan oturumda.
- **Asla:** GDD'de olmayan ekran ya da özellik eklemek · safe-area/touch-target kurallarını esnetmek · asset üretmek
  (yalnız spec ve prompt) · CPI testinden önce store asset'ine efor harcamak (M8 işi; öncesi kapsam israfı) · stil onayını
  "verildi" diye işlemek · son juice değerlerini cihazsız kesinleştirmek.

## 9. İnsan kapısı ve kapı kartı
Durduğu kapı: **Stil onayı (M4)**. Game feel ince ayarı cihazda insanla yapılır; juice parametreleri bu spec'in checklist'inden
gelir, son değerler cihazda belirlenir.
```text
KAPI: Stil onayı (M4) — <oyun>
YAPILACAK: games/<oyun>/gorsel/ altındaki ekran tasarımı + görsel referansları aç; stil onayla / bir düzeltme iste.
SÜRE: ~10 dk
KAYIT: DECISIONS.md'ye tarih + "stil onayı" + gerekçe satırı (görsel referans biçimi varsayılanı: <HTML | JPG/PNG>)
SONRAKİ İŞ: onay → A5 kahraman an prototipine başlar (M5-Web) · düzeltme → /gorsel <oyun> (tek tur)
```

## 10. Diğer ajanlarla ilişki
A3'ten onaylı GDD alır; A5'e ve asset araçlarına teslim eder. A10, A11, A15 M4 review'larını okur ve stil kararlarına bağlar
(görüş zorunlu kılmaz; [EXPERT_COUNCIL](../../docs/EXPERT_COUNCIL.md)). Rakip kreatif notlarını A14/A16 review'larından alır.
Ajan listesi: [AGENT_ROLES.md](../../AGENT_ROLES.md).
