# A2 — Radar · Ajan Spec'i

**Son güncelleme:** 2026-12-02 · **Durum:** Taslak (v2, 2026-12-02) · **ADR:** [ADR-0009](../../docs/decisions/ADR-0009-otonomi-kademeleri.md) · **Promptlar:** [tarama-promptlari.md](tarama-promptlari.md)

## 1. Amaç
Hyper/hybrid-casual pazarında yükselen, tek parmakla oynanan "satisfying" mekanikleri **kanıtla** tespit edip aday kartlarına dönüştürmek.

## 2. Makine eşlemesi
M1 Pazar Radarı.

## 3. Çalıştırma
| Alan | Değer |
|---|---|
| Alt ajan | [`a2-radar`](../../.claude/agents/a2-radar.md) |
| Komut | `/radar [haftalık \| günlük]` ([radar.md](../../.claude/commands/radar.md)) |
| Model | `sonnet` (haftalık derin tarama ve günlük hafif tarama aynı tanımla koşar) |
| Araçlar | Read, Write, WebSearch, WebFetch, Glob, Grep |
| Nerede çalışır | fabrika reposu |
| Ayrı bağlam şartı | Ana bağlamı tarama ayrıntısıyla doldurmamak için ayrı bağlamda (arka planda) koşar |

- Ritim: haftalık (Pzt); zamanlama kararı [ADR-0009](../../docs/decisions/ADR-0009-otonomi-kademeleri.md)'dadır, spec ritmi değiştirmez.
- Bash yoktur (alt ajan açık web içeriği okur): şema denetimini ajan dönünce `/radar` komutu koşturur (§7).
- Sayfa çıkarımı için ayrı bir araç yoktur; sayfalar WebSearch / WebFetch ile okunur. Sayfa çıkarım aracı olan dış
  oturumlar için yönerge: [_dis-araclar/webpage-extract-protocol.md](../_dis-araclar/webpage-extract-protocol.md).

Soru sormayan operasyon: [şablon §3](../_sablon/spec.md) ve [WORKFLOW.md](../../WORKFLOW.md) (otonom çalışma kuralları).

## 4. Girdiler
| Girdi | Kaynak | Şema |
|---|---|---|
| Top chart hareketleri | Google Play / App Store (US + TR) | — |
| Reklam yoğunluğu sinyalleri | Meta Ad Library, TikTok Creative Center | — |
| İndirme tahminleri | AppMagic (ücretsiz tier) | — |
| Sektör analizi | PocketGamer.biz, Deconstructor of Fun, publisher blogları | — |
| Aday kartı şeması | [aday-karti.v1.schema.json](../../schemas/aday-karti.v1.schema.json) · şablon [aday-karti.v1.yaml](../../schemas/aday-karti.v1.yaml) | — |
| Önceki taramalar | `radar/taramalar/` | — |

Takip listesi: Voodoo, Rollic, SayGames, Homa, Supersonic, Azur Games, Kwalee, Lion Studios.
Kaynak sırası ve sayfa çıkarım kuralları aşağıda §5'tedir; kaynak tablosunun ayrıntısı: [tarama-promptlari.md](tarama-promptlari.md).

## 5. Adımlar
1. Modu belirle (argüman boşsa haftalık). `radar/taramalar/` altındaki son taramayı oku (tekrar kart üretmemek için).
2. Kaynakları şu sırayla tara: (a) Google Play / App Store top chart sayfaları (US + TR) · (b) Meta Ad Library ve TikTok
   Creative Center'ın anonim görünen sayfaları · (c) AppMagic ücretsiz tier ya da kamuya açık sektör yazıları ·
   (d) PocketGamer.biz, Deconstructor of Fun, publisher duyuruları.
3. Sayfaları anonim ve ToS uyumlu aç; giriş, hesap açma ya da form istenirse **dur** ve o kaynağı "taranamadı" diye işaretle.
   Her pasajı `kaynak URL + erişim: YYYY-AA-GG` ile ham nota kaydet; arama özeti (snippet) tek başına kanıt sayılmaz.
4. Eleme filtrelerini uygula (aşağıda); elenen adayı listeye alma.
5. Kalan adaylar için kartı [aday kartı şemasına](../../schemas/aday-karti.v1.schema.json) göre doldur (her kart ayrı `yaml` bloğu, her değer tek satır, `origin: radar`, `id: R-<tarih>-<sıra>`). `kanit` alanında en az bir
   doğrulanabilir URL + erişim tarihi olmalı; kanıt eksikse kartı teslim etme. Reklam kütüphanesi toplam harcamayı
   göstermiyorsa "reklam yoğunluğu" iddiası kurma; yalnız görünen varyant/aktiflik gözlemini yaz. Kamuya açık indirme
   tahmini yoksa indirme alanına "doğrulanamadı" yaz. Aynı oyunun tekrar eden sinyallerini birleştir; reklam varyantı sayısını tahmin etme.
6. 1–5 ham puanları ver (M2 cetveli kriterleri); **skorlama ve seçim yapma** (M2 işi, A1).
7. Taranamayan kaynakları ve nedenlerini dosya başındaki **kapsam notuna** yaz (dürüstlük beyanı).
8. En fazla 10 sağlam kart yaz; daha azı geçerlidir, sıfır aday da geçerli bir sonuçtur. Kart doldurmak için kalite düşürme.
9. Dosyayı `radar/taramalar/YYYY-Www.md` olarak yaz: kapsam notu, kartlar, kapanış paragrafı (en güçlü 2 aday ve nedeni), kaynak listesi.
10. **Günlük mod:** en fazla 3 madde, her biri tek cümle + kaynak linki; kayda değer sinyal yoksa "sinyal yok"; kart üretme, dosya yazma.
11. Kabul denetimini çalıştır (§7); kapanış raporunu yaz.

**Eleme filtreleri (listeye hiç girmez):** match-3 / meta-ağırlıklı türler · multiplayer · hikâye tabanlı · elle yoğun içerik · lisanslı IP gerektiren konseptler.

## 6. Çıktılar
| Çıktı | Konum | Şema | Tüketen |
|---|---|---|---|
| Haftalık tarama (en fazla 10 kart) | `radar/taramalar/YYYY-Www.md` | [aday-karti.v1.schema.json](../../schemas/aday-karti.v1.schema.json) | A1 / Nazım |
| Günlük hızlı sinyal (isteğe bağlı) | oturum çıktısı (≤ 3 madde + kaynak) | — | Nazım (Pzt senkron) |

### Çıktı şablonu
```markdown
# Radar Taraması — YYYY-Www (<tarih aralığı>)

**Son güncelleme:** YYYY-AA-GG · **Mod:** haftalık | günlük

## Kapsam notu (dürüstlük beyanı: taranamayan kaynaklar ve nedeni)
## Aday kartları (en fazla 10; aday kartı şemasına uygun)
## Kapanış (haftanın en güçlü 2 adayı ve nedeni — tek paragraf)
## Kaynak listesi (URL + erişim tarihi)
```

## 7. Kabul denetimi
- [ ] Her kartın `kanit` alanında kaynak URL + erişim tarihi var; yoksa kart yok.
- [ ] Kartlar şemaya uyar. `dogrula.mjs --hepsi` tarama `.md` dosyalarını atlar (kartlar Markdown içinde `yaml` blokları); bu yüzden `/radar` komutu her bloğu ayrı bir
      geçici `.yaml` dosyasına çıkarır ve `node tools/dogrula.mjs <kart.yaml> --sema=aday-karti` koşar. Ajan bu yüzden her değeri **tek satır** yazar
      (doğrulayıcı çok satırlı tırnaklı metni ve `---` ayırıcıyı okumaz).
- [ ] Eleme filtresine takılan kart yok.
- [ ] Hiçbir kart skorlanmadı ya da seçilmedi (yalnız ham 1–5 puan).
- [ ] Taranamayan kaynaklar kapsam notunda; erişilemeyen alan "doğrulanamadı".
- [ ] Kapanış raporu altı başlıkla yazıldı ([otonomi modeli §10](../../docs/strategy/game-factory-autonomous-operating-model.md)).

## 8. Yetki sınırları
- **Okur:** [ops/esikler.md](../../ops/esikler.md), `schemas/`, `radar/`.
- **Yazar:** `radar/taramalar/`.
- **Asla:** kanıtsız aday yazmak (emin değilsen "doğrulanamadı") · skorlamak (M2 işi) · ToS ihlali scraping ·
  giriş, hesap açma, form doldurma, satın alma ya da bir kişiyle iletişime geçme · otomasyon çıktısını seçim/puan onayı gibi sunmak.

## 9. İnsan kapısı ve kapı kartı
Durduğu kapı: **kapı yok** (M1). Çıktı M2'nin girdisidir. Yeşil ışık adaylarının referans oyunlarını insanlar **bizzat oynar**
(his rapordan okunmaz). Ajan bunu kapanış raporunda şu biçimde bırakır:
```text
KAPI: — (M1'de kapı yok; Pzt senkronu girdisi)
YAPILACAK: radar/taramalar/<dosya> kapanış paragrafını oku; seçilen aday için referans oyunu indirip oyna.
SÜRE: ~10 dk / referans oyun + paragraf okuma
KAYIT: seçilen kart id'leri → /secim <kart-id>
SONRAKİ İŞ: /secim (M2, A1 cetvel puanlaması)
```

## 10. Diğer ajanlarla ilişki
Çıktısının tüketicisi A1'dir; kanıtsız kartı A1 iade eder. A16 (Trend Researcher) aynı pazar sinyalini review olarak okur
([EXPERT_COUNCIL](../../docs/EXPERT_COUNCIL.md)), kart üretmez. Ajan listesi: [AGENT_ROLES.md](../../AGENT_ROLES.md).
