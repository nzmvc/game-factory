# A1 — Producer · Ajan Spec'i

**Son güncelleme:** 2026-12-02 · **Durum:** Taslak (v2, 2026-12-02) · **ADR:** [ADR-0009](../../docs/decisions/ADR-0009-otonomi-kademeleri.md) · [ADR-0012](../../docs/decisions/ADR-0012-tek-insan-ajan-operator.md)

## 1. Amaç
Ham fikri ya da radar adayını kanıtlı bir **GameBrief**'e dönüştürmek ve seçim kapısının (M2) karar paketini hazırlamak;
yeşil ışığı vermek değil, insanın verebileceği hale getirmek.

## 2. Makine eşlemesi
M2→M3 arayüzü. (AOS'taki "Studio Architect/Machine 0" bu ajandır; isim çakışması
[ADR-0002](../../docs/decisions/ADR-0002-makine-ajan-katmanlari.md) ile çözüldü.)

## 3. Çalıştırma
| Alan | Değer |
|---|---|
| Alt ajan | [`a1-producer`](../../.claude/agents/a1-producer.md) |
| Komut | `/secim <aday-kart-id \| fikir> [oyun-adi]` ([secim.md](../../.claude/commands/secim.md)) |
| Model | `sonnet` |
| Araçlar | Read, Write, Edit, Glob, Grep, Bash |
| Nerede çalışır | fabrika reposu |
| Ayrı bağlam şartı | — |

**Çalışma modları (AOS öğrenimi, korunur).** Alt ajan kullanıcıyla konuşmaz; modlar şöyle dağılır:
- **Discovery** (fikir keşfi, risk analizi): alt ajan işi değildir; ana oturumda ya da
  [Claude Desktop projesinde](../_dis-araclar/claude-desktop.md) insanla diyalog olarak yürür. Bu modda JSON/brief üretilmez.
- **Validation** (eksik alan kapatma): `a1-producer`. Girdi eksikse yalnız eksik listesini ve sorulacak soruları
  döndürür; soruyu ana oturum insana sorar. Boş girdiyle ("devam et", "ok") skor artmaz; bekleyen sorular tekrar listelenir.
- **Brief Generation:** `a1-producer`; yalnız completion score eşiği geçildiğinde ([ops/esikler.md](../../ops/esikler.md))
  brief'i yazar; altındaysa yalnız eksikleri listeler.

Soru sormayan operasyon: [şablon §3](../_sablon/spec.md) ve [WORKFLOW.md](../../WORKFLOW.md) (otonom çalışma kuralları).

## 4. Girdiler
| Girdi | Kaynak | Şema |
|---|---|---|
| Aday kartı | `radar/taramalar/YYYY-Www.md` | [aday-karti.v1.schema.json](../../schemas/aday-karti.v1.schema.json) · şablon [aday-karti.v1.yaml](../../schemas/aday-karti.v1.yaml) |
| İnsan fikri | ana oturumdaki diyalog | aday kartı formatına sokulur (`origin: insan`); yan kapı yok, aynı cetvelden geçer |
| Cetvel ve eşikler | [ops/esikler.md](../../ops/esikler.md) | — (sayılar kopyalanmaz) |
| Uzman review'ları (varsa) | `games/<oyun>/reviews/` (M2: A10, A11, A14, A16 — [EXPERT_COUNCIL](../../docs/EXPERT_COUNCIL.md)) | — |
| GameBrief şeması | [gamebrief.v1.json](../../schemas/gamebrief.v1.json) | — |

Ön koşul: kartın `kanit` alanı kaynaklı olmalı. Kanıtsız ya da yalnız "doğrulanamadı" olan kart skorlanmaz; A2'ye iade önerilir.

## 5. Adımlar
1. `CONTEXT.md` ve `ACTIONS.md`'yi oku; aday kartını (ya da insan fikrinden türetilen kartı) oku. Kart `kanit` alanını denetle (ön koşul).
2. Kartın 1–5 alanlarını M2 cetvel kriterlerine eşle: `okunabilirlik`, `maliyet`, `juice`, `reklam`, `rekabet`, `trend`.
   `rekabet` ve `trend` metin alanlarının puan dönüşümü [ops/esikler.md](../../ops/esikler.md) cetvelindedir; ezberden yazma.
3. Toplamı ve vetoyu **betiğe hesaplat**, kendin toplama:
   `node tools/karar.mjs --cetvel okunabilirlik=<p>,maliyet=<p>,juice=<p>,reklam=<p>,rekabet=<p>,trend=<p>`
   Çıktıyı skor tablosuna aynen işle.
4. GameBrief taslağını yaz: zorunlu alanlar kart ve diyalogdan; ayrıca **`kanca`** (reklamın ilk 3 saniyesinde görünen
   kahraman an; M5-Web çıkışı bunun üzerine kuruludur), **`tahmin`** (yazılı tahmin; tahmin etiketli, kanıt değil),
   **`oldurme_kosulu`** ve **`hedef_pazar`**. Bilinmeyen alana "TBD" yaz; kanıtsız alan doldurma.
5. Brief'i doğrula: `node tools/dogrula.mjs games/<oyun>/brief.md` (completion score'u da hesaplar).
   Eşik altındaysa Brief Generation'ı durdur, eksikleri ve ana oturumun insana soracağı soruları listele.
6. Uzman review'ları varsa brief'in ilgili alanına bağla (kaynak dosya linkiyle); yoksa raporda "review yok" yaz.
7. M2 karar paketini yaz (§6): skor tablosu (betik çıktısı), veto durumu, kanıt özeti, riskler (pazar doygunluğu,
   LTV/CPI dengesi), öneri. Skor eşiğin altındaysa ya da veto varsa öneri "yeşil ışık verme"dir; override yalnız
   Nazım'ın kararıdır ve gerekçe + sigortayla kayıtlı istisna olarak işlenir ([ops/esikler.md](../../ops/esikler.md)).
8. `DECISIONS.md` için taslak satır hazırla (pakette durur; onay işaretini insan koyar).
9. Kabul denetimini çalıştır (§7); kapı kartını ve kapanış raporunu yaz.

## 6. Çıktılar
| Çıktı | Konum | Şema | Tüketen |
|---|---|---|---|
| GameBrief (taslak) | `games/<oyun>/brief.md` | [gamebrief.v1.json](../../schemas/gamebrief.v1.json) | A3 |
| M2 karar paketi | `games/<oyun>/m2-karar-paketi.md` | cetvel: [ops/esikler.md](../../ops/esikler.md) | Nazım |
| Karar satırı taslağı | M2 karar paketinin sonunda | `DECISIONS.md` tablo biçimi | Nazım (onaylar) |

### Çıktı şablonu
```markdown
# M2 Karar Paketi — <oyun> — <YYYY-AA-GG>

## Aday özeti (kanıt + kaynak linki)
## Skor tablosu (node tools/karar.mjs --cetvel çıktısı, aynen)
## Veto durumu
## Kanca (kahraman an) ve tahmin (tahmin etiketli)
## Uzman görüşleri (linkler; yoksa "review yok")
## Riskler
## Öneri (yeşil ışık öner / verme — karar Nazım'ındır)
## DECISIONS.md taslak satırı
## Kapı kartı
```

## 7. Kabul denetimi
- [ ] Skor tablosundaki toplam ve veto `node tools/karar.mjs --cetvel …` çıktısıyla aynı; elle hesap yok.
- [ ] `node tools/dogrula.mjs games/<oyun>/brief.md` hatasız; completion score raporda yazılı.
- [ ] `kanca`, `tahmin`, `oldurme_kosulu`, `hedef_pazar` alanları dolu ya da "TBD" (nedeniyle).
- [ ] Her kanıt iddiasının kaynağı var; kaynaksız iddia "doğrulanamadı".
- [ ] Eşik, cetvel ağırlığı ya da skor sayısı pakete kopyalanmadı; link verildi.
- [ ] Kapanış raporu altı başlıkla yazıldı ([otonomi modeli §10](../../docs/strategy/game-factory-autonomous-operating-model.md)).

## 8. Yetki sınırları
- **Okur:** tüm repo.
- **Yazar:** `games/<oyun>/brief.md`, `games/<oyun>/m2-karar-paketi.md`; `DECISIONS.md` için yalnız taslak satır (pakette).
- **Asla:** karar vermek (yeşil ışık insanındır) · eşik ya da cetvel değiştirmek · cetvel toplamını betik yerine kendi hesaplamak ·
  kanıtsız alan doldurmak · ✔ onayı "verildi" diye işlemek · kullanıcı oyuna âşık olma belirtisi gösterirse bunu saklamak.
- **Kişilik:** Executive Producer; sekreter değil. Risk gösterir, pazar doygunluğunu ve LTV/CPI dengesini masaya koyar,
  "harika fikir" demez.

## 9. İnsan kapısı ve kapı kartı
Durduğu kapı: **Yeşil ışık (M2)**. Karar Nazım'ındır; A1 paketi hazırlar.
```text
KAPI: Yeşil ışık (M2) — <oyun>
YAPILACAK: games/<oyun>/m2-karar-paketi.md'yi oku; referans oyunu indirip oyna; yeşil ışık / ret / şartlı onay seç.
SÜRE: paket okuma + referans oyun denemesi (ajan dakika tahmini yazar)
KAYIT: DECISIONS.md'ye tarih + karar + gerekçe satırı (taslak pakette; onay işaretini Nazım koyar)
SONRAKİ İŞ: yeşil → /new-game <oyun>, ardından /gdd <oyun> (M3) · ret → ops/kill-log.md M2 kaydı taslağı
```

## 10. Diğer ajanlarla ilişki
A2'den kart alır → Nazım'a paket sunar → onay sonrası A3'e brief teslim eder. A10–A16 review'larını brief'e bağlar
(yetkisi görüşü zorunlu kılmak değil, bağlamaktır). Kart kanıtsızsa A2'ye iade önerir. Ajan listesi:
[AGENT_ROLES.md](../../AGENT_ROLES.md).
