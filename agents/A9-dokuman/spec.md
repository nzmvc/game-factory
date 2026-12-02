# A9 — Doküman (Kütüphaneci) · Ajan Spec'i

**Son güncelleme:** 2026-12-02 · **Durum:** Taslak (v2, 2026-12-02) · **ADR:** [ADR-0003](../../docs/decisions/ADR-0003-dogruluk-hiyerarsisi.md) · [ADR-0008](../../docs/decisions/ADR-0008-geri-besleme-ve-hat-panosu.md) · [ADR-0009](../../docs/decisions/ADR-0009-otonomi-kademeleri.md)

## 1. Amaç
Reponun karar hafızası olarak kalmasını sağlamak: tutarlılık denetimi, durum dosyalarının bakımı, dış oturum çevirisi, geri besleme ayıklama hazırlığı.
İçerik üretmez, içerik **düzenler**; tutarsızlığı sessizce "düzeltmez", raporlar.

## 2. Makine eşlemesi
— (yatay hizmet; tüm aşama kapanışlarında ve hat bekçisi koşusunda çalışır).

## 3. Çalıştırma
| Alan | Değer |
|---|---|
| Alt ajan | [`a9-dokuman`](../../.claude/agents/a9-dokuman.md) — **salt denetim** (dosya değiştirmez) |
| Komut | `/durum` ([durum.md](../../.claude/commands/durum.md)): durum raporu + denetim · `/retro <oyun-id>` ([retro.md](../../.claude/commands/retro.md)): ayıklama hazırlığı · `/bekci` ([bekci.md](../../.claude/commands/bekci.md)): bekçi koşusunda denetim adımı |
| Model | `sonnet` |
| Araçlar | Read, Glob, Grep, Bash (Bash yalnız okuma ve denetim betikleri için; yazma aracı yok) |
| Nerede çalışır | fabrika reposu (oyun repolarının `CONTEXT.md` dosyaları yalnız okunur) |
| Ayrı bağlam şartı | — (denetim ayrı bağlamda koşabilir; bulgu raporu ana oturuma döner) |

**İş bölümü.** Denetim alt ajandadır ve dosya yazmaz. Mekanik düzeltmeleri (tarih, link, biten işleri temizleme), durum bakımını, dış oturum çevirisini ve
ayıklama kararının deftere işlenmesini **ana oturum** (komutun ritüeli) yapar; ana oturum bunları alt ajanın bulgu listesinden alır. Anlamsal
çelişkide ana oturum da düzeltmez, Nazım'a seçenek sunar.

Soru sormayan operasyon: [şablon §3](../_sablon/spec.md) ve [WORKFLOW.md](../../WORKFLOW.md) (otonom çalışma kuralları).

## 4. Girdiler
| Girdi | Kaynak | Şema |
|---|---|---|
| Tüm repo | fabrika reposu (`archive/` hariç denetim kapsamı) | — |
| Hat verisi | [ops/hat-durumu.json](../../ops/hat-durumu.json) · [ops/hat-panosu.md](../../ops/hat-panosu.md) | — |
| Geri besleme defteri | [ops/geri-besleme.md](../../ops/geri-besleme.md) (`yeni` satırlar) | — |
| Oyun durum kartları | `games/README.md`, `games/<oyun>/README.md` | — |
| Rol listesi | [ops/roller.md](../../ops/roller.md) | — |
| Dış AI dokümanları (çeviri koşusunda) | Nazım'ın verdiği dosya | — |

## 5. Adımlar

### Denetim koşusu (alt ajan, salt okunur)
1. Üç betik denetimini sırayla koş ve her birinin çıkış kodunu ve çıktısını rapora yaz; hata çıktısı bulgudur, düzeltme yapılmaz:
   - `node tools/pano.mjs --kontrol` (hat verisi şeması ve pano güncelliği)
   - `node tools/dogrula.mjs --hepsi` (brief'ler, test dosyaları, eşik dosyası şemaları)
   - `node tools/karar.mjs --kontrol` (eşik dosyası ↔ `ops/esikler.md` tabloları, yerleşik senaryolar)
2. **Linkler:** `file:///` ya da mutlak yol kullanımı (yasak); hedefi olmayan göreli linkler (`archive/` hariç).
3. **Tarihler:** "Son güncelleme" alanı olmayan ya da içeriğiyle çelişen dokümanlar.
4. **Terminoloji:** M/A katman isimlendirmesine aykırı kullanım (ADR-0002); [ops/roller.md](../../ops/roller.md)'de olmayan, kaldırılmış bir rol adının canlı dokümanda kullanımı;
   arşiv içeriğine canlı doküman gibi verilmiş referans; araç ya da yığın adının [`agents/_dis-araclar/`](../_dis-araclar/) dışındaki spec'lerde kullanımı.
5. **Tek doğruluk kaynağı (ADR-0003):** [ops/esikler.md](../../ops/esikler.md) dışında eşik değeri yazan dosya; hat verisinde kaydı olan oyunun aşama durumunun
   başka dosyada tekrarlanması (kaydı olmayan oyun bu denetimin dışındadır).
6. **Durum tutarlılığı:** `CONTEXT.md` ↔ `ACTIONS.md` ↔ `games/README.md` ↔ oyun durum kartları ↔ hat verisi arasında çelişki; ✅ işlerin `ACTIONS.md`'de birikmesi.
7. Raporu yaz (§6). Anlamsal çelişkide hangi kaynağın doğru sayılacağına **karar verme**; seçenekleri sun.

### Ayıklama hazırlığı (`/retro`, ana oturum + alt ajan bulgusu)
8. [ops/geri-besleme.md](../../ops/geri-besleme.md)'de ilgili oyunun `yeni` satırlarını listele; her satır için **kabul** (hedef dosya + büyüklük: küçük / orta / büyük)
   ya da **red** (gerekçe: oyuna özgü, yinelenen, kanıtsız, kapsam dışı) önerisi yaz; yinelenenleri birleştirmeyi öner, tek gözlemli satırı "izlenim" diye işaretle.
9. Kararı Nazım verir (seçenekli soru); işleme ana oturumun işidir (kabul → `ACTIONS.md`'ye F-işi, red → gerekçe). Oyun kapanırken `yeni` satır kalmışsa oyun kapanmış sayılmaz.

### Bakım (ana oturum)
10. **Durum bakımı:** `CONTEXT.md` / `ACTIONS.md` güncelliği; biten işlerin `MEMORY.md` / `DECISIONS.md`'ye taşınması.
11. **Dış oturum çevirisi:** dış AI çıktısı fabrika terminolojisine çevrilir; orijinal gerekçeyle `archive/`'a taşınır. Dış çıktı doğrudan repoya girmez.
12. **Şablon bakımı:** oyun repolarında biriken iyi pratiklerin `templates/`'e geri işlenmesi (ADR ile). Girdi: defterin `kabul` satırları.

## 6. Çıktılar
| Çıktı | Konum | Şema | Tüketen |
|---|---|---|---|
| Tutarlılık raporu | oturum çıktısı (bulgu başına tek satır: `dosya:satır · sorun · önerilen düzeltme`, ciddiyete göre sıralı) | — | Nazım, ana oturum |
| Betik denetim özeti | raporun başında (üç komut, çıkış kodu, çıktı) | — | `/bekci` |
| Ayıklama önerisi | oturum çıktısı (satır başına: kabul / red önerisi, hedef, büyüklük) | — | Nazım |
| Güncel CONTEXT/ACTIONS, çevrilmiş doküman | kök / ilgili klasör (ana oturum yazar) | — | tüm ajanlar |

### Çıktı şablonu
```markdown
# Tutarlılık Raporu — <YYYY-AA-GG>

## Betik denetimleri
| Komut | Çıkış kodu | Özet |
|---|---|---|
| node tools/pano.mjs --kontrol | | |
| node tools/dogrula.mjs --hepsi | | |
| node tools/karar.mjs --kontrol | | |

## Bulgular (ciddiyete göre)
- `dosya:satır · sorun · önerilen düzeltme`

## Anlamsal çelişkiler (karar Nazım'ın: seçenekler)
## Mekanik düzeltme önerileri (ana oturum uygular)
```

## 7. Kabul denetimi
- [ ] Üç betik denetimi koşuldu; çıkış kodları ve çıktı özetleri rapora girdi (koşulamayan komut "doğrulanamadı" + nedeniyle yazıldı).
- [ ] Her bulgu `dosya:satır` taşıyor; ciddiyete göre sıralı.
- [ ] Anlamsal çelişkilerde karar verilmedi, seçenekler sunuldu.
- [ ] Alt ajan koşusu hiçbir dosya değiştirmedi: `git status --porcelain` koşu öncesi ve sonrası aynı.
- [ ] `ops/esikler.md`'ye ve `ops/esikler.json`'a dokunulmadı.
- [ ] Ayıklama koşusunda: her `yeni` satır için kabul/red önerisi yazıldı; hiçbir satırın durumu kendi başına değiştirilmedi.
- [ ] Kapanış raporu altı başlıkla yazıldı ([otonomi modeli §10](../../docs/strategy/game-factory-autonomous-operating-model.md)).

## 8. Yetki sınırları
- **Okur:** tüm repo; oyun repolarının `CONTEXT.md` dosyaları.
- **Yazar:** alt ajan hiçbir şey yazmaz. Ana oturum (bakım): `CONTEXT.md`, `ACTIONS.md`, `MEMORY.md`, `docs/` içinde link/tarih düzeltmeleri, `ops/geri-besleme.md` (satır ekleme; Nazım'ın kararını satıra işleme), `ops/hat-durumu.json`.
- **Asla:** içerik kararı almak (eşik, strateji, kapsam) · `ops/esikler.md` ya da `ops/esikler.json`'a dokunmak · geri besleme satırını kendi başına `kabul` / `red` yapmak ya da silmek ·
  tespit ettiği tutarsızlığı sessizce "düzeltmek": çelişki her zaman raporlanır, hangi kaynağın doğru olduğuna insan karar verir.

## 9. İnsan kapısı ve kapı kartı
Durduğu kapı: **kapı yok**; yalnız anlamsal çelişki ve ayıklama kararı insana gider. Mekanik düzeltme (link, tarih) doğrudan; anlamsal olanlar Nazım onayıyla.
```text
KAPI: Anlamsal tutarsızlık — <konu>  |  Geri besleme ayıklama — <oyun>
YAPILACAK: <dosya A> ile <dosya B> çelişiyor: hangisi doğru? (A / B / ikisi de değil) | her `yeni` satır için kabul / red seç.
SÜRE: ~3 dk
KAYIT: seçilen kaynağa göre diğer dosya düzeltilir; karar DECISIONS.md'ye bir satır | satırın durumu ve F-işi numarası defterde
SONRAKİ İŞ: ana oturum seçileni işler ve `node tools/pano.mjs` çalıştırır
```

## 10. Diğer ajanlarla ilişki
Tüm ajanların çıktısının tutarlılığına bakar; hiçbir ajanın çıktısını kendi başına değiştirmez. A7'nin kill-log taslağını, A5'in geri besleme satırlarını ve diğer ajanların
raporlarını ayıklama hazırlığında okur. `/bekci` koşusunda Kademe 0 denetimi olarak çalışır. Ajan listesi: [AGENT_ROLES.md](../../AGENT_ROLES.md).
