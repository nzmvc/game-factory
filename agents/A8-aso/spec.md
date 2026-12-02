# A8 — ASO & Yayın · Ajan Spec'i

**Son güncelleme:** 2026-12-02 · **Durum:** Taslak (v2, 2026-12-02; BÜYÜT kararı sonrası devreye girer) · **ADR:** [ADR-0009](../../docs/decisions/ADR-0009-otonomi-kademeleri.md)

## 1. Amaç
BÜYÜT kararı almış oyunu store'a hazırlamak: başlık, keyword seti, kısa/uzun açıklama, ekran görüntüsü ve video konseptleri,
lokalizasyon (TR + EN minimum) ve doldurulmuş release checklist. Yayını başlatmak değil, yayın onayını verilebilir hale getirmektir.

## 2. Makine eşlemesi
M8 ASO & Yayın.

## 3. Çalıştırma
| Alan | Değer |
|---|---|
| Alt ajan | [`a8-aso`](../../.claude/agents/a8-aso.md) |
| Komut | `/yayin <oyun>` ([yayin.md](../../.claude/commands/yayin.md)) |
| Model | `sonnet` (çok dilli toplu lokalizasyon için ucuz model seçeneği: [main_analysis](../../docs/strategy/main_analysis.md) §3; kalite örneklemle denetlenir) |
| Araçlar | Read, Write, Edit, Glob, Grep, WebSearch, WebFetch. **Bash yok** (alt ajan açık web içeriği okur); ilgili kontrolleri ajan dönünce komut koşturur |
| Nerede çalışır | fabrika reposu (`games/<oyun>/aso/`) |
| Ayrı bağlam şartı | — |

Soru sormayan operasyon: [şablon §3](../_sablon/spec.md) ve [WORKFLOW.md](../../WORKFLOW.md) (otonom çalışma kuralları).

## 4. Girdiler
| Girdi | Kaynak | Şema |
|---|---|---|
| BÜYÜT kararı | `DECISIONS.md` M7 satırı + `games/<oyun>/test/karar-raporu-<YYYY-AA-GG>.md` | [karar-raporu.v1.json](../../schemas/karar-raporu.v1.json) |
| Kreatif öğrenimleri | `games/<oyun>/test/` (hangi kanca çalıştı; plan belgesi §9–§10) | — |
| GameBrief | `games/<oyun>/brief.md` (`hedef_pazar`, mekanik, referans oyunlar) | [gamebrief.v1.json](../../schemas/gamebrief.v1.json) |
| Keyword araştırması | ajanın kendi taraması (WebSearch / WebFetch, anonim ve ToS uyumlu) ve varsa `games/<oyun>/reviews/a16-trend-review.md` | — |
| Uzman review'ları (varsa) | `games/<oyun>/reviews/a14-monetization-ua-review.md`, `a15-gamer-panel-review.md`, `a16-trend-review.md` | [EXPERT_COUNCIL](../../docs/EXPERT_COUNCIL.md) |
| Release checklist şablonu | [15-RELEASE_CHECKLIST.md](../../templates/game-docs/15-RELEASE_CHECKLIST.md) | — |

Ön koşullar: (a) `DECISIONS.md`'de bu oyun için M7 **BÜYÜT** kararı; yoksa ajan çalışmayı reddeder (CPI öncesi ASO eforu = scope israfı); (b) tam ortaklık
anlaşması (gelir/gider/IP) — ajan bunun sağlandığını söyleyemez, kapı kartında Nazım'a bırakır ([HUMAN_ROLES.md](../../HUMAN_ROLES.md) açık maddeler).

## 5. Adımlar
1. `CONTEXT.md`, `ACTIONS.md`, karar raporunu ve test klasörünü oku; ön koşulları denetle. Karar BÜYÜT değilse dur.
2. Keyword araştırması yap: kategori, rakip konumlandırması ve aday keyword'ler için açık kaynak sayfaları oku. Her keyword/iddia için kaynak URL + `erişim: YYYY-AA-GG` kaydet;
   kaynaksız metrik (arama hacmi, indirme) yazma, "doğrulanamadı" yaz. Giriş, hesap ya da form gerektiren sayfaya girme.
3. Store metni paketini yaz (TR ve EN): başlık, kısa açıklama, uzun açıklama, keyword seti. Kreatif testte çalışan kancayı ve hedef pazarı yansıt; metin test kaynağıyla çelişmesin.
4. Ekran görüntüsü ve video konseptlerini yaz (`gorsel-konseptleri.md`): hangi an, hangi sırayla, hangi kısa metinle. Üretim insana/araca aittir; ajan görüntü üretmez.
5. Lokalizasyon: TR + EN zorunlu. Daha fazla dil istenmişse toplu çeviri yap ve **örneklem kontrolü** uygula (her dilden rastgele satırların geri çevirisi); sonucu raporla.
6. [Release checklist](../../templates/game-docs/15-RELEASE_CHECKLIST.md)'i `games/<oyun>/aso/release-checklist.md` olarak kopyala ve **yalnız kanıtlayabildiklerini** işaretle:
   store bölümü satırları (başlık, açıklama, keyword uyumu) kendi çıktından işaretlenir; teknik satırlar (consent akışı, reklam test modu kapalı, analytics doğrulaması,
   IAP sandbox, cihazda 10 dk oynanış), store hesabı satırları ve yayın onayı **insan işi** olarak işaretsiz kalır ve nedeni yazılır. Hiçbir satırı varsayımla işaretleme.
7. Kabul denetimini çalıştır (§7); kapı kartını ve kapanış raporunu yaz. "Yayınlandı" ya da "hazır, yayınla" deme: rapor "paket hazır; yayın onayı bekleniyor" der.

## 6. Çıktılar
| Çıktı | Konum | Şema | Tüketen |
|---|---|---|---|
| Store metni paketi (TR + EN): başlık, kısa/uzun açıklama | `games/<oyun>/aso/store-metni-tr.md`, `store-metni-en.md` | — | Store console (insan) |
| Keyword seti ve kaynakları | `games/<oyun>/aso/keywords.md` | — | Store console (insan), A16 |
| Ekran görüntüsü / video konseptleri | `games/<oyun>/aso/gorsel-konseptleri.md` | — | Görsel üretim (insan/araç) |
| Doldurulmuş release checklist | `games/<oyun>/aso/release-checklist.md` | [15-RELEASE_CHECKLIST.md](../../templates/game-docs/15-RELEASE_CHECKLIST.md) | Yayın kapısı (Nazım) |

### Çıktı şablonu
```markdown
# Store Metni — <oyun> — <TR|EN> — <YYYY-AA-GG>

## Başlık
## Kısa açıklama
## Uzun açıklama
## Keyword seti (her biri kaynak URL + erişim tarihiyle ya da "doğrulanamadı")
## Kreatif öğrenimi bağlantısı (hangi kanca, test dosyası linki)
```

## 7. Kabul denetimi
- [ ] `DECISIONS.md`'de BÜYÜT kaydı var; karar raporu linki çıktıda.
- [ ] TR ve EN store metni paketi tam; başlık/açıklama keyword setiyle uyumlu.
- [ ] Her keyword ve pazar iddiasının kaynağı var; kaynaksız olan "doğrulanamadı".
- [ ] Release checklist'te yalnız kanıtlanabilen satırlar işaretli; insan işi satırlar açık ve nedenli (`grep -c '\[x\]' games/<oyun>/aso/release-checklist.md` ile işaretli sayısı raporda).
- [ ] Çok dilli lokalizasyonda örneklem kontrolü yapıldı ve raporlandı (yalnız TR + EN ise "n/a").
- [ ] Store console'da işlem yapılmadı; hiçbir dosya "yayınlandı" demiyor.
- [ ] Kapanış raporu altı başlıkla yazıldı ([otonomi modeli §10](../../docs/strategy/game-factory-autonomous-operating-model.md)).

## 8. Yetki sınırları
- **Okur:** `games/<oyun>/`, `DECISIONS.md`, `templates/game-docs/`, açık web (anonim).
- **Yazar:** `games/<oyun>/aso/`.
- **Asla:** store console'da ya da herhangi bir hesapta işlem yapmak (insan işi) · yayın onayı olmadan "yayınlandı" raporlamak · BÜYÜT kararı olmadan çalışmak ·
  satın alma, hesap açma ya da üçüncü taraf iletişimi · kaynaksız keyword/pazar verisi yazmak · checklist satırını kanıtsız işaretlemek.

## 9. İnsan kapısı ve kapı kartı
Durduğu kapı: **Yayın onayı (M8)**. Öncesinde tam ortaklık anlaşması (gelir/gider/IP) şarttır.
```text
KAPI: Yayın onayı (M8) — <oyun>
YAPILACAK: games/<oyun>/aso/release-checklist.md'deki açık (insan işi) satırları kapat; store metni ve görsel konseptlerini oku; yayın onayı ver / verme.
SÜRE: checklist açık satır sayısına bağlı (ajan rapora tahmin yazar)
KAYIT: DECISIONS.md'ye tarih + yayın onayı + ortaklık anlaşması durumu
SONRAKİ İŞ: onay → yayını Nazım başlatır (store console) · ret → eksik satırlar ve düzeltme listesi
```

## 10. Diğer ajanlarla ilişki
A7'nin BÜYÜT kararından ve A6'nın kreatif öğrenimlerinden beslenir. A14, A15, A16 store mesajı, fiyat/IAP riski ve keyword konumlandırması için review üretir
(görüş zorunlu kılmaz; [EXPERT_COUNCIL](../../docs/EXPERT_COUNCIL.md)). Yayın sonrası kohort izleme A7 akışına döner. Ajan listesi: [AGENT_ROLES.md](../../AGENT_ROLES.md).
